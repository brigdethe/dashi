# BeaconOS Design System: Absolute Source of Truth for Design Choices

This document is the absolute, definitive authority for all visual, architectural, and interaction design choices in BeaconOS and its frontend implementations. It supersedes informal precedents, oral understandings, and isolated legacy styles.

This repository is the rebuilt frontend of the BeaconOS product whose source repository lives at `C:\Users\Bright\Desktop\BeaconOS`. The local `zentra` folder name and remaining `zentra` implementation identifiers exist only to avoid a filesystem naming conflict; they do not identify a separate product. Use the source repository for established product content and backend contracts, and use this document and the rendered `01. Overview` page for the rebuilt frontend's visual treatment.

All agents and engineers modifying or creating components in this repository must strictly adhere to the exact tokens, primitives, measurements, and patterns specified herein.

---

## 1. Design Posture and Core Principles

BeaconOS is an enterprise platform built for African workforces (Ghana first), engineered to be **compact, calm, deliberate, and high-density**. Visual hierarchy is communicated through typography, spacing, contrast, and alignment, never through decorative chrome or visual noise.

1. **Content First**: Preserve content before styling it. Never sacrifice data legibility for visual styling.
2. **One Visual Idea**: Prefer one clear visual idea per card or section. Avoid nested cards within cards unless explicitly governed by the Deep-Module Nested Surface rule.
3. **Exact Token Conformance**: Use established tokens and primitives exactly. Do not invent custom values for convenience.
4. **Calm Contrast**: Inactive content remains neutral. Do not use signature blue as generic decoration or accent styling.
5. **No Decorative Clutter**:
   - Zero emoji in code, source, comments, or UI chrome (only allowed in user-generated content).
   - No em dashes in UI copy or documentation.
   - Do not wrap arbitrary metrics, labels, or icons in unnecessary pill or box containers.
   - **No Pill-Shaped Tags or Chips for Data Fields**: Never wrap data fields, metadata attributes, or list items (e.g. *Full name*, *Date of birth*, *Base salary*, *SSNIT number*) in pill-shaped badge or chip containers. Pill-shaped item containers are strictly prohibited across the entire project. Instead, present items as a clean bulleted list using dot markers matching the "What is still missing" pattern (`.overview-missing-list`) in the deep module overview.
   - **No Pill-Shaped Status Labels**: Statuses use plain text, optionally preceded by a small semantic dot. Do not enclose status words in pills, chips, badges, or tinted capsules.
   - **No Tables in Cards**: Tables and their headings live in unframed page or pane sections. Never wrap a table in a primary card, nested card, or card-like shell.
6. **Frontend-Only Boundary**: Preserve visual structures and clean props/interfaces without inventing speculative backend endpoints, fake databases, or unrequested mutation behavior.

---

## 2. Design Authority and Conflict Resolution

When evaluating design choices, resolve conflicts according to this strict hierarchy:
1. **Direct User Instructions**: Explicit instructions given in the current task take immediate precedence.
2. **This Document (`docs/design-rules.md`)**: The authoritative design rules specification.
3. **Repository Rules (`AGENTS.md`)**: Core mandatory constraints and operational rules.
4. **Canonical Components**: Verified sibling implementations (`SidePanel.tsx`, `AgendaCard.tsx`, `DeepModulePanel.tsx`).

*Rule on Inconsistencies*: If existing code conflicts with this document, report the inconsistency and ask before silently copying or normalizing an unapproved precedent.

### 2.1 Canonical Overview Reference

The rendered **01. Overview** landing page is the canonical visual reference for BeaconOS. New and existing modules must reuse its hierarchy instead of creating parallel treatments.

| Contract | Canonical Overview treatment |
| :--- | :--- |
| **Primary Text** | `#111111` in light mode / `#F3F4F6` in dark mode |
| **Secondary Text** | `#737373` in light mode / `#9CA3AF` in dark mode |
| **Primary Action** | `#2563EB` surface with white text, as used by active tabs and "Open My Modules" |
| **Primary Card** | `24px` radius, signature border and shadow, as used by Alerts and Hiring |
| **Nested Card** | `18px` radius with the nested-surface border |
| **Card Padding** | `14px`, increasing to `16px` at `640px` |
| **Primary Layout Gap** | Shared responsive `var(--dashboard-layout-gap)` contract |
| **Deep-Module Split** | `11 : 9`, collapsing to one column on mobile |
| **Standard Icon** | `17px`, standalone, inheriting the surrounding text color |
| **Selection** | Existing sliding `SignaturePill` treatment |

The Overview page is the authority for hierarchy, not a source of arbitrary one-off values. Reuse the semantic roles below whenever the same kind of information appears elsewhere.

---

## 3. Typography System and Scale

The product exclusively uses **`Haffer, Arial, sans-serif`**. Web fonts are declared in `src/index.css` across weights 100, 300, 400, 500, 600, 700, 800, and 900.

### 3.1 Typography Hierarchy Table

| Role | Canonical Overview Example | Font Size | Font Weight | Letter Spacing | Line Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Title** | "01. Overview" | `40px` to `44px` desktop | `550` | `-0.035em` | `1.0` |
| **Page Description** | "Your workspace at a glance..." | `14px`, increasing to `15px` at `640px` | `400` | `-0.01em` | `1.25` |
| **Hero Metric** | "+17%" in the insight card | `52px` to `58px` | `550` | `-0.04em` | `1.0` |
| **Compact KPI** | "12" in Hiring | `34px` | `550` | `-0.05em` | `1.0` |
| **Profile Statistic** | "9.7k" in the profile card | `24px` | `550` | `-0.025em` | `1.0` |
| **Card Heading** | "Alerts", "Hiring", "Welcome back, Adwoa." | `20px`, increasing to `22px` at `640px` | `550` | `-0.03em` | `1.0` |
| **Identity Heading** | "Adwoa Owusu" | `20px` | `550` | `-0.02em` | `1.0` |
| **Section Heading** | "People", "Operations" | `17px` | `550` | `-0.025em` | `1.1` |
| **Feature Headline** | "Welcome to DJAY." | `16px` | `600` | `normal` | `1.3` |
| **Primary Content** | Alert titles and module names | `14px` | `400` | `normal` | `1.4` to `1.5` |
| **Navigation / Action** | Sidebar items and "Open My Modules" | `13.5px` | `400` / `500` (active: `600`) | `-0.01em` | `1.2` |
| **Compact Control** | Alert tabs and dates | `13px` | `400` / `500` | `normal` | `1.2` |
| **Supporting Text** | Alert descriptions | `12px` | `400` | `normal` | `1.35` to `1.4` |
| **Metadata** | Job titles and compact tabs | `11.5px` | `400` / `500` | `normal` | `1.25` |
| **Chart Tooltip** | "Tu - 4 roles opened" in Hiring | `11px` | `600` | `normal` | `1.0` |
| **Compact Metadata** | "vs last week" in Hiring | `10.5px` | `400` | `normal` | `1.0` |
| **Counter / Microcopy** | Red alert count | `10px` | `550` | `normal` | `1.0` (tabular) |
| **Chart-Only Label** | Hiring chart axes | `8.5px` | `400` | `normal` | `1.0` |

Responsive page-title sizes below desktop remain the established `36px` tablet, `32px` mobile, and `28px` compact-mobile values. Chart-only labels are reserved for dense chart axes and must not be used for ordinary interface copy.

### 3.2 Typography Rules
- **Role first**: Choose the matching semantic role from the hierarchy table before writing a font size. Do not create an intermediate size for local convenience.
- **Overview parity**: Components with the same role as an Overview element must use the same size, weight, tracking, and line-height treatment.
- **No decorative capitalization**: Do not use uppercase text with wide tracking for normal section headings. Reserve uppercase exclusively for compact category flags (e.g. sidebar section label).
- **Weight discipline**: Reserve weight `550` and `600` for structural headers and active selection states. Do not add arbitrary bold weights to body text.
- **Number formatting**: Numbers use Ghana-first UK formatting (`en-GB`): thousands comma (`1,284`), decimal period (`GHS 8,450.00`). Tabular figures (`tabular-nums`) are required on all counters and tables.

---

## 4. Color Architecture and Contrast System

### 4.1 Signature Color Roles

- **Signature Blue**: `#2563EB`
  - Used for primary call-to-action buttons, active selection pills (`SignaturePill`), keyboard focus rings (`focus-visible:ring-[#2563EB]`), the 3px page heading accent bar, and subtle borders.
  - Dark Mode Accent: `#60A5FA` / `#93C5FD` for text highlights and hover states.
  - Never used as a general decorative background or for non-interactive text.

### 4.2 Light vs. Dark Mode Token Mapping

| Token Role | Light Mode Value | Dark Mode Value | Usage Context |
| :--- | :--- | :--- | :--- |
| **Base Canvas / Embed** | `#c2d0e7` (body) / `#FFFFFF` (embed) | `#141820` | Full viewport background and embedded dashboard board. |
| **Primary Card Surface** | `#FFFFFF` | `#1C2230` | Top-level dashboard cards (`SidePanel`, `AgendaCard`, `Banner`, etc.). |
| **Nested Card Surface** | `#FFFFFF` | `#222938` | Internal cards inside Deep Modules (`.overview-card`). |
| **Nav & Pill Track** | `#EEF1F6` / `#F4F4F2` | `#1F2937` | Background container for sliding pills (`TopTab`, filter bars). |
| **Primary Text** | `#111111` | `#F3F4F6` | Card headers, main numbers, active labels, high contrast titles. |
| **Body Text** | `#444444` | `#D1D5DB` | Standard copy, field values, list content. |
| **Secondary Text** | `#737373` | `#9CA3AF` | Subtitles, secondary descriptions, inactive navigation labels. |
| **Quiet / Meta Text** | `#888888` / `#5F6368` | `#9CA3AF` / `#6B7280` | Timestamps, empty state notes, field hints, auxiliary notes. |
| **Primary Card Border** | `rgb(37 99 235 / 0.25)` | `rgb(255 255 255 / 0.10)` | Standard 1px card boundary. |
| **Nested Card Border** | `rgb(37 99 235 / 0.16)` | `rgb(255 255 255 / 0.10)` | Boundary for cards within Deep Modules (`.overview-card`). |
| **Control / Popover Border**| `rgb(37 99 235 / 0.30 - 0.35)` | `rgb(255 255 255 / 0.14)` | Borders for inputs, popovers, and interactive triggers. |
| **Internal Dividers** | `rgb(37 99 235 / 0.10 - 0.12)` / `#E5E7EB` | `rgb(255 255 255 / 0.08 - 0.10)` | Horizontal separators between rows and header lines. |

### 4.3 Semantic Status Palette
- **Success / Verified / Positive**: `#14B83C` / `#15B83D` (Background wash: `#EBF8EE`, border: `#CEEED6`).
- **Attention / Danger / Alerts**: `#DC2626` / `#FF453A` (Text on badge: `#FFFFFF`, shadow: `0 1px 3px rgba(220,38,38,0.35)`).
- **Self-Asserted / Neutral**: `#737373` / `#9CA3AF`.

---

## 5. Surface and Elevation Architecture

BeaconOS employs a rigorous **3-Tier Surface Hierarchy** to maintain distinct depth and separation without heavy elevation:

```
+-------------------------------------------------------------------+
| Tier 1: Embed Board (Light: #FFFFFF / Dark: #141820)             |
|                                                                   |
|   +-------------------------------------------------------------+ |
|   | Tier 2: Primary Card (Light: #FFFFFF / Dark: #1C2230)       | |
|   | Radius: 24px | Border: 1px #2563EB/25 (Dark: white/10)      | |
|   | Padding: p-3.5 sm:p-4                                       | |
|   |                                                             | |
|   |   +-------------------------------------------------------+ | |
|   |   | Tier 3: Nested Card (Light: #FFFFFF / Dark: #222938)  | | |
|   |   | Radius: 18px | Border: 1px #2563EB/16 (Dark: white/10) | | |
|   |   | Padding: 14px (0.875rem)                              | | |
|   |   +-------------------------------------------------------+ | |
|   +-------------------------------------------------------------+ |
+-------------------------------------------------------------------+
```

### 5.1 Primary Cards (Tier 2)
- **Radius**: `24px` (`rounded-[24px]`).
- **Padding**: `p-3.5 sm:p-4` (`14px` on mobile, increasing to `16px` at `sm` breakpoint).
- **Light Border**: `1px solid rgb(37 99 235 / 0.25)` (`border-[#2563EB]/25`).
- **Light Surface**: `#FFFFFF`.
- **Light Shadow**:
  ```css
  box-shadow: 0 8px 28px -6px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(15, 23, 42, 0.04);
  ```
- **Dark Border**: `1px solid rgba(255, 255, 255, 0.10)` (`dark:border-white/10`).
- **Dark Surface**: `#1C2230` (`dark:bg-[#1C2230]`).
- **Dark Shadow**:
  ```css
  box-shadow: 0 8px 28px -6px rgba(0, 0, 0, 0.45);
  ```

### 5.2 Deep-Module Nested Surfaces (Tier 3)
Applies to internal cards within deep-dive panels (e.g. Check Details Overview, My Details sections):
- **Radius**: `18px` (`rounded-[18px]`).
- **Padding**: `0.875rem` (`14px`).
- **Light Border**: `1px solid rgb(37 99 235 / 0.16)`.
- **Light Surface**: `#FFFFFF`.
- **Light Shadow**: `0 8px 22px -20px rgb(15 23 42 / 0.42)`.
- **Dark Border**: `1px solid rgba(255, 255, 255, 0.10)`.
- **Dark Surface**: `#222938`.
- **Dark Shadow**: `0 8px 22px -20px rgb(0 0 0 / 0.72)`.

### 5.3 Popovers and Overlays
- **Radius**: `16px` (`rounded-2xl`).
- **Padding**: Compact `p-3` (`12px`) or `py-1.5`.
- **Light Surface**: `bg-white/95 backdrop-blur-md`.
- **Light Border**: `1px solid rgb(37 99 235 / 0.30 to 0.35)`.
- **Light Shadow**: `0 16px 40px -6px rgba(0, 0, 0, 0.18)` or `0 12px 32px -4px rgba(0,0,0,0.14), 0 0 1px 1px rgba(0,0,0,0.05)`.
- **Dark Surface**: `bg-[#1F2937]/95 backdrop-blur-md`.
- **Dark Border**: `1px solid rgba(255, 255, 255, 0.14)`.

---

## 6. Spacing and Layout Grid System

### 6.1 Primary Layout Gap
- All primary sibling cards and dashboard regions use `var(--dashboard-layout-gap)`.
- Fluid clamp on desktop: `clamp(0.875rem, calc(0.9375vw + 0.125rem), 1.25rem)` (`14px` to `20px`).
- Fixed default desktop: `1.25rem` (`20px`).
- Tablet: `0.875rem` (`14px`).
- Mobile: `0.75rem` (`12px`) down to `0.625rem` (`10px`).
- **Rule**: Never hardcode an independent gap between primary sibling cards.

### 6.2 Internal Component Spacing
- Internal component spacing is independent and must not inherit the layout-gap token automatically.
- Card padding: `p-3.5 sm:p-4` (`14px` / `16px`).
- Nested Overview card padding: `0.875rem` (`14px`).
- DeepModule header padding: `px-5 py-4` (`20px` x `16px`).
- Free-form rows (e.g. `ContactProfileCard`): `px-3 py-1.5 sm:px-3.5 sm:py-2`.

---

## 7. Shape Vocabulary (Border Radii)

| Element Type | Exact Radius | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Cards & Major Panels** | `24px` | `rounded-[24px]` | `SidePanel`, `AgendaCard`, `Banner`, `DeepModulePanel`. |
| **Nested Cards** | `18px` | `rounded-[18px]` | `.overview-card`, record section containers. |
| **Popovers & Overlays** | `16px` | `rounded-2xl` | `FluidPopover`, `OverflowMenu`, dropdowns. |
| **Interactive Rows & Buttons** | `14px` | `rounded-[14px]` | SidePanel item rows, mobile nav trigger, accordion headers. |
| **Compact Inputs & Badges** | `10px` | `rounded-[10px]` | Search inputs, small buttons, logo boxes. |
| **Selection Pills & Counters** | `9999px` | `rounded-full` | `SignaturePill`, `TopTab`, counter dots. |

*Pill Shape Restriction*: Pill-shaped surfaces are strictly reserved for sliding selection indicators (`SignaturePill`, `TopTab`) and compact counters. Status labels, tags, chips, data fields, metadata attributes, and item lists must not use pill containers.

---

## 8. Icons and Visual Primitives

- **Strict Appearance Rule**: All interface icons are pure black (`#111111` in light mode, `#F3F4F6` in dark mode) with **no background container** and **no background color**.
- **No Decorative Containers**: Absolutely no decorative circular, square, or boxed icon containers (no blue washes, no tinted tiles, no rounded backgrounds). Icons must render standalone directly on the card surface unless the container is an established interactive action button (e.g. `overview-icon-action`).
- **Library**: Lucide Icons exclusively (`lucide-react`).
- **Standard Size**: `17px` by `17px` (`h-[17px] w-[17px]`). Display / empty state icons may scale to `24px` (`h-6 w-6`), still standalone with no background tile.
- **Standard Stroke**: `strokeWidth={2}`.
- **Strong / Emphasized Stroke**: `strokeWidth={2.25}` for active indicators and accordion arrows (`ChevronRight`), or `strokeWidth={2.5}` for high-importance header triggers (`Search`, `Bell`).
- **Color Inheritance**: Icons inherit surrounding text color (`currentColor`). They must not be made artificially faint or transparent.

---

## 9. Motion, Springs, and Transitions

Motion in BeaconOS communicates state changes and spatial relationships; it never decorates an idle screen.

### 9.1 The Signature Selection Pill
Used whenever selection moves between sibling tabs, navigation items, or filter rows:
```ts
export const SIGNATURE_PILL_TRANSITION = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.7,
};
```
- **Rule**: Reuse `<SignaturePill layoutId="..." />`. One single highlight physically slides across the group to the selected item. Never simulate this with fades or individual backgrounds appearing under each item.

### 9.2 Fluid Popovers and Dropdowns
```ts
const springTransition = {
  type: 'spring',
  stiffness: 520,
  damping: 32,
  mass: 0.72,
};

const panelVariants = {
  initial: { opacity: 0, scale: 0.94, y: -6, filter: 'blur(4px)' },
  animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, scale: 0.96, y: -4, filter: 'blur(3px)' },
};
```

### 9.3 Accordion Disclosure Motion
Used for smooth height collapse/expansion on disclosures and accordion groups (SidePanel, MyDetails QuickLook):
- Component: `AnimatePresence` + `<motion.div>`
- Properties:
  - `initial={{ height: 0, opacity: 0 }}`
  - `animate={{ height: 'auto', opacity: 1 }}`
  - `exit={{ height: 0, opacity: 0 }}`
  - `transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}`
  - `className="overflow-hidden"`

### 9.4 Deep Module Slide Transitions
- Panel Enter/Exit: `x: 100% -> 0`, `opacity: 0.7 -> 1`, `duration: 0.34`, ease `[0.22, 1, 0.36, 1]`.
- Content Tab Cross-fade: `x: 14 -> 0`, `opacity: 0 -> 1`, `duration: 0.20`, ease `[0.22, 1, 0.36, 1]`.

### 9.5 Reduced Motion Parity
All animations respect `prefers-reduced-motion: reduce`. When active, all durations collapse to `0.01ms` and animations are suppressed.

---

## 10. Scrollbar Disciplines

BeaconOS uses two intentional scrollbar treatments:

### 10.1 Quiet Visible Scrollbars (`.thin-scrollbar`)
Used for dense content panels that require a clear scroll affordance (e.g. SidePanel nav, record lists, primary deep module columns):
- `scrollbar-width: thin;`
- Light track: `transparent`, Light thumb: `rgba(37, 99, 235, 0.35)` (hover: `0.55`).
- Dark track: `transparent`, Dark thumb: `rgba(37, 99, 235, 0.45)` (hover: `0.65`).
- Width/Height: `4px`.
- Thumb Radius: `999px`.

### 10.2 Hidden Scrollbars (Scrollable Without Scrollbar Track)
Used where scrollability is required via wheel/trackpad/touch but a visible scrollbar track would disrupt clean alignment (e.g. outer embed container, horizontal tab bar, My Details Quick Look aside):
```css
scrollbar-width: none;
-ms-overflow-style: none;

&::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
```

---

## 11. Deep Module and Record Layout Specifications

### 11.1 Signature Deep Module Split (Mandatory 11 : 9 Standard)
The **11 : 9** split is the mandatory signature standard across all two-column deep module surfaces going forward:
- **Primary / Left Column**: `flex: 11 1 0; min-width: 0;` (55% width share, handles main records/forms, uses `.thin-scrollbar`).
- **Secondary / Right Column**: `flex: 9 1 0; min-width: 0;` (45% width share, handles summary rails/aside cards, uses hidden scrollbar discipline).
- **Layout Gap**: Fluid `clamp(0.875rem, var(--dashboard-layout-gap, 0.875rem), 1.25rem)` (14px–20px).
- **Mobile Responsive**: Mandatory column collapse to `flex-direction: column` with `width: 100%; flex: 1 1 auto` at `<= 767.98px`.

### 11.2 Mutual Exclusivity in Disclosures
- Sibling disclosures like "On file" and "Missing" in the Quick Look aside complement each other: opening one closes the other.
- Disclosure titles use the standard `17px` (`font-[550]`, tracking `-0.025em`) treatment matching adjacent `OverviewCard` titles.

---

## 12. Implementation Audit and Reconciliation Register

This register records verified implementation states and resolves historical discrepancies:

1. **`GrossVolumeCard` Dark Mode**:
   - *Status*: Lacks `dark:bg-[#1C2230] dark:border-white/10 dark:shadow-[0_8px_28px_-6px_rgba(0,0,0,0.45)]`.
   - *Rule*: When touched or updated, must receive standard Tier 2 dark mode card tokens.
2. **`MyDetailsTab` Right Column Scrollbar**:
   - *Status*: Set to `scrollbar-width: none;` with `-ms-overflow-style: none` and `::-webkit-scrollbar { display: none; }`.
   - *Rule*: Scrollable via trackpad and mouse wheel without visible track or thumb.
3. **Disclosure Section Titles**:
   - *Status*: Standardized at `17px`, weight `550`, tracking `-0.025em`, line-height `1.1` to match `OverviewCard` titles.
4. **Card Padding Consistency**:
   - *Status*: Standardized at `p-3.5 sm:p-4` across all Tier 2 primary cards (`SidePanel`, `AgendaCard`, `ActivityMetricCard`, `Banner`, `DeepModulePanel`).

---

*End of Absolute Source of Truth Specification.*
