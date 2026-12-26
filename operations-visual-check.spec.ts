import { test, expect } from 'file:///C:/Users/Bright/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/test.mjs';

test.use({ channel: 'chrome' });

const modules = [
  ['Payroll', 'Pay runs'],
  ['Report writer', 'Report library'],
  ['Dashboard and analytics', 'Defined metrics'],
  ['Policy Studio', 'Policy lifecycle'],
  ['Assets and access', 'Asset register'],
] as const;

for (const width of [390, 768, 1024]) {
  for (const [moduleName, heading] of modules) {
    test(`${moduleName} fits at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('http://localhost:5001/');
      await page.getByRole('navigation', { name: 'Main Navigation' }).getByRole('button', { name: 'Operations', exact: true }).click();
      await page.locator('#card-side-panel').getByText(moduleName, { exact: true }).click();
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
      await page.waitForTimeout(500);
      expect(await page.locator('.deep-module-column').count()).toBe(1);
      expect(await page.locator('.deep-module-card table').count()).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      const panel = await page.locator('[aria-label^="Deep module:"]').boundingBox();
      expect(panel).not.toBeNull();
      expect(panel!.x).toBeGreaterThanOrEqual(0);
      expect(panel!.x + panel!.width).toBeLessThanOrEqual(width + 1);
    });
  }
}
