# Check Details Responsive Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recompose and restyle the Check Details Overview so its approved card pairs remain aligned through Deep Module resizing, with a full-width taller Skills chart and a signature attendance calendar.

**Architecture:** Keep the existing section components and data contracts, but reorder them into explicit pair grids in `CheckDetailsOverview`. Use CSS Grid tracks tied to the Deep Module content width, one approved mobile breakpoint, and existing signature tokens. Keep interactions local and presentation-only.

**Tech Stack:** React 19, TypeScript, CSS, Tailwind utilities, Lucide React, Node test runner with `tsx`, Vite.

**Spec:** `docs/superpowers/specs/2026-09-07-check-details-responsive-layout.md`

## Global Constraints

- Frontend only; do not add endpoints, persistence, navigation outcomes, or backend behavior.
- Preserve existing content except the explicitly removed Employee self-service card and approved copy change.
- Use Haffer, `#2563EB`, Lucide `17px`/stroke `2`, and existing dark-mode tokens.
- Use `var(--dashboard-layout-gap)` for primary sibling card and row gaps.
- Preserve the approved compact Deep Module card treatment: `18px` radius and `14px` internal padding.
- Paired rows stack only below the approved `768px` viewport boundary.

---

### Task 1: Lock the composition and attendance semantics with focused tests

**Files:**
- Modify: `src/components/deep-modules/check-details/overview/overviewSections.test.tsx`

**Interfaces:**
- Consumes: `CheckDetailsOverview`, `AttendanceSection`, `MissingInformationSection`, and `checkDetailsOverviewData`.
- Produces: regression assertions for card order, pair classes, removed Employee self-service, summary treatment, and calendar labels/status markers.

- [ ] **Step 1: Add a failing Overview composition test**

Render `CheckDetailsOverview` to static markup, extract the six top-level layout groups, and assert the exact approved order: Profile/Personal, Documents/Education, Performance/Hours, Skills, Attendance, Payroll/Missing. Assert all four paired groups use `overview-grid--pair`, Skills and Attendance are standalone, and “Employee self-service” is absent.

- [ ] **Step 2: Add failing completion and attendance tests**

Assert the completion summary does not render `overview-surface`, contains the approved SaaS copy, and keeps the blue percentage class. Assert the calendar contains `Sun` through `Sat`, exposes a `data-attendance-status` marker for each recorded status, and keeps accessible previous/next month names.

- [ ] **Step 3: Run the focused test and confirm the new assertions fail**

Run: `npx tsx --test src/components/deep-modules/check-details/overview/overviewSections.test.tsx`

Expected: existing tests pass and new tests fail against the pre-change layout/calendar.

### Task 2: Recompose the Overview into responsive pairs

**Files:**
- Modify: `src/components/deep-modules/check-details/overview/CheckDetailsOverview.tsx`
- Modify: `src/components/deep-modules/check-details/overview/overview.css`

**Interfaces:**
- Consumes: existing section props from `CheckDetailsOverviewData`.
- Produces: four `.overview-grid--pair` grids plus standalone Skills and Attendance cards in the approved order.

- [ ] **Step 1: Reorder the section markup**

Render Profile beside Personal Info; Documents beside Education; Performance beside Hours; Skills alone; Attendance alone; and Payroll beside Missing Information. Remove the Employee self-service import and render call.

- [ ] **Step 2: Replace variant-specific columns with one pair contract**

Set `.overview-grid--pair` to two `minmax(0, 1fr)` columns with stretched children and the signature layout-gap token. Set the Overview row gap to the same token. Remove obsolete 7/5 and 5/7 container-span rules.

- [ ] **Step 3: Make paired cards content-safe**

Remove or override fit-content widths and self-alignment on Profile, Personal Info, and Education so each fills its grid track. Preserve wrapping and minimum-width safeguards on long values.

- [ ] **Step 4: Add the approved mobile stack**

At `max-width: 767.98px`, switch `.overview-grid--pair` to one column without changing source order.

- [ ] **Step 5: Expand Skills without changing its interaction model**

Keep Skills full width and increase `.overview-skills-view` with a fluid, bounded height based on its container so the chart remains readable at default and expanded module widths.

- [ ] **Step 6: Run the focused test**

Run: `npx tsx --test src/components/deep-modules/check-details/overview/overviewSections.test.tsx`

Expected: composition assertions pass; calendar assertions may remain failing until Task 3.

### Task 3: Refine missing information and Attendance

**Files:**
- Modify: `src/components/deep-modules/check-details/overview/CompletionAttendanceSections.tsx`
- Modify: `src/components/deep-modules/check-details/overview/overviewData.ts`
- Modify: `src/components/deep-modules/check-details/overview/overview.css`

**Interfaces:**
- Consumes: unchanged `CompletionSummary` and `AttendanceMonth` data shapes.
- Produces: a transparent completion summary row and semantic attendance status-marker markup.

- [ ] **Step 1: Update the completion summary**

Remove the tinted `overview-surface` class, keep the percentage blue, and replace the explanation with the approved SaaS copy in `overviewData.ts`.

- [ ] **Step 2: Make the calendar attendance-focused**

Change weekday initials to `Sun`–`Sat`. Render each date as neutral text plus an existing-color status marker carrying `data-attendance-status`; keep the full accessible date/status label.

- [ ] **Step 3: Apply signature calendar styling**

Use transparent quiet cells, internal separators, clear status markers, black `17px` Lucide navigation icons, signature focus states, and matching dark-mode surfaces/separators. Preserve the four attendance summary labels and counts.

- [ ] **Step 4: Run focused tests**

Run: `npx tsx --test src/components/deep-modules/check-details/overview/overviewSections.test.tsx`

Expected: all focused tests pass.

### Task 4: Verify implementation and responsive behavior

**Files:**
- Modify only if verification exposes a scoped defect in the files listed above.

**Interfaces:**
- Consumes: completed Overview implementation.
- Produces: passing static checks and measured live-browser evidence.

- [ ] **Step 1: Run all Overview tests**

Run: `npx tsx --test src/components/deep-modules/check-details/overview/*.test.ts src/components/deep-modules/deepModuleConfig.test.ts`

Expected: all tests pass.

- [ ] **Step 2: Run type checking and production build**

Run: `npm run lint`

Run: `npm run build`

Expected: both commands exit successfully.

- [ ] **Step 3: Inspect the live browser at desktop sizes**

At `1366×768`, inspect minimum/default/maximum Deep Module widths. At `1920×1080`, inspect default/maximum widths. Measure that paired cards are equal-width, use the inherited dashboard gap, remain in the approved order, and do not overflow.

- [ ] **Step 4: Inspect tablet and mobile behavior**

At `768×1024`, confirm pairs remain side-by-side where the approved boundary permits. At `390×844`, confirm all paired rows stack in source order, text stays readable, and no horizontal overflow appears.

- [ ] **Step 5: Inspect Skills and Attendance**

Confirm Skills is full-width at every size, its taller chart has usable series separation, Attendance is full-width, calendar labels and markers remain legible, navigation icons are black, and dark mode preserves hierarchy.

- [ ] **Step 6: Re-run the smallest affected checks after any visual fix**

Repeat the focused Overview tests and type check after any CSS or markup correction.
