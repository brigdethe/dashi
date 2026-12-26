import { StockLollipop } from '../../../charts/hotel/StockLollipop';
import { DeepModuleSection, DeepModuleTable } from '../../DeepModulePrimitives';
import { BENEFITS_DATA } from './benefitsData';

export function BenefitsModule({ data = BENEFITS_DATA }: { data?: typeof BENEFITS_DATA }) {
  const isLow = (plan: { left: number; reorderAt: number }) => plan.left <= plan.reorderAt;
  return <div className="self-service-module benefits-module">
    <DeepModuleSection id="benefits-summary" title="Stock left"><StockLollipop items={data.plans} /></DeepModuleSection>
    <section className="self-service-section" aria-labelledby="benefit-plans-title"><div className="self-service-section__header"><h2 id="benefit-plans-title">All stock</h2></div><DeepModuleTable className="self-service-table" emptyState={data.plans.length ? undefined : 'No items yet.'} emptyColSpan={5}><thead><tr><th>Item</th><th>Price</th><th>Reorder at</th><th>Left</th><th>Level</th></tr></thead><tbody>{data.plans.map((plan) => <tr key={plan.id}><td className="self-service-table__primary">{plan.name}</td><td>{plan.price}</td><td>{plan.reorderAt}</td><td>{plan.left}</td><td><span className={`self-service-status self-service-status--${isLow(plan) ? 'attention' : 'success'}`}>{isLow(plan) ? 'Running low' : 'Enough'}</span></td></tr>)}</tbody></DeepModuleTable></section>
  </div>;
}
