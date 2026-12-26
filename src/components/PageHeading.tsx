import React from 'react';

interface PageHeadingProps {
  title?: string;
  description?: string;
}

/** Page title block — date toolbar lives in `TopDates` (catalog: top-dates). */
export const PageHeading: React.FC<PageHeadingProps> = ({
  title = 'Overview',
  description = 'Your hotel at a glance across rooms, guests, and money.',
}) => {
  return (
    <div className="dashboard-page-heading min-w-0 flex-1 select-none" id="page-heading-title">
      <h1 className="dashboard-page-title beacon-type-page-title beacon-text-primary whitespace-nowrap">
        {title}
      </h1>

      <div
        className="mt-3 h-[3px] w-24 rounded-[1px] bg-[var(--brand)]"
        aria-hidden="true"
      />

      <p className="dashboard-page-description beacon-type-page-description beacon-text-secondary mt-3 min-w-0 whitespace-nowrap">
        {description}
      </p>
    </div>
  );
};
