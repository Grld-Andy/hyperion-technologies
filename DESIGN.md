# Hyperion Technologies design system

## Idea
Hands-on network training, set inside the shapes of the Hyperion logo. Light, flat and confident. The hero shows people learning and real network equipment (stock for now, in `src/constants/heroPhotos.ts`; replace with real class photos); staff portraits belong on the team and about pages. No gradients, glows or glass.

## Colour
Navy `--navy`, deep navy `--navy-deep`, blue `--blue-bright`, gold `--gold`, pale gold `--gold-light`, pale blue `--pale`. Defined in `src/index.css`; light and dark surfaces live in `src/constants/theme.ts`.
- Gold is the primary action and the selected state. Text on gold is always deep navy.
- Course colours: gold for CompTIA; pale blue, blue, then navy for Cisco Associate, Professional, Expert.

## Type
Gabarito for headings and course names, Figtree for everything else. Classes: `.display`, `.h1` to `.h4`, `.lead`, `.note`.

## Shapes
`src/components/brand/Shape.tsx`: arch, quarter, half, hex and circuit trace, all taken from the logo. Portraits sit in the arch. Tiles butt together with no gaps and run to the page edge.

## Components
- `WhatsAppAction` is the primary action and always carries a prefilled message.
- `TrackFinder` answers "which one do I start with?"; its data is in `src/constants/trackFinder.ts`.
- `CourseGrid`, `TeamGrid`, `ServiceRows`, `FaqList`, `PageBanner` (six tiles, one arrangement per page).

## Motion
Tiles wipe in once on load, circuit lines draw, and a shape turns a quarter when pointed at. Anything that opens also closes at the same speed, using `--glide`. Accordions and the mobile menu share `.fold`. All of it stops under `prefers-reduced-motion`.

## Content rules
No labels above headings. Never show placeholder quotes or figures as proof.
