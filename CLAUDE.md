# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the Larry's Interiors website project, a commercial flooring contractor website being built using the "Arcodo" HTML5 template. The project involves customizing a purchased architecture/interior design template for a flooring business.

## Directory Structure

- **new-build/**: Active development directory containing the customized HTML template
- **HTML - template orig/**: Original unmodified Arcodo template for reference
- **DOCUMENTATION/**: Template documentation from the vendor
- **new-larrysinteriors-com/**: Planning assets including sitemap and homepage mockup

## Technology Stack

- **HTML5** static website (no build system)
- **Bootstrap 5** for responsive grid and components
- **jQuery 3** for DOM manipulation
- **Key libraries**: Owl Carousel (sliders), WOW.js (scroll animations), CounterUp (animated counters), Animate.css

## File Locations

- **Main styles**: `new-build/assets/css/master.css` - Custom template styles, edit here for visual changes
- **Custom JavaScript**: `new-build/assets/js/master.js` - Template JS (carousel config, scroll handlers)
- **Form validation**: `new-build/assets/js/validator.js`
- **SCSS source**: `new-build/assets/scss/` - Available if preprocessing is needed
- **Images**: `new-build/assets/img/`

## CSS Variables (master.css)

```css
--primary: #FDC830;    /* Yellow accent color */
--light: #F8F8F8;      /* Light text/backgrounds */
--dark: #111212;       /* Dark background */
--light-dark: #161616; /* Slightly lighter dark */
```

## HTML Pages

All pages in `new-build/`:
- index.html (homepage)
- about.html, service.html, contact.html
- project.html, feature.html, team.html
- appointment.html, testimonial.html
- 404.html

## Target Site Structure (from sitemap)

The final Larry's Interiors site should have:
- Services (Budgeting, Project Management, Floor Survey, Concrete Prep, etc.)
- Products (Carpet, Tile, Sports Flooring, Epoxy)
- Client types (Contractor, Facility Manager, Healthcare, Education, etc.)
- Our Work, About, News pages

## Development Notes

- No build tools required - edit HTML/CSS/JS directly
- Test locally by opening HTML files in browser
- Fonts: Albert Sans (headings), DM Sans (body) via Google Fonts
- Dark theme by default (light text on dark backgrounds)

## Image Replacement Workflow

The site uses stock template images that need to be replaced with client-supplied photos. This workflow is managed via `IMAGE-DECISION-TABLE.md`.

### Quick Reference

**Command format:** `[ID]-[Option] [crop position]`

**Examples:**
- `A1-B bottom` → Homepage carousel-1, option B, crop from bottom
- `A4-A center` → Homepage team-1 (General Contractor), option A, center crop
- `B3-A attention` → About page "Locally Owned", option A, smart attention crop

**Crop positions:** `top` | `center` | `bottom` | `left` | `right` | `attention` | `entropy`

### Full Workflow Steps

When processing a command like `A4-B bottom`:

1. **Read source** from `new-larrysinteriors-com/Assets/Project Gallery/` (NEVER modify originals)
2. **Resize/crop** to target dimensions with specified crop position
3. **Export** with SEO-friendly name to `new-build/assets/img/`
4. **Update HTML** in the corresponding page file to reference new image

**Example:**
| Step | Value |
|------|-------|
| Command | `A4-B bottom` |
| Source | `zKayla Hall Photos/925A9253.jpg` |
| Target size | 300×300 |
| Output | `new-build/assets/img/homepage-who-we-serve-general-contractor.webp` |
| Update | `index.html` → change `team-1.jpg` to `homepage-who-we-serve-general-contractor.webp` |

### SEO-Friendly Naming Convention

```
[page]-[section]-[descriptor].webp
```

Examples:
- `homepage-hero-step-into-excellence.webp`
- `homepage-who-we-serve-general-contractor.webp`
- `about-experience-larry-advantage.webp`
- `services-budgeting-specification.webp`

### Page Index

| Letter | Page | Images |
|--------|------|--------|
| **A** | Homepage | A1-A21 |
| **B** | About | B1-B5 |
| **C** | Our Work | C1-C4 |
| **D** | Services | D1-D10 |
| **E** | Products | E1-E5 |
| **F** | Client Details | F1-F12 |
| **G** | Our Clients Landing | G1-G7 |
| **H** | Team & Careers | H1-H6 |
| **I** | Subcontractors | I1-I2 |

### Resize Constraints

1. **Never stretch** - aspect ratio always maintained (use `cover` fit)
2. **Max 15% enlargement** - warn if source image too small
3. **Match target dimensions** - output matches stock image size exactly

### Key Files

- `IMAGE-DECISION-TABLE.md` - Complete mapping of target images to source options with IDs
- `IMAGE-REQUIREMENTS.md` - Detailed image requirements by page
- `scripts/analyze-images.mjs` - Analyze source image dimensions
- `scripts/resize-demo.mjs` - Generate visual crop position demos
- `scripts/resize-test.mjs` - Test specific source/target combinations

### Source Image Locations

| Directory | Content | Resolution |
|-----------|---------|------------|
| `new-larrysinteriors-com/Assets/Project Gallery/zKayla Hall Photos/` | Professional shoots | 3500-5400px |
| `new-larrysinteriors-com/Assets/Project Gallery/Everest Rehab/` | Healthcare | 4000×3000 |
| `new-larrysinteriors-com/Assets/Project Gallery/Panola College/` | Education | 1100×825 |
| `new-larrysinteriors-com/Assets/Project Gallery/Thomas Hotel/` | Hospitality | 1200×900 |
| `new-larrysinteriors-com/Assets/Project Gallery/Modules/` | Pre-selected | Various |

### Target Dimensions

| Size | Use Case |
|------|----------|
| 1920×800 | Hero carousel |
| 800×500 | Large section images |
| 600×400 | Product cards |
| 600×350 | Portfolio tabs |
| 600×250 | Homepage product cards |
| 500×600 | Portrait content (most common) |
| 400×400 | Service/client cards (square) |
| 400×200 | Gallery strip |
| 300×400 | Team photos |
| 300×300 | "Who We Serve" cards |
