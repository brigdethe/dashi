---
name: port-content
description: Port established BeaconOS content, states, and contract shapes from C:\Users\Bright\Desktop\BeaconOS into Deep Modules in C:\Users\Bright\Downloads\zentra-analytics-dashboard. Use only in the BeaconOS frontend rebuild when recreating or extending a module, tab, employee workflow, or record from the source product.
---

# Port Content

Port the product truth before polishing presentation. BeaconOS is the product name; `zentra` appears only in the rebuilt repository's folder and legacy implementation identifiers.

## Repository Boundaries

- Treat `C:\Users\Bright\Desktop\BeaconOS` as read-only unless the user explicitly requests work there.
- Write only to `C:\Users\Bright\Downloads\zentra-analytics-dashboard`.
- Follow the target repository's `AGENTS.md` before editing.
- Read [references/source-map.md](references/source-map.md) to locate the smallest authoritative source set for the requested module.

## Workflow

1. Identify the exact source page, module, and workflow being ported.
2. Read its source components, nearby types, tests, handoff entry, and relevant backend contract. Do not scan the whole source repository.
3. Inventory the visible content, terminology, ordering, states, actions, permissions, and data meaning. Distinguish connected behavior from placeholders.
4. Find the matching target Deep Module and its existing primitives before proposing changes.
5. Preserve source product meaning while fitting the content into the immediate Deep Module viewport. Recompose dense source pages when necessary; do not omit material content or reproduce an entire page mechanically.
6. Reuse `DeepModuleLayout`, `DeepModuleCard`, `DeepModuleTable`, `DeepModuleRecordRow`, `DeepModuleButton`, Deep Module field controls, and established hierarchy tokens.
7. Derive connector-ready props, TypeScript types, loading/empty/error states, and adapter boundaries from real source contracts. Keep placeholder data outside presentation components where the target pattern supports it.
8. Stop and surface a conflict when source implementations, handoffs, tests, and backend schemas disagree. Never invent the winner.
9. Run focused tests and type checking. Use `$fit-ui` after content acceptance when exact visual refinement is requested.

## Guardrails

- Preserve familiar labels and user-visible actions unless the user approves a content change.
- Do not invent endpoints, payload fields, mutations, permissions, calculations, or success behavior.
- Do not wire live API requests by default.
- Do not copy source styling as authority. The target repository owns presentation.
- Keep frontend interfaces compatible with documented source contracts without importing across repositories.
- Maintain dark mode, responsiveness, semantics, and accessibility for every touched component.
