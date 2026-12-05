---
name: CitaFácil
description: A calm, legible primary-care booking system drawn as a porcelain-enamel transit network.
colors:
  midnight-riser: "#0a1d33"
  enamel-ink: "#0c2340"
  ink-2: "#3a4d63"
  ink-3: "#58687a"
  aged-brass: "#a97f3f"
  brass-light: "#d9bd80"
  brass-deep: "#7d5c23"
  cool-porcelain: "#e9ecec"
  enamel: "#e9ecec"
  enamel-deep: "#dbe0e0"
  porcelain-white: "#f7f9f8"
  porcelain-2: "#eef1f0"
  on-riser: "#f2eee3"
  on-riser-dim: "#b7c4d4"
  on-riser-faint: "#7d8ea3"
  line-verde: "#1e8567"
  line-cobalto: "#2b56d6"
  line-escarlata: "#cf2736"
  line-ambar: "#b57800"
  line-purpura: "#7a3fa0"
  line-cian: "#0d7d92"
  danger: "#bf1f2f"
  signal-warn: "#a86a00"
  focus: "#ffc93c"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Barlow Condensed, Barlow, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Barlow Condensed, Barlow, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Condensed, Barlow, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.01em"
  body:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Barlow Condensed, Barlow, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
  code:
    fontFamily: "Roboto Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  xs: "3px"
  sm: "6px"
  md: "10px"
  lg: "16px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
components:
  button-primary:
    backgroundColor: "{colors.enamel-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 1.25rem"
  button-primary-hover:
    backgroundColor: "#0f2846"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.enamel-ink}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 1.25rem"
  input:
    backgroundColor: "{colors.porcelain-white}"
    textColor: "{colors.enamel-ink}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 0.85rem"
  chip:
    backgroundColor: "{colors.porcelain-white}"
    textColor: "{colors.enamel-ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.75rem"
  chip-selected:
    backgroundColor: "{colors.enamel-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
  plate:
    backgroundColor: "{colors.porcelain-white}"
    textColor: "{colors.enamel-ink}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-riser-dim}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 0.85rem"
---

# Design System: CitaFácil

## Overview

**Creative North Star: "Porcelain Enamel Wayfinding"**

CitaFácil treats a primary-care appointment as a journey along one clearly named line. The interface is a porcelain-enamel transit system: a cool, pale ground; a midnight-navy structure; raised station plates with brass hairline seams; and six saturated "line inks" that appear only where they mean state. The mood is civic, ordered, and quietly confident — a health centre where booking feels as legible as reading a metro map.

Density is calm and operational. Nothing competes for attention with the next step. Type splits by job: condensed signage for labels and display, humanist Barlow for reading, monospace only for codes and times. Depth comes from flat plates, crisp 2px ink borders, and neutral shadows — never from glow or glass. The ticket is the emotional payoff: a perforated, stamped object you hold, and when a cita is cancelled the ticket is struck rather than deleted.

This world deliberately rejects the generic soft-teal health card and the dashboard of interchangeable rounded rectangles. It also rejects warm cream/beige paper — the ground is cool porcelain, not editorial parchment.

**Key Characteristics:**
- Cool porcelain ground with midnight-navy ink structure.
- Wayfinding as the core metaphor: lines, stations, tickets, departures boards.
- Line inks reserved for state and selection, never decoration.
- Signage typography (condensed) separated from reading and code type.
- Flat enamel plates, 2px ink borders, brass 1px seams, neutral shadows.
- Purposeful, state-driven motion; full reduced-motion fallbacks.

## Colors

A restrained institutional palette: deep navy architecture on cool porcelain, warmed only by brass, with six saturated line inks held in reserve for state.

### Primary
- **Midnight Riser** (#0a1d33): the chrome and hero ground. Header, app shell, departures heads, and full-bleed landing hero.
- **Enamel Ink** (#0c2340): primary text, 2px plate borders, selected chips, primary buttons. The structural ink of the whole system.

### Secondary
- **Aged Brass** (#a97f3f): hairline seams, corner ticks, and accent rules. Signals craft and wayfinding signage without competing with the line inks.
- **Brass Light** (#d9bd80): brass on dark grounds — labels, active tab underlines, hero emphasis.
- **Brass Deep** (#7d5c23): the darker brass fill for admission (brass) buttons, keeping white label contrast.

### Tertiary
Six **Line Inks** are the state vocabulary, one per specialty line:
- **Line Verde** (#1e8567) — general medicine, success/done states.
- **Line Cobalto** (#2b56d6) — pediatrics, focus rings, informational.
- **Line Escarlata** (#cf2736) — gynecology.
- **Line Ámbar** (#b57800) — dentistry.
- **Line Púrpura** (#7a3fa0) — nutrition.
- **Line Cian** (#0d7d92) — psychology.

### Neutral
- **Cool Porcelain** / **Enamel** (#e9ecec): the page ground — cool gray-green, never warm cream.
- **Enamel Deep** (#dbe0e0): code pills and recessed fills.
- **Porcelain White** (#f7f9f8): plate and input surfaces.
- **Porcelain 2** (#eef1f0): row hover and subtle fills.
- **Ink 2** (#3a4d63) / **Ink 3** (#58687a): secondary and tertiary text.
- **On-Riser** (#f2eee3) / **On-Riser Dim** (#b7c4d4) / **On-Riser Faint** (#7d8ea3): text on midnight.
- **Danger** (#bf1f2f): cancellation, invalid fields, destructive confirmations.
- **Signal Warn** (#a86a00): warning text and the synthetic-data tag border on the dashboard.
- **Focus** (#ffc93c): the single accessibility focus ring.

### Named Rules
**The Line-Ink Rarity Rule.** Line inks are state and selection vocabulary only. Never use them as decorative fills, gradients, or large backgrounds. Their rarity is what makes them read as meaning.

**The Cool-Porcelain Rule.** The ground is always cool porcelain (#e9ecec) or porcelain white (#f7f9f8). Warm cream, beige, and parchment are banned.

**The No-Gray-On-Color Rule.** Text on midnight or on any line ink is pure white (#ffffff). Never place a pale gray (like Cool Porcelain) as text on a saturated fill.

## Typography

**Display Font:** Barlow Condensed (with Barlow, system-ui)
**Body Font:** Barlow (with system-ui, Segoe UI, Roboto)
**Label/Mono Font:** Roboto Mono (with ui-monospace, Menlo)

**Character:** A transit-signage pairing. Condensed Barlow gives titles and labels an authoritative, space-efficient signage voice; Barlow keeps body copy warm and highly legible; Roboto Mono pins codes, times, and cupos to a precise grid.

### Hierarchy
- **Display** (700, clamp(2.6rem, 6.4vw, 4.6rem), 0.96): hero headline only, max ~13ch per line.
- **Headline** (700, 2.25rem, 1.05): section and page titles.
- **Title** (600, 1.375rem, 1.15): plate titles, step titles, card headings.
- **Body** (400, 1rem, 1.6): reading copy, max 65–75ch; hero lead capped at 46ch.
- **Label** (600, 0.82rem, 0.1em, uppercase only for short labels): field labels, station names, status tags, line labels.
- **Code** (500, 0.85rem, 0.04em): appointment codes (`CF-…`), times, counters.

### Named Rules
**The Signage/Reading Split Rule.** Use condensed type for signage and display, Barlow for prose, mono for codes and times. Never set a paragraph in condensed type.

**The Short-Caps Rule.** Uppercase is reserved for labels of roughly 24 characters or fewer. Buttons, body copy, disclosure summaries, and any long passage stay sentence case.

## Layout

A single centered container (max 1180px) with a 66px sticky app header and fluid gutters of `clamp(1rem, 4vw, 2.5rem)`. Rhythm is a 4px base scale, with sections generally separated by 48–96px (`--sp-7` to `--sp-9`).

The landing hero is a two-column split (1.15fr / 0.85fr) pairing the headline with a departures widget; it collapses to one column at ≤900px. The booking wizard pairs a main step panel with a sticky "Tu ruta" summary aside, stacking on small screens. The dashboard uses a KPI row, a two-up chart grid, and a horizontally scrollable data table. Breakpoints: 980px (nav/layout), 900px (hero/booking), 820px, 640px, and 620px (compact controls).

## Elevation & Depth

Flat by default. Surfaces are crisp enamel plates separated by 2px ink borders and 1px brass seams, not by heavy shadow. Depth is conveyed tonally (porcelain on enamel) and structurally (headers sit as midnight risers). Shadows are neutral black and appear only as a soft response to elevation or hover — never as chromatic glow.

### Shadow Vocabulary
- **Resting plate** (`0 1px 2px rgba(0,0,0,0.05), 0 6px 16px -10px rgba(0,0,0,0.18)`): default plate and hover lift.
- **Raised** (`0 2px 6px rgba(0,0,0,0.07), 0 20px 44px -22px rgba(0,0,0,0.28)`): ticket hover, dialogs, floating panels.
- **Riser drop** (`0 24px 60px -30px rgba(0,0,0,0.55)`): the mobile navigation drawer.

### Named Rules
**The Neutral-Shadow Rule.** Every shadow is neutral black. No green, blue, or brass glow — chromatic glow is an anti-pattern from the generic health-app world.

## Shapes

Enamel plates are crisp rectangles with modest radii (6px controls, 10px plates, 16px large panels). Borders are structural: 2px ink on plates and primary controls, 1.5px soft ink on inputs and secondary surfaces. Recurring geometry is transit-native: circular station ticks and line badges, pill chips, 45°/90° network lines, brass corner ticks, and the perforated ticket with a dashed vertical seam. Pills are reserved for chips and status tags.

## Components

### Buttons
- **Shape:** 6px radius (`--r-sm`), 2px border in the same color as the fill.
- **Primary:** Midnight Riser fill, white text, 0.72rem × 1.25rem padding, condensed 600 label.
- **Hover / Focus:** lifts 1px with a neutral resting shadow; focus uses the #ffc93c ring. No uppercase.
- **Secondary / Ghost:** transparent fill, ink text, soft ink border; fills with a 6% ink tint on hover. Brass and danger variants exist for admission actions and cancellation.

### Chips
- **Style:** pill, porcelain fill, 1.5px soft ink border, condensed label with a 10px colored dot.
- **State:** selected chips invert to midnight with white text and a white dot; specialty options use a 3px color-mix ring in the line ink.

### Cards / Containers
- **Corner Style:** 10px (`--r-md`).
- **Background:** porcelain white on the cool porcelain ground.
- **Shadow Strategy:** flat at rest; resting shadow only (see Elevation).
- **Border:** 2px enamel ink, plus a 1px brass top seam (`::before`).
- **Internal Padding:** 1rem base; 1.5rem (`plate-pad`) or clamp(1.25rem, 3vw, 2.25rem) for feature plates.

### Inputs / Fields
- **Style:** porcelain fill, 1.5px soft ink border, 6px radius, 0.72rem × 0.85rem padding.
- **Focus:** cobalt border plus a soft 4px cobalt halo.
- **Error / Disabled:** danger border and halo when `aria-invalid="true"`; disabled content drops to reduced opacity.

### Navigation
- **Style:** midnight riser header with a 3px five-color line gradient seam along the bottom edge.
- **Links:** condensed uppercase with a brass underline on the current page; drawer on mobile with the riser-drop shadow.
- **Brand:** enamel mark plus "CitaFácil" and a brass tracked tagline.

### Appointment Ticket (signature)
A perforated card with an 8px line-color band, a dashed vertical tear seam, ticket header (line dot + name, mono code pill), a three-column field row, and a footer status. Cancelled tickets stay in place, desaturated, with a rotated danger "ANULADA" stamp rather than disappearing.

### Journey Line (signature)
A three-station progress line. Stations are circular ticks joined by a 3px track; done stations fill verde, the active station fills ink with a neutral ring, upcoming stations stay hollow. Labels use condensed uppercase.

## Do's and Don'ts

### Do:
- **Do** keep line inks reserved for state and selection; let them appear on ≤10% of any screen.
- **Do** use pure white (#ffffff) for text on midnight and on line inks.
- **Do** keep plates flat at rest, with a 2px ink border and a single brass hairline seam.
- **Do** use condensed type for signage labels and Barlow for reading; mono for codes and times.
- **Do** preserve the cancelled ticket in place with a stamp so the user sees what changed.
- **Do** ship a reduced-motion fallback for every hero and step animation.

### Don't:
- **Don't** use warm cream, beige, or parchment grounds — the ground is cool porcelain.
- **Don't** set buttons, body copy, or long labels in uppercase.
- **Don't** add chromatic glow, gradient shadows, or colored halos to components.
- **Don't** use a pulsing or green "live" dot for data that is not live.
- **Don't** place pale gray text on saturated fills.
- **Don't** use line inks as decorative stripes, borders, or large background fills.
