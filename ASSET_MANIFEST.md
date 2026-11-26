# Asset & Content Verification Manifest — MAKE THE FUTURE

This document tracks every visual asset currently integrated into the site, distinguishing local illustrative studio assets from authentic LayerStory, hardware, and commercial assets required prior to public cohort launch.

## 1. Local Assets Currently Included (`public/images/`)

| File | Current Usage | Source Type | Expected Production Dimensions | Replacement Priority |
| :--- | :--- | :--- | :--- | :--- |
| `hero-printer.jpg` | Hero primary visual (LCP) | Studio-generated illustrative render | `1600 × 900` (16:9 / 10:9 WebP/AVIF) | Replace with authentic LayerStory studio printer footage or photo if available |
| `opportunity-digital-physical.jpg` | Opportunity CAD-to-object showcase | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with real LayerStory CAD + physical prototype comparison photo |
| `manufacturing-ivory.jpg` | Warm ivory personal manufacturing section | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with authentic LayerStory product lineup photo on light studio surface |
| `product-lamps.jpg` | Product gallery (01) + Proof + D2C sticky visual | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with verified LayerStory lamps & lampshades photography |
| `product-desk.jpg` | Product gallery (02) | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with verified LayerStory desk accessories photography |
| `product-clocks.jpg` | Product gallery (03) + Proof + B2B visual | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with verified LayerStory clocks & calendars photography |
| `product-planters.jpg` | Product gallery (04) | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with authentic home décor & planter prints |
| `product-personalized.jpg` | Product gallery (05) + Personalization model | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with real custom/personalized LayerStory orders |
| `product-prototypes.svg` | Product gallery (06) + Print service model | Procedural CAD/part SVG illustration | `1200 × 900` (4:3 WebP/JPG) | Replace with macro photograph of real functional prototypes + calipers |
| `product-creator-tools.jpg` | Product gallery (07) + Production scale model | Studio-generated illustrative render | `1200 × 900` (4:3) | Replace with real creator & studio tool prints |
| `filament-pla.svg` | Materials selector (`PLA`) | Procedural filament spool vector | `1200 × 900` (4:3 WebP/JPG) | Replace with macro studio photograph of matte PLA spool |
| `filament-pla-plus.svg` | Materials selector (`PLA+`) | Procedural filament spool vector | `1200 × 900` (4:3 WebP/JPG) | Replace with macro studio photograph of PLA+ spool |
| `filament-petg.svg` | Materials selector (`PETG`) | Procedural filament spool vector | `1200 × 900` (4:3 WebP/JPG) | Replace with macro studio photograph of PETG spool + printed functional part |

## 2. Missing Authentic Assets (Intentionally Omitted / Blueprinted)

Do not publish mismatched stock photography for these slots. Supply verified originals and configure paths in `config/workshop.ts`:

1. **Founder Portrait & Studio Photography (`workshopConfig.founder.portraitImageSrc`)**
   - Expected file: `public/images/founder-portrait.webp` (`1000 × 1250`, 4:5 portrait)
   - Also recommended: LayerStory print farm, team, and packaging/dispatch shots for the Business Proof section.
   - Current fallback: Intentional typographic `LS` Atelier Dossier composition (`Founder.tsx`).
2. **Official Printer Product Photographs (`workshopConfig.machines[*].verifiedImageSrc`)**
   - **Bambu Lab A1**: `public/images/machine-bambu-a1.webp` (`1200 × 900`, 4:3) + verified specs/build volume.
   - **Bambu Lab A1 mini**: `public/images/machine-bambu-a1-mini.webp` (`1200 × 900`, 4:3) + verified specs/build volume.
   - **Additional Machine Model**: Confirm exact official model name (do **not** use unverified `Bambu Lab A1S` label), supply `public/images/machine-comparison.webp` (`1200 × 900`), and verify specifications.
   - Current fallback: Bespoke orthographic CAD schematic component (`MachineBlueprint.tsx`).

## 3. Unconfirmed Business & Workshop Data (`config/workshop.ts`)

Confirm and populate before enabling checkout:
- `enrollment.schedule`: Exact cohort date, start time, time zone, total duration, session count.
- `enrollment.delivery`: Online platform name, access instructions, replay window.
- `enrollment.pricing`: Final workshop price and currency/tax note.
- `enrollment.confirmedInclusions`, `supportAvailability`, `genuineBonuses`, `refundOrCancellationTerms`.
- `enrollment.checkoutUrl`: Live checkout destination.
- `revenueProof.approvedForPublication`: Confirm audited/verified `₹1.5 Crore+` one-year sales record approval.
- `curriculum`: Confirm exact split between live workshop topics and extended course modules.
- `legal`: Registered business entity, support email (`legal.contactEmail`), verified social URLs (`legal.socialLinks`), Privacy Policy, and Terms & Conditions copy.
