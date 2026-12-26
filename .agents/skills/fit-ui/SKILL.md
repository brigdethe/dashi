---
name: fit-ui
description: Bring UI in C:\Users\Bright\Downloads\zentra-analytics-dashboard into exact BeaconOS visual-system alignment. Use only in this BeaconOS frontend rebuild for visual implementation, refinement, consistency reviews, responsive corrections, dark-mode parity, or pixel-level fidelity work.
---

# Fit UI

Make the rebuilt BeaconOS interface conform exactly to its approved visual hierarchy. Visual fidelity includes product language and choosing the right information structure, not merely matching token values.

## Authority

- Work only in `C:\Users\Bright\Downloads\zentra-analytics-dashboard`.
- Read and follow its `AGENTS.md` and `docs/design-rules.md` before proposing frontend edits.
- Treat the rendered `01. Overview` page and established shared primitives as canonical evidence.
- Treat the completed Check Your Details tabs as the canonical Deep Module component vocabulary.
- Use `C:\Users\Bright\Desktop\BeaconOS` only to understand content and interaction intent. Never use its styling as visual authority.
- Read [references/verification.md](references/verification.md) before final visual verification.
- Read [references/component-selection.md](references/component-selection.md) before choosing a layout or component for new data.

## Workflow

1. State the screen's primary user question in one sentence. Use it to decide what deserves first position and strongest emphasis.
2. Inspect the affected component, its styles, its primitive, and the matching pattern in Check Your Details.
3. Classify the content before styling it: narrative, metric, field-value record, homogeneous collection, comparison, history, form, or command.
4. Choose the component from the selection reference that makes the data easiest to scan and compare. Do not choose cards first and force the data into them.
5. Review every visible label for concise SaaS language. Prefer direct noun labels such as `Leave requests` and `Balance history`; reject conversational headings such as `Leave you have asked for` or `Why your balance is what it is`.
6. Establish reading order and density before colors or spacing. Default to one clear vertical sequence; introduce columns only when two regions have distinct jobs and remain independently legible.
7. Identify the semantic typography, surface, control, icon, spacing, motion, and layout roles involved.
8. Compare the implementation against existing tokens and primitives. Report conflicts instead of normalizing legacy inconsistencies.
9. State the intended frontend changes and wait for the approval required by `AGENTS.md`.
10. Make the smallest complete change. Reuse or extend an established primitive only when its existing interface cannot express the approved design.
11. Preserve data meaning, interactions, and connector boundaries unless the user explicitly changes scope. Tighten labels without changing their meaning.
12. Complete responsive behavior, dark mode, focus states, disabled states, overflow, scrolling, and reduced motion for touched surfaces.
13. Run focused static verification, then inspect the affected interface in a real browser using the project verification reference.

## Guardrails

- Do not introduce unapproved colors, font sizes, spacing values, radii, shadows, breakpoints, icon treatments, or animations.
- Do not create approximate copies of existing primitives.
- Do not turn a small record set into a dashboard-like tile grid. Default to one readable column unless comparison is the clear purpose.
- Do not use multiple cards when dividers, rows, or one table communicate the hierarchy more clearly.
- Do not preserve a source component choice when the rebuilt Deep Module has a better established pattern for the same data.
- In Deep Modules, use the established plain blue text treatment for card and section CTAs. Do not introduce filled CTA buttons unless the user explicitly approves that exception.
- Use `DeepModuleTable` for structured histories, archives, ledgers, and other records whose fields repeat across rows.
- Render every table in an unframed section. Never put `DeepModuleTable` inside `DeepModuleCard` or a card-like container.
- Render status as plain text, optionally with a small semantic dot. Never use pill-shaped status labels.
- Headings name the object or task. Explanations belong in supporting copy, not in conversational headings.
- Do not add decorative icon containers, data chips, nested cards, or visual clutter prohibited by the design rules.
- Do not redesign adjacent content or use visual polish as permission to rename, remove, or reorder product information.
- Do not claim visual parity without browser inspection.
