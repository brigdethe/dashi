import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profileDirectory = await mkdtemp(join(tmpdir(), 'beacon-responsive-'));
const outputDirectory = await mkdtemp(join(tmpdir(), 'beacon-responsive-shots-'));
const activePortFile = join(profileDirectory, 'DevToolsActivePort');

const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profileDirectory}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-background-networking',
  'about:blank',
], { stdio: 'ignore' });

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function waitForActivePort() {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const [port] = (await readFile(activePortFile, 'utf8')).trim().split(/\r?\n/);
      if (port) return Number(port);
    } catch {
      // Chrome has not written the connection file yet.
    }
    await delay(50);
  }
  throw new Error('Chrome DevTools port did not become available.');
}

async function connect(webSocketUrl) {
  const socket = new WebSocket(webSocketUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data));
    if (!message.id) return;
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });

  return {
    close: () => socket.close(),
    send(method, params = {}) {
      const id = ++nextId;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
  };
}

async function evaluate(client, expression) {
  const response = await client.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (response.exceptionDetails) {
    throw new Error(response.exceptionDetails.text ?? 'Browser evaluation failed.');
  }
  return response.result.value;
}

async function waitForBrowserCondition(client, expression, description, timeoutMs = 5000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt <= timeoutMs) {
    if (await evaluate(client, expression)) return;
    await delay(50);
  }
  throw new Error(`Timed out waiting for ${description}.`);
}

const metricExpression = `(() => {
  const rect = (element) => {
    const value = element.getBoundingClientRect();
    return {
      x: Math.round(value.x),
      y: Math.round(value.y),
      width: Math.round(value.width),
      height: Math.round(value.height),
    };
  };
  const overview = document.querySelector('.check-details-overview');
  const columns = document.querySelector('.deep-module-columns');
  const primaryColumn = document.querySelector('.deep-module-column--primary');
  const pairs = [...document.querySelectorAll('.overview-grid--pair')];
  const skills = document.querySelector('.overview-card--skills');
  const attendance = document.querySelector('.overview-card--attendance');
  return {
    viewport: { width: innerWidth, height: innerHeight },
    panel: rect(document.querySelector('.deep-module-panel')),
    columns: rect(columns),
    primaryColumn: rect(primaryColumn),
    gap: getComputedStyle(overview).gap,
    pairs: pairs.map((pair) => ({
      columns: getComputedStyle(pair).gridTemplateColumns,
      gap: getComputedStyle(pair).gap,
      cards: [...pair.children].map((card) => ({
        title: card.getAttribute('aria-labelledby'),
        rect: rect(card),
        overflowX: card.scrollWidth - card.clientWidth,
      })),
    })),
    skills: rect(skills),
    skillsPlot: rect(document.querySelector('.overview-skills-view')),
    attendance: rect(attendance),
    documentOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    overviewOverflow: overview.scrollWidth - overview.clientWidth,
  };
})()`;

try {
  const port = await waitForActivePort();
  const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = pages.find((entry) => entry.type === 'page');
  if (!page) throw new Error('Chrome did not expose a page target.');
  const client = await connect(page.webSocketDebuggerUrl);

  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setFocusEmulationEnabled', { enabled: true });

  const results = [];
  for (const viewport of [
    { width: 1366, height: 768 },
    { width: 1920, height: 1080 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    await client.send('Emulation.setDeviceMetricsOverride', {
      ...viewport,
      deviceScaleFactor: 1,
      mobile: viewport.width < 768,
    });
    await client.send('Page.navigate', { url: 'http://localhost:5001/' });
    await waitForBrowserCondition(
      client,
      `document.readyState === 'complete' && Boolean(document.querySelector('#nav-item-quick-access'))`,
      `${viewport.width}px dashboard readiness`,
    );

    let opened = await evaluate(client, `(() => {
      let button = [...document.querySelectorAll('button')]
        .find((candidate) => candidate.textContent?.includes('Check your details'));
      button?.click();
      return Boolean(button);
    })()`);
    if (!opened) {
      await evaluate(client, `document.querySelector('#nav-item-quick-access')?.click()`);
      await waitForBrowserCondition(
        client,
        `[...document.querySelectorAll('button')]
          .some((candidate) => candidate.textContent?.includes('Check your details'))`,
        `${viewport.width}px Quick Access content`,
      );
      opened = await evaluate(client, `(() => {
        const button = [...document.querySelectorAll('button')]
          .find((candidate) => candidate.textContent?.includes('Check your details'));
        button?.click();
        return Boolean(button);
      })()`);
    }
    if (!opened) {
      const diagnostics = await evaluate(client, `({
        url: location.href,
        title: document.title,
        readyState: document.readyState,
        buttons: [...document.querySelectorAll('button')]
          .map((button) => button.textContent?.trim())
          .filter(Boolean),
        hasExpectedText: document.body.innerText.includes('Check your details'),
      })`);
      throw new Error(`Could not open Check your details at ${viewport.width}px: ${JSON.stringify(diagnostics)}`);
    }
    await waitForBrowserCondition(
      client,
      `(() => {
        const panel = document.querySelector('.deep-module-panel');
        if (!panel || !document.querySelector('.check-details-overview')) return false;
        const transform = getComputedStyle(panel).transform;
        return transform === 'none' || transform === 'matrix(1, 0, 0, 1, 0, 0)';
      })()`,
      `${viewport.width}px Deep Module animation`,
    );

    const metrics = await evaluate(client, metricExpression);
    const gap = Number.parseFloat(metrics.gap);
    const shouldStack = viewport.width < 768;

    assert.ok(gap >= 14 && gap <= 20, `${viewport.width}px gap ${gap}px is outside the signature range.`);
    assert.equal(metrics.documentOverflow, 0, `${viewport.width}px document has horizontal overflow.`);
    assert.equal(metrics.overviewOverflow, 0, `${viewport.width}px Overview has horizontal overflow.`);
    assert.equal(
      metrics.primaryColumn.height,
      metrics.columns.height,
      `${viewport.width}px single-column module reserves unused vertical space.`,
    );
    assert.equal(metrics.pairs.length, 4, `${viewport.width}px is missing an approved pair.`);
    for (const pair of metrics.pairs) {
      assert.equal(pair.cards.length, 2);
      assert.ok(pair.cards.every((card) => card.overflowX === 0));
      assert.ok(Math.abs(pair.cards[0].rect.width - pair.cards[1].rect.width) <= 1);
      if (shouldStack) {
        assert.equal(pair.cards[0].rect.x, pair.cards[1].rect.x);
        assert.ok(pair.cards[1].rect.y > pair.cards[0].rect.y);
      } else {
        assert.equal(pair.cards[0].rect.y, pair.cards[1].rect.y);
        assert.ok(pair.cards[1].rect.x > pair.cards[0].rect.x);
        assert.equal(pair.cards[0].rect.height, pair.cards[1].rect.height);
      }
    }
    assert.equal(metrics.skills.width, metrics.attendance.width);
    const screenshot = await client.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
      fromSurface: true,
    });
    const screenshotPath = join(outputDirectory, `check-details-${viewport.width}x${viewport.height}.png`);
    await writeFile(screenshotPath, Buffer.from(screenshot.data, 'base64'));

    await evaluate(client, `document.querySelector('.overview-card--attendance')?.scrollIntoView({ block: 'start' })`);
    const attendanceScreenshot = await client.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
      fromSurface: true,
    });
    const attendancePath = join(outputDirectory, `attendance-${viewport.width}x${viewport.height}.png`);
    await writeFile(attendancePath, Buffer.from(attendanceScreenshot.data, 'base64'));

    results.push({ ...metrics, screenshotPath, attendancePath });
  }

  client.close();
  console.log(JSON.stringify({ outputDirectory, results }, null, 2));
} finally {
  if (chrome.exitCode === null) {
    chrome.kill();
    await new Promise((resolve) => chrome.once('exit', resolve));
  }
  await rm(profileDirectory, { recursive: true, force: true });
}
