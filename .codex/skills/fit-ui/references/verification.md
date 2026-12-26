# BeaconOS UI Verification

Apply this checklist only to the surfaces changed by the task.

## Before Editing

- Confirm frontend approval under the target `AGENTS.md`.
- Identify the matching semantic roles in `docs/design-rules.md`.
- Inspect the governing primitive and one canonical sibling.
- Record any conflict requiring a user decision.

## Static Checks

- Confirm headings are short noun or task labels written in direct SaaS language.
- Confirm the information shape is appropriate: tables for repeated structured rows, one-column lists for explained balances or facts, and grids only for genuine comparison.
- Confirm Deep Module section actions use the established plain blue text treatment.
- Confirm no table is inside a card or card-like shell.
- Confirm statuses are plain text, optionally with a small semantic dot, and never pill-shaped.
- Use existing typography, color, spacing, radius, border, shadow, icon, motion, and breakpoint tokens.
- Preserve semantic HTML and accessible names.
- Confirm focus, disabled, hover, selected, empty, loading, error, and long-content states where applicable.
- Confirm touched components have complete light and dark treatments.
- Run the narrowest relevant tests and `npm run lint`; run `npm run build` for shared or cross-module changes.

## Browser Checks

- Inspect relevant mobile, tablet, desktop, and large-desktop widths. Use `390px`, `768px`, `1024px`, `1280px`, and the current large desktop size when the change spans the full responsive range.
- Verify no horizontal page overflow, clipped controls, overlapping text, unintended two-column retention, or competing scroll containers.
- Verify tabs and selected controls remain visible, keyboard reachable, and correctly labeled.
- Verify card hierarchy, typography, spacing, icon treatment, and motion against the canonical Overview treatment.
- Check light and dark mode after interactions settle. Respect reduced motion.
- Report only inspections actually performed; never infer visual parity from source code alone.
