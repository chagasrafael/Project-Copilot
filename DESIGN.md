---
name: "17 - Status Report"
description: "Cockpit local para gestao diaria de portfolio e status report executivo."
colors:
  canvas-soft: "#f6f4f8"
  canvas-raised: "#fbfaff"
  ink-high: "#24142c"
  ink-default: "#392a41"
  ink-muted: "#76677d"
  ink-soft: "#5d4d66"
  surface-sidebar: "#ffffff"
  surface-panel: "#ffffff"
  surface-panel-strong: "#faf7fd"
  surface-row: "#fbf9fd"
  surface-field: "#ffffff"
  primary-purple: "#380054"
  primary-lilac: "#BD4AFF"
  primary-purple-tint: "#f1d9ff"
  state-success: "#4f7c15"
  state-success-bg: "#eef7e5"
  state-warning: "#a15d00"
  state-warning-bg: "#fff3dd"
  state-danger: "#b02b5d"
  state-danger-bg: "#ffe7ef"
  button-ink: "#ffffff"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0"
  headline:
    fontFamily: "Aptos, Segoe UI Variable, Segoe UI, Inter, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0"
  body:
    fontFamily: "Aptos, Segoe UI Variable, Segoe UI, Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0"
  label:
    fontFamily: "Aptos, Segoe UI Variable, Segoe UI, Inter, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  control: "8px"
  row: "8px"
  panel: "10px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary-purple}"
    textColor: "{colors.button-ink}"
    rounded: "{rounded.control}"
    padding: "0.56rem 0.82rem"
  button-secondary:
    backgroundColor: "{colors.surface-panel-strong}"
    textColor: "{colors.ink-default}"
    rounded: "{rounded.control}"
    padding: "0.56rem 0.82rem"
  card:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink-default}"
    rounded: "{rounded.panel}"
    padding: "0.9rem"
  input:
    backgroundColor: "{colors.surface-field}"
    textColor: "{colors.ink-high}"
    rounded: "{rounded.control}"
    padding: "0.58rem 0.68rem"
---

# Design System: 17 - Status Report

## 1. Overview

**Creative North Star: "Operational Cockpit"**

This interface serves a local management tool, not a marketing surface. Its job is to help a project manager rebuild context quickly before meetings, capture operational updates during dailies, and produce executive status views without manual consolidation. The PRD describes the product as a cockpit that turns fragmented data into actionable management understanding; the UI should make that literal.

The current implementation now uses a restrained light cockpit theme with white/soft-gray surfaces, deep purple primary actions, compact panels, semantic status chips, and a sidebar-first layout. The palette comes from the supplied brand table, but applies only a few colors so the tool remains calm and operational rather than decorative.

The system rejects ornamental dashboard tropes: oversized hero sections, glassmorphism as decoration, repeated identical card grids, purple/neon spectacle, and gradients that compete with status information. The report screen can be visually presentable, but operational screens must prioritize scan speed, table clarity, predictable controls, and low-friction entry.

**Key Characteristics:**
- Dense desktop-first cockpit for Edge and local execution.
- Sidebar navigation, task-focused work areas, and predictable forms.
- Restrained light interface with deep purple primary color and semantic status color doing real work.
- Executive report surfaces should be print-friendly and less app-chrome heavy.
- Refactor direction: stronger data tables, clearer page-specific workflows, and richer report composition.

## 2. Colors

The palette is a restrained light neutral system with deep purple as the primary action color, lilac as hover/focus energy, and a separate semantic status vocabulary derived from the supplied brand palette.

### Primary
- **Roxo-escuro** (#380054): Primary action color and current navigation emphasis. Use for primary buttons, focus rings, active navigation, and high-attention controls.
- **Lilas** (#BD4AFF): Hover/focus-adjacent action state and occasional emphasis. Use sparingly; it is energetic and can dominate a light UI quickly.
- **Lilas Tint** (#f1d9ff): Selected navigation, subtle active backgrounds, and low-intensity purple emphasis.

### Secondary
- **Menta Deep** (#4f7c15): Healthy project state, completed/positive signals, and green semaphore.
- **Laranja Deep** (#a15d00): Risk, attention, and yellow/orange semaphore.
- **Magenta Deep** (#b02b5d): Critical blocker, delayed milestone, stale project, error text, and red semaphore.

### Neutral
- **Soft Canvas** (#f6f4f8): Page background and outer shell.
- **Raised Canvas** (#fbfaff): Slightly raised app background layer.
- **White Surface** (#ffffff): Sidebar, cards, fields, and primary panels.
- **Strong Soft Surface** (#faf7fd): Topbar, hero rows, secondary panels, and quiet emphasis surfaces.
- **Row Soft Surface** (#fbf9fd): Table-like rows, picker rows, and metric blocks.
- **High Ink** (#24142c): Headings and highest-priority labels.
- **Default Ink** (#392a41): Primary body text and secondary button text.
- **Muted Ink** (#76677d): Supporting metadata, empty states, and row descriptions.
- **Soft Ink** (#5d4d66): Metric labels and quiet captions.

### Named Rules

**The Semantic Color Rule.** Green, yellow, and rose are reserved for system state. Do not use them as decoration.

**The Accent Scarcity Rule.** Roxo-escuro and Lilas together should occupy less than 10% of an operational screen. Their rarity gives actions and current selections weight.

**The Tint Rule.** Use tints for selection and status backgrounds; do not use the saturated palette as large surface fills.

## 3. Typography

**Display Font:** Aptos, Segoe UI Variable, Segoe UI, Inter, system-ui, sans-serif  
**Body Font:** Aptos, Segoe UI Variable, Segoe UI, Inter, system-ui, sans-serif  
**Label/Mono Font:** No separate label or mono font currently exists.

**Character:** The typography is a native Windows product UI stack: practical, familiar, and optimized for repeated use in Edge. Aptos gives the app a more current Microsoft 365 feel; Segoe UI keeps compatibility; Inter remains a fallback. It should remain one-family and fixed-scale; do not introduce display fonts or fluid type for labels, data, buttons, or dashboard rows.

### Hierarchy
- **Display** (700, 2rem, 1.15): Current sidebar product title. In the refactor, use only for app identity or major report titles.
- **Headline** (700, 1.15rem, 1.25): Card titles, page section titles, and panel headings.
- **Title** (700, 1rem, 1.3): Row titles, item names, project names inside dense lists, and form group labels.
- **Body** (400, 1rem, 1.45): Normal copy, form fields, row metadata, and report text. Long prose should stay under 75ch.
- **Label** (700, 0.8rem, 0.08em, uppercase): Eyebrows and compact metadata. Use sparingly; uppercase loses value when every panel has it.

### Named Rules

**The Data First Type Rule.** Data and labels must remain more legible than atmosphere. Avoid hero-scale typography inside cards, rows, forms, and sidebars.

**The Fixed Scale Rule.** Do not scale product UI typography with viewport width. Use fixed rem sizes and structural breakpoints.

## 4. Elevation

The current UI uses a light structural surface system: soft-gray canvas, white panels, subtle purple-tinted borders, and small shadows only where they clarify layering. Depth should remain quiet; panels separate through surface color and 1px borders first.

### Shadow Vocabulary
- **Ambient Panel Shadow** (`box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25)`): Current card/topbar/sidebar selection depth. Acceptable as a legacy token, but should be reduced or removed from standard cards during refactor.
- **Panel Border** (`1px solid rgba(255, 255, 255, 0.08)`): Primary separator for topbar, cards, sidebar, and selection box.
- **Row Border** (`1px solid rgba(255, 255, 255, 0.05)`): Quiet separation for list rows and picker rows.

### Named Rules

**The Flat Operational Surface Rule.** Default content panels should read as organized surfaces, not floating promotional cards.

**The Blur Discipline Rule.** Backdrop blur is allowed only where it improves layer separation. Do not use glassmorphism as a visual theme.

## 5. Components

### Buttons
- **Shape:** Rounded rectangle, 8px for normal product buttons unless a component needs a pill shape.
- **Primary:** Solid Roxo-escuro with white text and `0.56rem 0.82rem` padding.
- **Secondary:** Strong Panel Charcoal with default ink and a visible border.
- **Hover / Focus:** Hover uses Lilas for primary actions and stronger tonal fill for secondary actions. Focus uses a 2px Roxo-escuro outline with 2px offset.

### Chips
- **Style:** Badges use uppercase 0.8rem bold text, `999px` radius, and `1px solid currentColor`.
- **State:** Health chips map to `verde`, `amarelo`, `vermelho`; priority currently maps high priority to danger. Keep semantic mapping stable.
- **Status Style:** Chips use semantic tint background plus border, not only colored text, so status is easier to scan.

### Cards / Containers
- **Corner Style:** Standard panel radius is 10px, row radius is 8px, controls are 8px, pills remain 999px.
- **Background:** Panels use white surfaces over Soft Canvas.
- **Shadow Strategy:** Standard cards are flat. Shadows are reserved for overlays and print/report needs.
- **Internal Padding:** Panel padding is `0.9rem`; page and sidebar padding use `1rem`.

### Inputs / Fields
- **Style:** Inputs/selects/textareas use 8px radius, white fill, and a visible soft purple-gray border.
- **Focus:** Inputs use a 2px Command Blue focus outline and preserve keyboard navigation.
- **Error / Disabled:** Error text exists in danger rose. Disabled button state exists via opacity and wait cursor; fields need explicit disabled/error states if introduced.

### Navigation
- **Style:** Persistent left sidebar at 260px with vertical nav, current page highlighted by a calm blue tonal fill. At widths below 1120px, sidebar collapses into a top block above content.
- **Typography:** Links inherit product UI font and muted text; active links use high ink.
- **Refactor Target:** Preserve sidebar navigation for desktop. Add icon support only if icons are added consistently across all nav items.

### Tables / Rows
- **Style:** Table-like surfaces are stacked rows with flex or grid layout. Rows use `0.65rem 0.72rem` padding, 8px radius, solid row background, and faint border.
- **Refactor Target:** Portfolio, tasks, risks, and reports need clearer sorting/filter affordances and stronger column headers where repeated scanning matters.

### Report Surface
- **Style:** Reports are currently app cards with metric blocks, two-column sections, and a textarea for Teams output.
- **Refactor Target:** Make reports feel presentation-ready: cleaner print area, less sidebar dependence, stronger project heading, concise risk/blocker/next milestone layout, and copy-friendly actions.

## 6. Do's and Don'ts

### Do:
- **Do** preserve the product register: the interface serves daily project management tasks, not brand storytelling.
- **Do** keep status colors semantic: #4f7c15 for healthy/success, #a15d00 for attention, #b02b5d for danger/error.
- **Do** use predictable desktop layouts: sidebar, topbar, filters, table/list rows, inline editing, and clear report surfaces.
- **Do** make dense information scannable with stable columns, consistent labels, compact row rhythm, and visible focus states.
- **Do** add complete interactive states for buttons, nav, inputs, rows, checkboxes, loading, error, disabled, hover, active, and focus.
- **Do** keep body text and data in Inter/system UI with fixed rem sizing.
- **Do** treat the PRD phrase "cockpit unico de acompanhamento" as the governing product image.

### Don't:
- **Don't** use decorative glassmorphism as the default surface language.
- **Don't** use gradient text.
- **Don't** use side-stripe borders greater than 1px as status accents on cards, rows, alerts, or callouts.
- **Don't** repeat identical icon-card grids for core project information.
- **Don't** make every screen a stack of oversized rounded cards.
- **Don't** use purple/neon styling from the Vite/favicon assets as a UI direction for this product.
- **Don't** make operational screens feel like a SaaS landing page, hero dashboard, or pitch deck.
- **Don't** use full-saturation accents on inactive states.
- **Don't** introduce custom controls where native buttons, selects, checkboxes, and textareas are sufficient.
- **Don't** rely on color alone for critical health state; pair color with text labels like `verde`, `amarelo`, and `vermelho`.
