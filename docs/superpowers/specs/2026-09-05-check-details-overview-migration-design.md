# Check Your Details Overview Migration

## Objective

Recreate the complete BeaconOS `My record → Overview` experience inside Zentra's `Check your details → Overview` deep module. Preserve the information, section names, visible states, and available actions that existing BeaconOS customers recognize while improving hierarchy, spacing, responsiveness, and component consistency through Zentra's established design signatures.

This phase is frontend-only. Data is realistic placeholder content and controls are presentational unless existing Zentra behavior can be reused without expanding scope.

## Source of truth

The predecessor is the running BeaconOS page at:

`http://localhost:3000/my-data?tab=overview`

The implementation must also inspect the corresponding BeaconOS source components when needed. The final acceptance review compares the rendered Zentra content with the predecessor, not only with this written summary.

## Content parity checklist

The Zentra Overview must include all of the following predecessor content:

1. Employee profile and employment summary
   - Employee identity and avatar
   - Role and department
   - Employee identifier
   - Employment status
   - Employment type
   - Grade
   - Work model
   - Join date
   - Social-media status
2. Education
   - St. Louis Senior High School entry
   - Ashesi University entry
   - Employee-provided and unverified explanation
3. Personal information
   - Gender
   - Date of birth
   - Email address
   - Phone number
   - Address status
   - Open-personal-data action
4. Skills
   - Six assessed skills and their scores
   - Assessment-history controls for 2026, 2025, 2024, and the 2019 baseline
   - Average-improvement summary
5. Performance overview
   - Open-performance action
   - Current no-goals state
6. Hours logged
   - Period selector
   - Hours and minutes total
   - Hours visualization placeholder
7. Documents
   - Employment contract
   - Offer letter
   - Curriculum vitae
   - Ghana Card record
   - View and download actions
   - Additional-files action
8. What is still missing
   - Completion percentage
   - Completed-details count
   - Supporting explanation
   - Full missing-information list
   - Fill-these-in action
9. Attendance
   - Month label
   - Previous and next controls
   - Full monthly calendar
   - Present, Remote, Late, and On Leave summaries
10. Payroll summary
    - Base salary
    - Transport allowance
    - Housing allowance
    - Total monthly value
    - Open-pay-and-reward action
11. Employee self-service
    - My details
    - Documents
    - Requests
    - Privacy
    - Payslips

The BeaconOS application sidebar, global header, Next.js developer control, and Pearl assistant trigger are outside this migration.

## Information architecture

The Overview remains full-width and does not use the deep module's 3fr/2fr divider. Content may use responsive internal groupings, but it must read as an ordered employee record rather than an equal-weight dashboard grid.

The hierarchy is:

1. Identity and employment context
2. Record details and development history
3. Work and attendance information
4. Documents, completion, payroll, and self-service actions

Related content may share a row or visual region, but sections must not be renamed, removed, or made difficult to find. Large empty cards are avoided. Secondary information may be visually quieter, but it remains directly accessible on the Overview.

## Component architecture

Overview-specific code lives beneath a dedicated folder such as:

`src/components/deep-modules/check-details/overview/`

The top-level Overview component composes focused sections. Shared placeholder records and display types are kept separate from section markup so backend data can replace them later. No single component should own the entire page's data, layout, and detailed rendering.

The existing `DeepModulePanel` remains responsible for panel visibility and record-tab selection. It renders the Overview component only when the active side-panel module is `check-details` and the active record section is `Overview`.

## Zentra signatures

The signature pass applies existing project conventions rather than inventing a new visual system:

- Signature card-header typography
- Existing body and secondary text hierarchy
- Signature spacing and compact dashboard density
- Zentra blue for active states and actions
- Existing border opacity and corner-radius vocabulary
- Lucide icons consistent with the sidebar treatment
- Smooth, restrained state transitions
- Clear focus states and semantic buttons
- Laptop-friendly responsive sizing without forced zoom

The signature pass may reorganize spacing and grouping, but it may not remove predecessor content or alter familiar labels without main-agent approval.

## Placeholder behavior

Controls remain keyboard-accessible buttons, tabs, links, or selects as appropriate. Actions do not navigate, download, mutate records, or open unfinished panels in this phase. Where a control requires feedback to avoid appearing broken, it may expose a harmless presentational state, but no new application workflow is introduced.

## Subagent chain

### 1. Reconstruction agent

- Inspect the live BeaconOS Overview and its relevant source.
- Implement all predecessor sections with placeholder data.
- Create reusable, typed Overview components.
- Integrate the Overview into the correct deep-module tab.
- Preserve section names, values, empty states, and visible actions.
- Do not apply speculative visual redesign beyond the structure needed for parity.

### 2. Signature agent

- Start only after reconstruction is complete.
- Review the reconstruction against Zentra's existing components and CSS.
- Apply Zentra typography, spacing, borders, icons, density, responsive behavior, and restrained animation.
- Preserve all content and actions delivered by the reconstruction pass.
- Avoid unrelated changes elsewhere in the dashboard.

### 3. Main-agent validation

- Review the complete diff and preserve unrelated user changes.
- Compare the final Zentra Overview directly against the live BeaconOS predecessor.
- Verify every item in the content parity checklist.
- Verify the Overview alone is full-width while My details, Documents, Requests, and Privacy retain the 3fr/2fr split.
- Verify all placeholder controls remain accessible and non-destructive.
- Run TypeScript validation.
- Do not perform visual browser testing unless the user requests it.

Any missing predecessor content returns to the responsible subagent before the migration is considered complete.

## Out of scope

- Backend integration
- Real navigation or downloads
- Record editing or persistence
- Permission and authorization logic
- Migration of the other four record tabs
- Changes to the global dashboard shell
- Mobile-specific redesign below the project's supported screen range

## Acceptance criteria

- Selecting `Check your details → Overview` renders the complete migrated Overview.
- Every predecessor section, value category, empty state, and visible action is present.
- Existing BeaconOS customers can recognize the information and terminology.
- The content uses Zentra's established visual signatures and avoids the predecessor's clustered equal-weight presentation.
- Overview is full-width; the other record tabs keep their existing split.
- Components are reusable and placeholder data is separable from presentation.
- No placeholder action causes navigation, downloads, or record mutation.
- TypeScript validation completes without errors.
