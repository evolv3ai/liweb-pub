# Larry's Interiors - Image Decision Table

Use this table to select source images for each website location. Mark your selection with an `X` in the Choice column.

## Quick Command Format

```
[ID]-[Option] [crop position]
```

**Examples:**
- `A1-B bottom` → Homepage carousel-1, use Thomas Hotel image, crop from bottom
- `A4-A center` → Homepage team-1 (General Contractor), use option A, center crop
- `B1-C attention` → About page image 1, use option C, smart attention crop

**Crop Positions:** `top` | `center` | `bottom` | `left` | `right` | `attention` | `entropy`

## Full Workflow

When processing a command:
1. **Read source** from `new-larrysinteriors-com/Assets/Project Gallery/` (NEVER modify originals)
2. **Resize/crop** to target dimensions with specified crop position
3. **Export** with SEO-friendly name (Output Name column) to `new-build/assets/img/`
4. **Update HTML** in the corresponding page file to reference new image

---

## PAGE INDEX

| Page | Letter | Images | HTML File |
|------|--------|--------|-----------|
| Homepage | **A** | A1-A21 | index.html |
| About | **B** | B1-B5 | about.html |
| Our Work | **C** | C1-C4 | project.html |
| Services | **D** | D1-D10 | service.html |
| Products | **E** | E1-E5 | products.html |
| Client Details | **F** | F1-F12 | clients/*.html |
| Our Clients Landing | **G** | G1-G7 | our-clients.html |
| Team & Careers | **H** | H1-H6 | team.html, careers.html |
| Subcontractors | **I** | I1-I2 | subcontractors.html |

---

## A: HOMEPAGE

### Hero Carousel (A1-A3)

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **A1** | carousel-1.jpg | 1920×800 | `homepage-hero-step-into-excellence.webp` | A | [Modules/hero_01.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/hero_01.jpg) (herringbone LVT lounge) | |
| | "Step Into Excellence" | | | B | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) (elegant lobby) | |
| | | | | C | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) (herringbone detail) | |
| **A2** | carousel-2.jpg | 1920×800 | `homepage-hero-47-years-excellence.webp` | A | [Modules/hero_02.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/hero_02.jpg) | |
| | "47 Years of Excellence" | | | B | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) (healthcare lobby) | |
| | | | | C | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (multi-level atrium) | |
| **A3** | carousel-3.jpg | 1920×800 | `homepage-hero-budget-to-beautiful.webp` | A | [Modules/hero_03.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/hero_03.jpg) | |
| | "From Budget to Beautiful" | | | B | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) (striped LVT lobby) | |
| | | | | C | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) (hotel lobby) | |

### Who We Serve Cards (A4-A10)

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **A4** | team-1.jpg | 300×300 | `homepage-who-we-serve-general-contractor.webp` | A | [zKayla Hall/925A9400.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9400.jpg) (commercial w/ brick) | |
| | "General Contractor" | | | B | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) (office corridor) | |
| | | | | C | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) | |
| **A5** | team-2.jpg | 300×300 | `homepage-who-we-serve-facility-manager.webp` | A | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) (office corridor carpet) | |
| | "Facility Manager" | | | B | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (atrium) | |
| | | | | C | [zKayla Hall/925A9225.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9225.jpg) (hallway) | |
| **A6** | team-3.jpg | 300×300 | `homepage-who-we-serve-healthcare.webp` | A | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) (healthcare lobby) | |
| | "Healthcare" | | | B | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) (striped flooring) | |
| | | | | C | [Everest Rehab/20221205_132200.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132200.jpg) | |
| **A7** | team-4.jpg | 300×300 | `homepage-who-we-serve-education.webp` | A | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| | "Education" | | | B | [Panola College/Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) | |
| | | | | C | [Panola College/Panola College RR Ceramic 2.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic%202.jpg) | |
| **A8** | testimonial-1.jpg | 300×300 | `homepage-who-we-serve-real-estate-broker.webp` | A | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) (elegant herringbone) | |
| | "Real Estate Broker" | | | B | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| | | | | C | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) (designer lounge) | |
| **A9** | testimonial-2.jpg | 300×300 | `homepage-who-we-serve-architect.webp` | A | [zKayla Hall/925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) (designer tile bathroom) | |
| | "Architect" | | | B | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) (designer lounge) | |
| | | | | C | [Modules/tile-stone.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/tile-stone.jpg) (custom tile) | |
| **A10** | testimonial-3.jpg | 300×300 | `homepage-who-we-serve-building-owner.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (multi-level atrium) | |
| | "Building Owner" | | | B | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) (atrium overview) | |
| | | | | C | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |

### Flooring Options / Product Cards (A11-A14)

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **A11** | service-1.jpg | 600×250 | `homepage-products-carpet-resilient.webp` | A | [Modules/carpet-resilient.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/carpet-resilient.jpg) (carpet + tile combo) | |
| | "Carpet & Resilient" | | | B | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) (carpet area rug + LVT) | |
| | | | | C | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (carpet lounge) | |
| **A12** | service-2.jpg | 600×250 | `homepage-products-tile-stone.webp` | A | [Panola College/Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) (large format tile) | |
| | "Tiles & Stone" | | | B | [Modules/tile-stone.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/tile-stone.jpg) (custom mosaic) | |
| | | | | C | [Panola College/Panola College RR Ceramic 2.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic%202.jpg) | |
| **A13** | service-3.jpg | 600×250 | `homepage-products-sports-flooring.webp` | A | [Modules/sport-flooring.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/sport-flooring.jpg) (rubber rehab floor) | |
| | "Sports Flooring" | | | B | ⚠️ LIMITED OPTIONS - need gym/sports images | |
| **A14** | service-4.jpg | 600×250 | `homepage-products-coatings-finishes.webp` | A | ⚠️ GAP - No epoxy/coatings images available | |
| | "Coatings & Finishes" | | | B | Could crop from [Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) (wood-look) | |

### What We Believe Section (A15)

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **A15** | about-1.jpg | 800×500 | `homepage-what-we-believe.webp` | A | [zKayla Hall/925A9161.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9161.jpg) (John Soules corporate entrance) | |
| | "What We Believe" | | | B | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) (atrium overview) | |
| | | | | C | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| | | | | D | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) | |

### Project Gallery Strip (A16-A21)

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **A16** | project-1.jpg | 400×200 | `homepage-gallery-1.webp` | A | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) | |
| | Gallery strip 1 | | | B | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) | |
| **A17** | project-2.jpg | 400×200 | `homepage-gallery-2.webp` | A | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| | Gallery strip 2 | | | B | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) | |
| **A18** | project-3.jpg | 400×200 | `homepage-gallery-3.webp` | A | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| | Gallery strip 3 | | | B | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) | |
| **A19** | project-4.jpg | 400×200 | `homepage-gallery-4.webp` | A | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) | |
| | Gallery strip 4 | | | B | [zKayla Hall/925A9400.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9400.jpg) | |
| **A20** | about-2.jpg | 400×200 | `homepage-gallery-5.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (atrium) | |
| | Gallery strip 5 | | | B | [zKayla Hall/925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) | |
| **A21** | about-3.jpg | 400×200 | `homepage-gallery-6.webp` | A | [Panola College/Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) | |
| | Gallery strip 6 | | | B | [zKayla Hall/925A9225.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9225.jpg) | |

---

## B: ABOUT PAGE

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **B1** | about-1.jpg | 500×600 | `about-experience-larry-advantage-1.webp` | A | [zKayla Hall/925A9161.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9161.jpg) (corporate entrance) | |
| | "Experience the Larry Advantage" | | | B | [zKayla Hall/925A9225.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9225.jpg) (corridor) | |
| | (overlapping pair img 1) | | | C | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) (lounge) | |
| **B2** | about-2.jpg | 500×600 | `about-experience-larry-advantage-2.webp` | A | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| | (overlapping pair img 2) | | | B | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) (herringbone detail) | |
| | | | | C | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) | |
| **B3** | project-1.jpg | 800×500 | `about-locally-owned.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (Texas atrium) | |
| | "Locally Owned" section | | | B | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) | |
| | | | | C | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) | |
| **B4** | about-3.jpg | 500×600 | `about-why-choose-larrys-1.webp` | A | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) (office carpet) | |
| | "Why Choose Larry's" (img 1) | | | B | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| **B5** | about-4.jpg | 500×600 | `about-why-choose-larrys-2.webp` | A | [zKayla Hall/925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) (tile bathroom detail) | |
| | "Why Choose Larry's" (img 2) | | | B | [Panola College/Panola College RR Ceramic 2.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic%202.jpg) | |

---

## C: OUR WORK PAGE - Portfolio Tabs

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **C1** | project-1.jpg | 600×350 | `our-work-healthcare.webp` | A | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) | |
| | "Healthcare Excellence" | | | B | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) | |
| | | | | C | [Everest Rehab/20221205_132200.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132200.jpg) | |
| **C2** | project-2.jpg | 600×350 | `our-work-education.webp` | A | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| | "Education" | | | B | [Panola College/Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) | |
| **C3** | project-3.jpg | 600×350 | `our-work-corporate.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (corporate atrium) | |
| | "Corporate/Professional" | | | B | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) (office corridor) | |
| | | | | C | [zKayla Hall/925A9161.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9161.jpg) (John Soules) | |
| **C4** | project-4.jpg | 600×350 | `our-work-hospitality.webp` | A | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| | "Retail/Hospitality" | | | B | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) (hotel lobby) | |
| | | | | C | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) | |

---

## D: SERVICES PAGE - Service Cards

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **D1** | service-1.jpg | 400×400 | `services-budgeting-specification.webp` | A | [zKayla Hall/925A9161.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9161.jpg) | |
| | "Budgeting & Specification" | | | B | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) | |
| **D2** | service-2.jpg | 400×400 | `services-project-management.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) | |
| | "Project Management" | | | B | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) | |
| **D3** | service-3.jpg | 400×400 | `services-floor-survey.webp` | A | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) | |
| | "Floor Survey" | | | B | [zKayla Hall/925A9225.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9225.jpg) | |
| **D4** | service-4.jpg | 400×400 | `services-concrete-surface-prep.webp` | A | ⚠️ GAP - No concrete prep images | |
| | "Concrete Surface Prep" | | | | | |
| **D5** | service-5.jpg | 400×400 | `services-moisture-testing.webp` | A | ⚠️ GAP - No moisture testing images | |
| | "Moisture Testing" | | | | | |
| **D6** | service-6.jpg | 400×400 | `services-supercap-leveling.webp` | A | ⚠️ GAP - No SUPERCAP images | |
| | "SUPERCAP Leveling" | | | | | |
| **D7** | project-1.jpg | 400×400 | `services-unique-installation.webp` | A | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| | "Unique Installation" | | | B | [zKayla Hall/925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) | |
| **D8** | project-2.jpg | 400×400 | `services-polished-concrete.webp` | A | ⚠️ GAP - No polished concrete images | |
| | "Polished Concrete" | | | | | |
| **D9** | project-3.jpg | 400×400 | `services-specialty-coatings.webp` | A | ⚠️ GAP - No specialty coatings images | |
| | "Specialty Coatings" | | | | | |
| **D10** | project-4.jpg | 400×400 | `services-flooring-maintenance.webp` | A | [Modules/carpet-resilient.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/carpet-resilient.jpg) | |
| | "Flooring Maintenance" | | | B | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) | |

---

## E: PRODUCTS PAGE

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **E1** | about-1.jpg | 600×400 | `products-carpet-resilient.webp` | A | [Modules/carpet-resilient.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/carpet-resilient.jpg) | |
| | "Carpet & Resilient" | | | B | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) | |
| **E2** | about-2.jpg | 600×400 | `products-tile-stone.webp` | A | [Panola College/Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) | |
| | "Tile & Stone" | | | B | [Modules/tile-stone.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/tile-stone.jpg) | |
| **E3** | project-3.jpg | 600×400 | `products-sports-flooring.webp` | A | [Modules/sport-flooring.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/sport-flooring.jpg) | |
| | "Sports Flooring" | | | B | ⚠️ LIMITED - need more sports images | |
| **E4** | project-2.jpg | 600×400 | `products-epoxy-polished-concrete.webp` | A | ⚠️ GAP - No epoxy/polished concrete | |
| | "Epoxy & Polished Concrete" | | | | | |
| **E5** | project-4.jpg | 800×500 | `products-eco-conscious.webp` | A | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) | |
| | "Eco-Conscious" section | | | B | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |

---

## F: CLIENT DETAIL PAGES

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **F1** | General Contractor | 500×600 | `clients-general-contractor.webp` | A | [zKayla Hall/925A9400.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9400.jpg) (commercial build) | |
| | | | | B | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) | |
| **F2** | Facility Manager | 500×600 | `clients-facility-manager.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) (atrium) | |
| | | | | B | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) | |
| **F3** | Healthcare | 500×600 | `clients-healthcare.webp` | ✓ | `health-img-500x600.png` (ALREADY PLACED) | |
| **F4** | Education (main) | 500×600 | `clients-education-main.webp` | A | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| | | | | B | [Panola College/Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) | |
| **F5** | Education (higher ed) | 500×600 | `clients-education-higher-ed.webp` | A | [Panola College/Panola College RR Ceramic 2.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic%202.jpg) | |
| | | | | B | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| **F6** | Real Estate Broker (1) | 500×600 | `clients-real-estate-broker-1.webp` | A | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) (designer lounge) | |
| | | | | B | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| **F7** | Real Estate Broker (2) | 500×600 | `clients-real-estate-broker-2.webp` | A | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) (herringbone) | |
| | | | | B | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) | |
| **F8** | Architect (1) | 500×600 | `clients-architect-1.webp` | A | [zKayla Hall/925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) (tile bathroom) | |
| | | | | B | [Modules/tile-stone.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/tile-stone.jpg) | |
| **F9** | Architect (2) | 500×600 | `clients-architect-2.webp` | A | [zKayla Hall/925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) | |
| | | | | B | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| **F10** | Building Owner (1) | 500×600 | `clients-building-owner-1.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) | |
| | | | | B | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) | |
| **F11** | Building Owner (2) | 500×600 | `clients-building-owner-2.webp` | A | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| | | | | B | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) | |

---

## G: OUR CLIENTS PAGE - Client Type Cards

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **G1** | General Contractor | 400×400 | `our-clients-general-contractor.webp` | A | [zKayla Hall/925A9400.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9400.jpg) | |
| **G2** | Facility Manager | 400×400 | `our-clients-facility-manager.webp` | A | [zKayla Hall/925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) | |
| **G3** | Healthcare | 400×400 | `our-clients-healthcare.webp` | A | [Everest Rehab/20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) | |
| **G4** | Education | 400×400 | `our-clients-education.webp` | A | [Panola College/Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) | |
| **G5** | Real Estate Broker | 400×400 | `our-clients-real-estate-broker.webp` | A | [zKayla Hall/925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) | |
| **G6** | Architect | 400×400 | `our-clients-architect.webp` | A | [zKayla Hall/925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) | |
| **G7** | Building Owner | 400×400 | `our-clients-building-owner.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) | |

---

## H: TEAM & CAREERS PAGES

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **H1** | team-1.jpg | 300×400 | `team-member-1.webp` | ⚠️ | GAP - No team headshots available | |
| **H2** | team-2.jpg | 300×400 | `team-member-2.webp` | ⚠️ | GAP - No team headshots available | |
| **H3** | team-3.jpg | 300×400 | `team-member-3.webp` | ⚠️ | GAP - No team headshots available | |
| **H4** | team-4.jpg | 300×400 | `team-member-4.webp` | ⚠️ | GAP - No team headshots available | |
| **H5** | Careers about-1.jpg | 500×600 | `careers-people-driven-company.webp` | A | [zKayla Hall/925A9161.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9161.jpg) | |
| | "People-Driven Company" | | | B | [zKayla Hall/925A9400.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9400.jpg) | |
| **H6** | Careers project-1.jpg | 500×600 | `careers-building-the-future.webp` | A | [zKayla Hall/925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) | |
| | "Building the Future" | | | B | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) | |

---

## I: SUBCONTRACTORS PAGE

| ID | Location | Size | Output Name | Opt | Source Image | Choice |
|----|----------|------|-------------|-----|--------------|--------|
| **I1** | about-2.jpg | 500×600 | `subcontractors-experience-portfolio.webp` | A | [zKayla Hall/925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) | |
| | "Experience & Portfolio" | | | B | [Thomas Hotel/thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) | |
| **I2** | project-1.jpg | 500×600 | `subcontractors-benefits.webp` | A | [Everest Rehab/20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) | |
| | "Benefits of Working With Us" | | | B | [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg) | |

---

## IDENTIFIED GAPS (Images Needed)

| Category | Notes |
|----------|-------|
| **Epoxy/Coatings** | No epoxy flooring, garage coatings, or industrial finishes |
| **Polished Concrete** | No polished/stained concrete examples |
| **Concrete Prep** | No grinding, leveling, or prep process shots |
| **Moisture Testing** | No testing equipment or process images |
| **SUPERCAP** | No self-leveling compound installation |
| **Team Headshots** | No personnel/staff photos |
| **Sports Flooring** | Limited to rehab rubber - need gym/court images |
| **Installation Process** | Few "action" shots of installers working |

---

## QUICK REFERENCE: Dimension Summary

| Dimension | Use Case |
|-----------|----------|
| **1920×800** | Hero carousel (wide banner) |
| **800×500** | Large section images |
| **600×400** | Product cards |
| **600×350** | Portfolio tab images |
| **600×250** | Homepage product cards (wide) |
| **500×600** | Portrait content images (most common) |
| **400×400** | Service/client type cards (square) |
| **400×200** | Gallery strip thumbnails |
| **300×400** | Team member photos (portrait) |
| **300×300** | "Who We Serve" cards (square) |

---

## SOURCE IMAGE INVENTORY

### [Everest Rehab](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab) (Healthcare)
- [20221205_131704.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_131704.jpg) - Lobby seating area, carpet + LVT
- [20221205_132141.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132141.jpg) - Lobby with striped LVT flooring
- [20221205_132200.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Everest%20Rehab/20221205_132200.jpg) - Additional lobby angle
- (24 total images available)

### [Panola College](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College) (Education)
- [Panola College LVT Music Hall.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20LVT%20Music%20Hall.jpg) - Music hall, wood-look LVT
- [Panola College RR Ceramic.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic.jpg) - Large format tile restroom
- [Panola College RR Ceramic 2.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic%202.jpg) - Restroom angle 2
- [Panola College RR Ceramic 3.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Panola%20College/Panola%20College%20RR%20Ceramic%203.jpg) - Restroom angle 3

### [Thomas Hotel](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel) (Hospitality)
- [thomas hotel lobby lvt.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Thomas%20Hotel/thomas%20hotel%20lobby%20lvt.jpg) - Elegant herringbone lobby

### [Marriott/Fairfield Inn](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites) (Hospitality)
- [Marriott102.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott102.jpg), [Marriott182.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott182.jpg), [Marriott262.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Loves%20Fairfield%20Inn%20%26%20Suites/Marriott262.jpg) - Hotel lobby

### [Modules](new-larrysinteriors-com/Assets/Project%20Gallery/Modules) (Pre-selected)
- [hero_01.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/hero_01.jpg) through [hero_11.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/hero_11.jpg) - Various hero images
- [carpet-resilient.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/carpet-resilient.jpg) - Carpet + resilient combo
- [tile-stone.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/tile-stone.jpg) - Custom mosaic tile
- [sport-flooring.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/Modules/sport-flooring.jpg) - Rubber rehab flooring

### [zKayla Hall Photos](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos) (Professional shoots)
- [925A9161.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9161.jpg) - John Soules Foods entrance (corporate)
- [925A9192.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9192.jpg) - Designer tile bathroom
- [925A9225.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9225.jpg) - Corridor with LVT
- [925A9253.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9253.jpg) - Office corridor carpet
- [925A9280.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9280.jpg) - Multi-level atrium overview
- [925A9309.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9309.jpg) - Atrium floor level, carpet lounge
- [925A9340.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9340.jpg) - Herringbone LVT detail
- [925A9370.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9370.jpg) - Designer lounge seating
- [925A9400.jpg](new-larrysinteriors-com/Assets/Project%20Gallery/zKayla%20Hall%20Photos/925A9400.jpg) - Commercial space with brick, mixed flooring
- (150+ total images available)
