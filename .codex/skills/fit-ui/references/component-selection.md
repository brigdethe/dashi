# Deep Module Component Selection

Choose from this vocabulary before writing JSX or CSS.

| Data or task | Use | Avoid |
| --- | --- | --- |
| A few balances or independently explained facts | One vertical list with dividers; label, value, supporting text | Metric tile grids or side-by-side mini cards |
| Repeated records sharing fields | Unframed `DeepModuleTable` section with semantic headers and rows | A table inside a card or stacked cards that hide comparison columns |
| Narrative records with different metadata | `DeepModuleRecordRow` | A table with mostly empty cells |
| Label and value details | Flat definition-style rows inside one `DeepModuleCard` | Pills, chips, or one card per field |
| Missing fields or short item names | The established blue-dot bulleted list | Tags or enclosed badges |
| A form | `DeepModuleField` with the shared input/select shell | Ad hoc labels and controls |
| A section command | Plain blue text action using the established Deep Module treatment | Filled button, icon tile, or oversized CTA |
| Status | Plain status text, optionally with a small semantic dot | Pills, chips, badges, or tinted capsules |
| Independent content group | One `DeepModuleCard` | A card used only to fill space |
| Two genuinely different workflows | `DeepModuleLayout` with named panes | Columns created only to make the screen look busy |

## Designer Pass

1. Name the user's immediate question.
2. Put the shortest direct answer first.
3. Group supporting evidence by meaning, not by visual symmetry.
4. Make repeated attributes comparable at a glance.
5. Keep the primary action visible but quieter than the content unless the user is already inside a form.
6. Read every heading aloud. Replace sentences and conversational phrasing with short product nouns or tasks.
7. Remove any container that does not clarify ownership, grouping, or interaction.

Use Check Your Details as precedent: cards establish non-tabular sections, unframed tables carry repeated structured records, rows carry narrative records, fields carry input, blue-dot lists carry missing items, and plain blue text carries ordinary actions.
