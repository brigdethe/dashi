import type { ReactNode } from 'react';
import { checkDetailsOverviewData } from '../overview/overviewData';
import type { CheckDetailsOverviewData } from '../overview/types';
import { MyDetailsQuickLook } from './MyDetailsQuickLook';
import { MyDetailsRecordSections } from './MyDetailsRecordSections';
import { MyDetailsSupplementaryCards } from './MyDetailsSupplementaryCards';
import { DeepModuleLayout, DeepModulePane } from '../../DeepModulePrimitives';

interface MyDetailsTabProps {
  data?: CheckDetailsOverviewData;
  recordTabs?: ReactNode;
}

export function MyDetailsTab({
  data = checkDetailsOverviewData,
  recordTabs,
}: MyDetailsTabProps) {
  return (
    <DeepModuleLayout className="my-details-tab" aria-labelledby="nav-item-details">
      <DeepModulePane variant="primary" className="my-details-tab__main">
        {recordTabs ? (
          <div className="my-details-tab__tabs">
            {recordTabs}
          </div>
        ) : null}
        <div className="deep-module-scroll-content thin-scrollbar my-details-tab__content" aria-label="Guest details">
          <MyDetailsRecordSections sections={data.myDetails.sections} />
          <MyDetailsSupplementaryCards
            bankAccounts={data.myDetails.bankAccounts}
            nextOfKin={data.myDetails.nextOfKin}
            dependants={data.myDetails.dependants}
          />
        </div>
      </DeepModulePane>
      <DeepModulePane as="aside" variant="secondary" className="my-details-tab__quick" aria-label="Guest details at a glance">
        <MyDetailsQuickLook employee={data.employee} data={data.myDetails} />
      </DeepModulePane>
    </DeepModuleLayout>
  );
}
