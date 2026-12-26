# BeaconOS Source Map

Use only the entries relevant to the requested port.

## Repositories

- Source product, read-only by default: `C:\Users\Bright\Desktop\BeaconOS`
- Rebuilt frontend, writable target: `C:\Users\Bright\Downloads\zentra-analytics-dashboard`

## Source Lookup Order

1. Read the source `AGENTS.md` routing table.
2. Find the product status and integration ownership in `HANDOFF.md`.
3. Read a named feature handoff under `docs/` when one exists.
4. Inspect the matching source UI under `frontend/src/app/` and `frontend/src/components/modules/`.
5. Inspect client adapters and shared types under `frontend/src/lib/` and `frontend/src/types/`.
6. Confirm response and mutation contracts in `backend/FRONTEND_HANDOFF.md`, then inspect the matching `backend/modules/` router and schema only when needed.
7. Use source tests to resolve expected states and edge cases.

## Target Lookup Order

1. Read `AGENTS.md` and `docs/design-rules.md`.
2. Find the target registration in `src/data/sidePanelCatalog.ts` and `src/components/deep-modules/deepModuleConfig.ts`.
3. Inspect `src/components/DeepModulePanel.tsx` and the relevant folder under `src/components/deep-modules/`.
4. Reuse `DeepModulePrimitives.tsx` and `deep-module-primitives.css`.
5. Keep domain data, types, presentation, and unique styles separated according to the nearest established module pattern.

## Employee Record Starting Point

For Check Your Details and `/my-data`, begin with:

- `docs/MY_DATA_RECORD_HANDOFF.md`
- `frontend/src/app/my-data/`
- `frontend/src/components/modules/my-data/`
- `frontend/src/lib/self-service/record-client.ts`
- `frontend/src/types/record.ts`
- The self-service contract section in `backend/FRONTEND_HANDOFF.md`

Do not assume these paths govern another module. Return to the source routing table for each new port.
