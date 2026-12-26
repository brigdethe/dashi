# BeaconOS Frontend Rules

## Project Intent and Repository Relationship

- **BeaconOS is the final product name.** This repository is the rebuilt BeaconOS frontend.
- The local folder and some internal identifiers retain the legacy `zentra` name only to avoid colliding with the source repository. Do not interpret `zentra` as a separate product or rename those identifiers unless the user explicitly requests it.
- The source BeaconOS repository is `C:\Users\Bright\Desktop\BeaconOS`.
- Use the source repository as the authority for established product content, domain terminology, workflows, data meaning, and existing backend/API contracts.
- Use this repository's `docs/design-rules.md`, shared components, and approved Overview page as the authority for presentation. Do not copy the source repository's visual treatment when it conflicts with this repository's design system.
- Deep-module work should port the relevant source content into the immediate Deep Module display. Keep the result compact, legible, responsive, and complete within that interaction model instead of reproducing an entire source page mechanically.
- Prepare frontend boundaries for the real connectors in the source repository by deriving props, types, states, and service interfaces from its documented or implemented contracts. Do not invent endpoints, payloads, permissions, mutations, or backend behavior.
- This repository remains frontend-only. Reading the source backend is allowed for contract discovery; changing or running it is outside scope unless the user explicitly requests work in that repository.

These rules are mandatory for every agent working in this repository. Direct user instructions override this file.

## Work Style

- Be thorough and token-efficient.
- Read only the files relevant to the task and inspect the nearest established pattern before editing.
- Consider affected states, responsive behavior, accessibility, and realistic edge cases.
- Make the smallest complete change. Do not rush, guess, or use shortcuts to finish faster.
- Do not pad the process with long plans, repeated summaries, performative checklists, routine narration, broad audits, or redundant tests.
- Report only material assumptions, real conflicts or blockers, important implementation decisions, and the final result with verification evidence.
- Do not create plans, specifications, or other process documents unless the user requests them.
- Do not modify this file unless the user explicitly requests it.

## Frontend Pre-Approval Gate (Mandatory)

- **Always confirm before editing frontend code**: Before making ANY changes to frontend code (components, styles, markup, layout, interactions, or configuration), agents MUST state their intended change in one straight sentence and wait for explicit user approval.
- **Skip confirmation exception**: If the user prompt ends with "sc" (or "skip confirmation"), skip the confirmation step and proceed immediately without asking for approval.
- **No dumps or long proposals**: When confirmation is required, state the intent in a single direct sentence instead of a multi-paragraph dump or checklist.
- **Do not touch the frontend without prior sign-off**: No file edits, deletions, or new frontend files until the user reviews the single-sentence proposal and explicitly approves it, unless the prompt ends with "sc".

## Frontend-Only Boundary

- This repository is strictly for frontend work.
- Build visual structure, responsive layouts, presentation states, and explicitly requested client-side interactions.
- Tabs, dropdowns, accordions, modals, hover states, drag behavior, and temporary in-memory selections are allowed when the design requires them.
- Use placeholder data and leave clean props, types, interfaces, or service boundaries where backend endpoints can attach later.
- Do not create APIs, servers, databases, authentication, persistence, data mutations, backend integrations, business workflows, or speculative product functionality.
- Do not make placeholder controls appear to perform real operations. Preserve their presentation without inventing outcomes.

## Design Authority

- Reuse the established design system and shared primitives. Do not create approximate copies.
- Use `docs/design-rules.md` for the detailed application of this signature system.
- ASK before introducing any new color, spacing value, radius, shadow, font size, icon treatment, animation, or other visual pattern.
- Existing code is evidence, not automatic authority. If it conflicts with this file, identify the exact inconsistency and ask the user which takes priority before proceeding.
- Do not silently preserve, normalize, or copy an inconsistency as precedent.
- Do not redesign adjacent components, remove unfamiliar content, rename familiar labels, or clean up unrelated code.
- Preserve all existing content during migrations or redesigns unless the user explicitly authorizes a change.

## Signature System

### Typography

- Use `Haffer, Arial, sans-serif` throughout the product.
- Signature card headers are `20px`, increasing to `22px` at `640px`.
- Signature card headers use weight `550`, tight `-0.03em` tracking, and compact line height.
- Use normal readable casing. Avoid tiny, uppercase, heavily tracked labels unless the user explicitly requests them.
- Subtext and section subtitles must always be concise and fit on a single line.

### Color and states

- Signature blue is `#2563EB`.
- Use signature blue for primary actions, selected states, and intentional emphasis, not as general decoration.
- Active selections use a blue surface with white text.
- Inactive content stays neutral. Hover may use a restrained blue wash.
- Prefer calm, high-contrast presentation. Avoid emoji decoration, unnecessary colored highlights, and competing accent colors.

### Cards and surfaces

- Signature card padding is `p-3.5 sm:p-4`.
- Primary sibling cards and dashboard regions use `var(--dashboard-layout-gap)`. Its established fluid range is `14px` to `20px`.
- Do not hardcode independent gaps between primary sibling cards. Internal component spacing is separate and must not inherit the layout-gap token automatically.
- Signature card radius is `24px`.
- Standard card borders are `1px solid rgb(37 99 235 / 0.25)`.
- Standard light card surfaces are white.
- Signature light shadow is `0 8px 28px -6px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(15, 23, 42, 0.04)`.
- Use a card only for an independently grouped surface. Do not wrap content in a card merely to make it look designed.
- Tables are always unframed. Never place a table inside a card or add a card-like shell around a table section.
- Avoid excessive nested shells, panels inside panels, gratuitous pills, and duplicated framing.
- **Never use pill-shaped status labels**: Render statuses as plain text, optionally with a small semantic dot. Rounded selection backgrounds remain reserved for navigation and mode selection through `SignaturePill`.
- **Never implement pill-shaped tags or chips for data fields**: Do not wrap data fields, attributes, or item names (e.g. Full Name, DoB, Base salary) in pill-shaped containers. Instead, format them as a bulleted list matching the 'What is still missing' pattern in the deep module overview (a clean 5px `#2563EB` dot marker with no surrounding pill enclosure).

### Icons

- All interface icons are pure black (`#111111`, `#F3F4F6` in dark mode) with NO colored or tinted backgrounds.
- Do not add decorative circular, square, or boxed icon containers (no background tiles, no blue tints, no washes) under any circumstances. Icons must be standalone unless inside an established interactive action button.
- Use Lucide icons unless the user provides or approves another source.
- Standard interface icons are `17px` by `17px` with stroke width `2`.
- Stroke width `2.25` is allowed for established stronger or active icons.
- Icons inherit the surrounding text color. Do not make them faint by default.

### Motion

- Motion must be smooth, restrained, and communicate a state change.
- Selection changes use the shared `SignaturePill` so one highlight physically slides to the selected item.
- Do not replace signature selection motion with fades, vertical swaps, or independently appearing backgrounds.
- The signature pill spring is stiffness `420`, damping `34`, and mass `0.7`.
- Reuse existing Motion and popover primitives. Do not add an animation dependency without approval.
- Do not add continuous decorative animation. Respect reduced-motion preferences.

## Layout Principles

- Never use forced page zoom or CSS scaling to simulate responsiveness.
- Preserve the composition's capacity for additional components.
- Maintain deliberate alignment, spacing relationships, and content hierarchy across sibling components.
- Do not introduce redundant outer frames or nested shells.
- Treat responsive behavior as task-specific. Do not establish new global breakpoints, fixed viewport targets, or layout transformations without user approval.
- Preserve current responsive behavior when it is outside the requested scope.

## Dark Mode

- Maintain and complete dark mode for every component you touch.
- A touched component is incomplete if its content, surfaces, borders, controls, hover states, selected states, focus states, popovers, or charts lose readability or hierarchy in dark mode.
- Reuse established dark-mode tokens and sibling patterns. If those patterns conflict or require a new token, report the inconsistency and ask before proceeding.

## Interaction Rules

- Popovers, menus, and dropdowns must dismiss on outside interaction when appropriate.
- Interactive controls must use semantic elements and have clear focus states and accessible names.
- Keep local presentation behavior separate from future backend behavior.
- Do not invent success messages, data changes, navigation destinations, or workflows for placeholder actions.

## Verification

- Use the smallest decisive verification for the change.
- Prefer focused type-checking, linting, builds, or directly relevant automated tests.
- Do not run a broad test suite when a narrower check proves the change.
- Do not create tests for static visual changes unless the user explicitly requests them.
- Do not open a browser, capture screenshots, compare layouts, inspect responsive sizes, or perform visual audits unless the user explicitly requests visual testing.
- Browser inspection is allowed without prior approval only when it is necessary to reproduce or diagnose a browser-only defect. Keep it limited to the affected behavior; do not expand it into a general visual review.
- Never claim visual verification unless the result was actually inspected in a browser.
- The absence of visual testing does not lower the implementation standard. Inspect the relevant code, preserve behavior, handle applicable states, and complete the requested work thoroughly.

## Completion Reports

- Keep the final report concise.
- State what materially changed, identify any unresolved conflict, and list the verification actually performed.
- Do not repeat the plan, narrate routine edits, or claim checks that were not run.
