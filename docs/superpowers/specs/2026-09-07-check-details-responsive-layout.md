# Check Details Responsive Layout Design

## Goal

Make the Check Details Overview preserve a deliberate card composition as the Deep Module is resized, while keeping the content frontend-only and restyling Attendance as an employee-attendance calendar.

## Approved composition

1. Employee profile | Personal Info
2. Documents | Education
3. Performance Overview | Hours Logged
4. Skills (full width)
5. Attendance (full width)
6. Payroll Summary | What is still missing

Employee self-service is removed from the Overview.

## Responsive behavior

- Paired rows use two equal, content-safe columns relative to the Deep Module content width, not the viewport width.
- Paired cards stretch to the same row height and use `var(--dashboard-layout-gap)` between cards and rows.
- Below the approved `768px` viewport boundary, every pair becomes a one-column stack in the same reading order.
- Skills and Attendance always span the full available module width.
- The Skills chart receives a taller fluid plot area so its series have more vertical breathing room.
- No forced zoom, scaling, fixed viewport width, or altered Deep Module resize boundary is introduced.

## Content and presentation

- The missing-information summary keeps the blue completion percentage but removes its tinted background.
- Its explanation becomes: “Complete the missing employee details to keep this profile accurate and ready for downstream workflows.”
- The Attendance calendar uses full weekday abbreviations, quiet date cells, existing semantic attendance colors as status markers, black Lucide navigation icons, and the existing summary counts.
- Calendar navigation remains a clearly labeled frontend preview control and does not invent month-changing behavior.
- All touched light and dark states follow `docs/design-rules.md`.

## Verification

- Focused server-rendered component tests cover order, removed content, responsive class contracts, missing-information treatment, and calendar semantics.
- Type checking and the production build must pass.
- Live-browser checks cover default, minimum, and maximum Deep Module widths plus desktop, tablet, and mobile viewport sizes, checking equal columns, stack behavior, order, gaps, overflow, Skills height, and calendar readability.
