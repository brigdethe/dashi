import { useMemo, useState } from 'react';
import {
  DeepModuleButton,
  DeepModuleCard,
  DeepModuleField,
  DeepModuleInput,
  DeepModuleSelect,
  DeepModuleTable,
} from '../DeepModulePrimitives';
import { REQUEST_LETTER_DATA } from './requestLetterData';
import type { LetterRequestInput, RequestLetterModuleProps } from './requestLetterTypes';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value));
}

export function RequestLetterModule({ data = REQUEST_LETTER_DATA, onRequest, onOpenLetter }: RequestLetterModuleProps) {
  const [templateCode, setTemplateCode] = useState(data.templates[0]?.code ?? '');
  const [addressedTo, setAddressedTo] = useState('');
  const [purpose, setPurpose] = useState('');
  const selected = data.templates.find((template) => template.code === templateCode);
  const canRequest = Boolean(onRequest && selected && addressedTo.trim() && purpose.trim());
  const request = () => {
    if (!canRequest) return;
    const input: LetterRequestInput = { templateCode, addressedTo: addressedTo.trim(), purpose: purpose.trim(), idempotencyKey: crypto.randomUUID() };
    onRequest?.(input);
  };
  const templateName = useMemo(() => new Map(data.templates.map((item) => [item.code, item.displayName])), [data.templates]);

  return (
    <div className="request-letter">
      <DeepModuleCard id="letter-request" title="New message" variant="primary">
        <p className="request-letter__intro">Pick a message. It fills in the guest’s name, room, dates, and amounts from the booking.</p>
        <div className="request-letter__form">
          <DeepModuleField id="letter-template" label="Message">
            <DeepModuleSelect id="letter-template" value={templateCode} onChange={(event) => setTemplateCode(event.target.value)}>
              {data.templates.map((template) => <option key={template.id} value={template.code}>{template.displayName}</option>)}
            </DeepModuleSelect>
          </DeepModuleField>
          <DeepModuleField id="letter-recipient" label="Guest" description="Search by name or phone number.">
            <DeepModuleInput id="letter-recipient" value={addressedTo} onChange={(event) => setAddressedTo(event.target.value)} placeholder="Guest name" />
          </DeepModuleField>
          <DeepModuleField id="letter-purpose" label="Note">
            <DeepModuleInput id="letter-purpose" value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="Anything to add" />
          </DeepModuleField>
          <div className="request-letter__submit"><DeepModuleButton variant="text" className="request-letter__link" disabled={!canRequest} onClick={request}>Send message</DeepModuleButton><span>{selected?.selfService ? 'Sent straight away' : 'A manager checks it first'}</span></div>
        </div>
      </DeepModuleCard>

      <section className="letter-section" aria-labelledby="letter-templates-title">
        <h2 id="letter-templates-title">Messages you can send</h2>
        <DeepModuleTable className="letter-table letter-table--templates" emptyState={data.templates.length === 0 ? 'No messages are set up.' : undefined} emptyColSpan={3}>
          <thead><tr><th scope="col">Message</th><th scope="col">Fills in</th><th scope="col">Sends</th></tr></thead>
          <tbody>{data.templates.map((template) => <tr key={template.id}><td><button type="button" className="letter-template__select" onClick={() => setTemplateCode(template.code)}>{template.displayName}</button></td><td>{template.placeholders.join(', ')}</td><td><span className={`letter-status letter-status--${template.selfService ? 'issued' : 'requested'}`}>{template.selfService ? 'Straight away' : 'After a check'}</span></td></tr>)}</tbody>
        </DeepModuleTable>
      </section>

      <section className="letter-section" aria-labelledby="letter-history-title">
        <h2 id="letter-history-title">Sent messages</h2>
        <DeepModuleTable className="letter-table letter-table--history" emptyState={data.letters.length === 0 ? 'No messages sent yet.' : undefined} emptyColSpan={4}>
          <thead><tr><th scope="col">Message</th><th scope="col">Guest</th><th scope="col">Date</th><th scope="col">Status</th></tr></thead>
          <tbody>{data.letters.map((letter) => <tr key={letter.id}><td>{letter.state === 'issued' && onOpenLetter ? <button type="button" className="request-letter__link" onClick={() => onOpenLetter(letter)}>{templateName.get(letter.templateCode) ?? letter.templateCode}</button> : <span className="letter-table__primary">{templateName.get(letter.templateCode) ?? letter.templateCode}</span>}</td><td>{letter.addressedTo}</td><td>{formatDate(letter.createdAt)}</td><td><span className={`letter-status letter-status--${letter.state}`}>{letter.state === 'requested' ? 'Waiting for a check' : letter.state === 'issued' ? 'Sent' : 'Not sent'}</span></td></tr>)}</tbody>
        </DeepModuleTable>
      </section>
    </div>
  );
}
