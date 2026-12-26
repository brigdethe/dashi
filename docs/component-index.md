# Component Index

Reusable components only — catalog after staging is done.

| Export | Custom name | Path | DOM id | Notes |
| --- | --- | --- | --- | --- |
| `PaymentsCard` | bar chart | `src/components/cards/PaymentsCard.tsx` | `card-payments` | Selectable funnel bars; uses `PaymentsFunnelChart` |
| `InsightCard` | sliding card | `src/components/cards/InsightCard.tsx` | `card-insights` | Directional slide between insight segments |
| `GrossVolumeCard` | price comp | `src/components/cards/GrossVolumeCard.tsx` | `card-gross-volume` | KPI + striped category breakdown |
| `RetentionCard` | block graph | `src/components/cards/RetentionCard.tsx` | `card-retention` | Cursor-follow staircase marker; resets to peak on leave |
| `ActivityMetricCard` | dot graph | `src/components/cards/ActivityMetricCard.tsx` | `card-activity-metric` | Activity title; Transactions/Customers tabs + overflow |
| `TopTab` | top-tab | `src/components/TopTab.tsx` | `top-tab` | Sliding pill nav only — not search/avatar (`HeaderActions`) |
| `TopDates` | top-dates | `src/components/TopDates.tsx` | `top-dates` | Date ranges, granularity, add widget — not the page title |
| `PageHeading` | page headers | `src/components/PageHeading.tsx` | `page-heading-title` | Indexed title, blue accent bar, subtext |
| `Banner` | profile card | `src/components/cards/Banner.tsx` | `card-profile-banner` | Cover, avatar, name/role; Priority / Employees / Open Roles |
| `SidePanel` | sidetab | `src/components/cards/SidePanel.tsx` | `card-side-panel` | Nested accordion modules by TopTab; People & Operations open by default |
| `AgendaCard` | alerts tab | `src/components/cards/AgendaCard.tsx` | `card-agenda` | Alerts rail; Upcoming / Updates / Help filters with SignaturePill |
