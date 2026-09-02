---
name: Typographic Index Portfolio
description: A warm-paper typographic index of Gian Franco Peralta Bravo's work and contact path.
colors:
  warm-paper: "#f7f6f1"
  ink: "#111111"
  technical-blue: "#2358ff"
  blue-wash: "#e7ecff"
  editorial-line: "#c9c8c1"
  muted-ink: "#65645f"
  white: "#ffffff"
  plate-placeholder: "#deddd7"
  inverse-muted: "#b8b8b2"
  inverse-label: "#d1d1cc"
  inverse-line: "#4b4b48"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(3.5rem, 6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.2rem, 4vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
rounded:
  square: "0"
spacing:
  control-height: "2.75rem"
  nav-width: "10rem"
  section-block: "clamp(5rem, 10vw, 9rem)"
  section-inline: "clamp(2rem, 6vw, 6rem)"
  plate-min-height: "24rem"
components:
  button-primary:
    backgroundColor: "{colors.technical-blue}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 1rem"
    height: "{spacing.control-height}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 1rem"
    height: "{spacing.control-height}"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0.85rem 0"
---

# Design System: Typographic Index Portfolio

## Overview

**Creative North Star: "The Typographic Index"**

The portfolio behaves like a printed professional index translated directly to the browser. Warm paper, black ink, technical blue, oversized naming, strict rules, and real project imagery establish credibility without a portrait in the first viewport. Interface chrome recedes while identity, evidence, and the evaluation path stay unmistakable. This is an editorial portfolio, not the former war-room or dashboard visual language.

The sequence is fixed: one unified "Clientes satisfechos" section, technologies, then contact. Work appears in the implemented order Avax, Izaeda, Monarca, RPJ Group, and Door & Door. Screenshots are catalog plates rather than decorative thumbnails; generous gaps and hairline rules separate each client. Blue is the only active signal and the only animated editorial gesture.

**Key Characteristics:**

- Portrait-free first viewport led by Gian Franco Peralta Bravo's oversized name and promise.
- Fixed vertical desktop index with four links that becomes a compact fixed bottom navigation.
- Alternating image-and-copy catalog plates for one unified Projects sequence.
- Flat square geometry, hairline rules, warm paper, white, black ink, and one technical blue.
- A dark gridded technology inventory interrupting the light editorial sequence.
- Spanish copy and truthful project evidence throughout.

## Colors

### Primary

- **Technical Blue:** The sole signal for identity, links, CTA fills, metadata emphasis, focus, selection, carets, scrollbar thumbs, and the hero rule.

### Neutral

- **Warm Paper:** Page ground, navigation, hero, and contact.
- **White:** Unified Projects band and inverse control text.
- **Ink:** Primary text, structural rules, secondary controls, and technology-section ground.
- **Muted Ink / Editorial Line:** Supporting copy and quiet internal separators.
- **Plate Placeholder:** Neutral image ground visible while real images load.
- **Inverse Neutrals:** Restrained copy, labels, and rules inside the ink band.
- **Blue Wash:** Inline `mark` emphasis behind proof language.

**The One Signal Rule.** Technical blue is the only chromatic accent; do not add status colors, gradients, or decorative hues.

**The Ink and Paper Rule.** Change tonal bands only with content mode: warm paper for the primary index and contact, white for Projects, and ink for technologies.

## Typography

Poppins is the single family. Hierarchy comes from scale, weight, leading, casing, and placement rather than font pairing.

- **Display:** Extra-bold, tightly set naming only; the surname line is blue.
- **Headline:** Oversized section names with compressed leading.
- **Title:** Large project names below section-heading scale.
- **Body:** Compact supporting copy with generous leading and a maximum measure around 58 characters.
- **Label:** Small bold uppercase language for navigation, metadata, fields, stack tags, and footer cues.

**The Naming Scale Rule.** Gian's name must remain the largest typographic event; section and project titles descend clearly from it.

**The Editorial Registers Rule.** Use oversized naming, compact prose, and uppercase index labels. Avoid ornamental or intermediate marketing styles.

**The Poppins Rule.** Keep every register in Poppins; create contrast with size, weight, leading, case, and color rather than introducing another family.

## Layout

Desktop reserves a fixed 10rem left rail. The shell offsets by the same amount, and full-width bands divide with one-pixel ink rules. Sections use a 1240px maximum inner width, fluid padding, and two-column headings.

The hero fills at least one small viewport height and pairs a name block capped at 10ch and `clamp(3.5rem, 6vw, 6rem)` with a 23rem profile column divided by a vertical rule. The "Clientes satisfechos" section contains five 24rem minimum-height plates in this order: Avax, Izaeda, Monarca, RPJ Group, and Door & Door; image and copy positions alternate with a fluid 3rem-to-6rem gap between entries. Media receives roughly two thirds of each wide row, while each project image is centered and capped at 700px wide. Technology tiles form five equal columns. Contact pairs a brief with a wider rule-based form.

At 900px and below, the rail becomes a fixed 4rem bottom index; hero, headings, plates, and contact stack, alternating rows reset so every image precedes copy, and project media uses a stable 16:9 aspect ratio. At 600px and below, section gutters become 1rem, hero type uses `clamp(3.2rem, 15vw, 4.8rem)`, body side padding disappears, technologies use three columns, and the hero footer stacks. Minimum viewport: 320px.

**The Evidence Path Rule.** Preserve Projects (Avax -> Izaeda -> Monarca -> RPJ Group -> Door & Door) -> technologies -> contact.

**The Alternating Plate Rule.** Alternate media and copy wide; reset to image-first reading when stacked.

**The Persistent Index Rule.** Navigation stays fixed: vertical on desktop and compact along the bottom below 900px.

## Elevation & Depth

The system is flat. Depth comes from paper, white, and ink bands, image/copy rhythm, and hairlines. There are no shadows, translucent panels, floating cards, ambient effects, image-container backgrounds, or image hover transforms. Real images use `object-fit: cover` and remain visually stable.

**The Rule Before Shadow Rule.** Use color fields, whitespace, and hairlines for hierarchy; never add elevation.

## Shapes

All controls, fields, grids, plates, and navigation surfaces use square corners and one-pixel rules. Social controls are square 2.75rem targets; command buttons share that minimum height.

**The Square Geometry Rule.** Border radius is zero everywhere. Do not introduce pills, soft cards, or rounded fields.

## Components

### Persistent Index

The desktop index is a fixed paper rail with a blue `GF.` brand, four vertically centered uppercase anchors (`Perfil`, `Proyectos`, `Tecnologias`, `Contacto`), and an ink right rule. Below 900px it becomes a 4rem bottom bar while retaining all four links. An IntersectionObserver tracks the section crossing the central reading band; its link turns blue, gains a blue rule, and receives `aria-current="location"`. Clicks update immediately while smooth scrolling completes. Hover changes links from muted ink to blue; keyboard focus uses a three-pixel blue outline with three-pixel offset.

### Hero Editorial Rule

The blue rule beneath the name grows from the left after 180ms and completes in 900ms with the editorial easing. Under `prefers-reduced-motion: reduce`, animation and transition durations collapse to 0.01ms, iteration is limited to one, and smooth scrolling becomes immediate.

### Commands and Social Links

Primary buttons are blue/white and invert to transparent blue on hover. Secondary buttons are transparent ink and invert to ink/white. Social links are fixed square icon controls with ink inversion. Disabled controls use 55% opacity and a wait cursor.

### Catalog Plates

Each evidence article pairs real imagery with centered copy. A split uppercase signal label names type and highlights status in blue. Stack tags are compact square labels. Images scale subtly on row hover without moving layout.

### Technology Inventory

The ink band contains a five-column ruled logo inventory, reduced to three columns on narrow screens. Each stable tile centers a real technology logo over an uppercase inverse label.

### Contact Form

Fields are transparent with an ink bottom rule; focus uses the global blue outline and the caret is blue. Turnstile uses its light theme when configured. Without `PUBLIC_TURNSTILE_SITE_KEY`, a bordered `role=status` message says verification configuration is missing and submit is disabled. During submission the button disables, a blue spinner appears with screen-reader status, and Sonner reports missing verification, success, server failure, or network failure. Turnstile resets after each completed request path.

### Browser Details

Selection is white on blue. The thin scrollbar is technical blue on warm paper with a paper inset border. These details are part of the identity.

## Do's and Don'ts

### Do:

- **Do** keep the first viewport portrait-free and let Gian's full name lead.
- **Do** use real project images as inspectable catalog plates in the documented five-project order.
- **Do** preserve the fixed index, evidence sequence, responsive image-first stacking, and stable plate dimensions.
- **Do** use blue consistently for action, focus, selection, caret, scrollbar, and the single editorial animation.
- **Do** preserve reduced motion, semantic status, loading, success, error, and Turnstile-unavailable states.
- **Do** retain Spanish product language and only documented project claims.

### Don't:

- **Don't** restore portrait imagery, dashboard styling, a generic hero, or marketing-card composition.
- **Don't** add rounded corners, shadows, gradients, glass effects, pills, or floating section cards.
- **Don't** substitute generic or atmospheric imagery for real project evidence.
- **Don't** add accent colors or animate beyond the rule, spinner, and restrained image inspection.
- **Don't** remove the bottom mobile index or preserve alternation after plates stack.
- **Don't** enable submission when Turnstile is unavailable or hide verification and network failures.
