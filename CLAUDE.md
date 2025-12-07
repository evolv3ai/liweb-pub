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
