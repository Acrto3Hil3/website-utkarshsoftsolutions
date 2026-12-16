# Conventions

## Where things live

- **Copy** goes in `src/config/content.ts`. Components read from it. Do not type
  marketing text directly into a component.
- **Contact details, links, nav** go in `src/config/company.ts`.
- **Project URLs** go in `src/config/projects.ts`, keyed by the `key` field in
  `content.ts`.
- **Theme** lives in `tailwind.config.js` and the `:root` block of
  `src/styles/globals.css`. Those two must agree.

## Styling

- Component classes (`.btn`, `.card`, `.link`, `.tag`, `.eyebrow`, the band
  surfaces) are defined once in `src/styles/globals.css`, inside
  `@layer components`. The layer matters: Tailwind emits utilities after it, so
  `hidden sm:inline-flex` on a `.btn` still works. Declared outside the layer
  they win the cascade and silently break call sites.
- There are no per-section stylesheets. An earlier version redefined
  `.glass-card` in nine of them with slightly different values, which fought
  through import order and added nothing.
- One easing curve and one duration for every transition: `--ease-ui` and
  `--dur`. Do not introduce new ones per component.

## Surfaces

The site has one surface, defined in `src/styles/globals.css`:

| Token | Use |
| --- | --- |
| `--paper` | page background |
| `--paper-card` | cards, inputs, buttons with a border |
| `--paper-sunken` | client strip and footer, a tonal step only |
| `--paper-line` | hairlines between sections and rows |

There are no dark sections. If a section needs to feel distinct, change its
layout, its rhythm, or its rule placement, not its background.

Sections use the `.section` class for the top hairline and vertical padding,
and `.shell` for the max width and gutters. Each section differs in layout:
Services is an uneven numbered grid, Projects a three-column ruled list,
Engagements three cards, Industries a two-column list, Process a numbered grid,
Stack a definition list, FAQ an accordion. Adding another
centred-header-plus-card-grid section is the thing to avoid.

## Page order

Taken from how the highest-ranked firms on the software development directories
structure a homepage:

1. Hero, what we do and for whom
2. Client strip, who it was for
3. About
4. Services, numbered, each with sub-capabilities
5. Work, case studies with the problem and what was built
6. Engagements, how to start and what it costs
7. Process
8. Sectors
9. Stack
10. FAQ, the objections answered before the first call
11. Founder
12. Contact

The sections that did not exist before this research are Engagements, Stack and
FAQ. Those are the questions a buyer has that the old site left unanswered.

## Content rules

Claims on the site have to be true and checkable. No invented testimonials,
ratings, client counts, or uptime percentages. Where we have not done something,
say so: the Sectors list marks only the sectors we have actually shipped in, and
confidential projects are shown without a link rather than linking nowhere.

See the Design rules section of `README.md` for the full list of what not to add.

## Accessibility

- Every interactive element keeps a visible `:focus-visible` outline.
- Icons are decorative and marked `aria-hidden`; the label is always text.
- Body copy holds at least 4.5:1 contrast on both surfaces.
- `prefers-reduced-motion` disables transitions and smooth scrolling.
