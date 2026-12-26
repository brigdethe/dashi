import type { ReactNode } from 'react';
import { DeepModuleButton, DeepModuleCard, DeepModuleTable } from '../DeepModulePrimitives';

/** Hotel panels that had no BeaconOS equivalent. They reuse its cards, tables, and status styles. */
type Tone = 'success' | 'active' | 'attention' | 'danger' | 'neutral';

function Status({ tone, children }: { tone: Tone; children: string }) {
  return <span className={`self-service-status self-service-status--${tone}`}>{children}</span>;
}

function Facts({ items }: { items: Array<[string, ReactNode]> }) {
  return <dl className="self-service-facts">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

function List({ id, title, meta, columns, rows, empty }: { id: string; title: string; meta?: string; columns: string[]; rows: ReactNode[][]; empty?: string }) {
  return (
    <section className="self-service-section" aria-labelledby={`${id}-title`}>
      <div className="self-service-section__header"><h2 id={`${id}-title`}>{title}</h2>{meta ? <span>{meta}</span> : null}</div>
      <DeepModuleTable className="self-service-table" emptyState={rows.length ? undefined : empty} emptyColSpan={columns.length}>
        <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((cells, row) => <tr key={row}>{cells.map((cell, index) => <td key={columns[index]} className={index === 0 ? 'self-service-table__primary' : undefined}>{cell}</td>)}</tr>)}</tbody>
      </DeepModuleTable>
    </section>
  );
}

const Action = ({ children }: { children: string }) => <DeepModuleButton variant="text" className="self-service-link" disabled>{children}</DeepModuleButton>;

export function BookingsToCheckModule() {
  return (
    <div className="self-service-module">
      <DeepModuleCard id="booking-check" title="Ama Konadu, room 201" variant="primary" action={<Action>Confirm booking</Action>}>
        <Facts items={[['Dates', '29 to 30 Dec'], ['Stay total', 'GH₵380.00'], ['MoMo sent', 'GH₵190.00'], ['Reference', 'DEMO48219914'], ['Payer’s phone', '024 000 1234']]} />
      </DeepModuleCard>
      <p className="self-service-note">Match the amount and reference with the MoMo message on the hotel phone before confirming.</p>
      <List id="online-bookings" title="Online bookings" meta="1 to check" columns={['Guest', 'Room', 'Sent', 'Status']}
        rows={[['Ama Konadu', '201', '5 hours ago', <Status tone="attention">Payment to check</Status>]]} />
    </div>
  );
}

export function MinibarModule() {
  return (
    <div className="self-service-module">
      <DeepModuleCard id="minibar-charge" title="Minibar today" variant="primary" action={<Action>Charge to a room</Action>}>
        <Facts items={[['On room bills', 'GH₵45.00'], ['Cash sales', 'GH₵0.00']]} />
      </DeepModuleCard>
      <List id="minibar-items" title="Items" meta="3 shown" columns={['Item', 'Price', 'Left', 'Level']}
        rows={[
          ['Coca-Cola', 'GH₵12.00', '22', <Status tone="success">Enough</Status>],
          ['Malt', 'GH₵15.00', '4', <Status tone="attention">Running low</Status>],
          ['Water 500ml', 'GH₵5.00', '37', <Status tone="success">Enough</Status>],
        ]} />
      <List id="minibar-charges" title="Charged to rooms" columns={['Guest', 'Room', 'Item', 'Amount']}
        rows={[
          ['Efua Nyarko', '301', '2 Malt', 'GH₵30.00'],
          ['Efua Nyarko', '301', '3 Water 500ml', 'GH₵15.00'],
        ]} />
    </div>
  );
}

export function ShiftNotesModule() {
  return (
    <div className="self-service-module">
      <DeepModuleCard id="shift-now" title="This shift" variant="primary" action={<Action>Count the till</Action>}>
        <Facts items={[['On shift', 'Bright Owusu'], ['Started', '14:00'], ['Received today', 'GH₵2,344.00']]} />
      </DeepModuleCard>
      <List id="shift-notes" title="Notes for the next shift" meta="1 to read" columns={['Note', 'Left by', 'Status']}
        rows={[['Room 103 asked for late check-out. The guest will settle before leaving this evening.', 'Bright Owusu', <Status tone="attention">Not read</Status>]]} />
      <List id="till-count" title="Last till count" meta="25 Dec, 18:58" columns={['Paid by', 'Expected', 'Counted', 'Result']}
        rows={[
          ['Cash', 'GH₵824.00', 'GH₵804.00', <Status tone="danger">GH₵20.00 short</Status>],
          ['MoMo', 'GH₵1,520.00', 'GH₵1,520.00', <Status tone="success">Correct</Status>],
        ]} />
    </div>
  );
}

export function DiscountsModule() {
  return (
    <div className="self-service-module">
      <DeepModuleCard id="discounts-now" title="Discounts this month" variant="primary" action={<Action>New code</Action>}>
        <Facts items={[['Codes in use', '0'], ['Money taken off', 'GH₵0.00']]} />
      </DeepModuleCard>
      <List id="discount-codes" title="Discount codes" columns={['Code', 'Takes off', 'Ends', 'Status']} rows={[]} empty="No discount codes yet." />
    </div>
  );
}
