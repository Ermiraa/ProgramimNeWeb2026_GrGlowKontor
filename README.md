# Glow Kontor - Korean Skincare Wholesale

## Project overview

Glow Kontor is a fictional premium Korean skincare wholesale concept for the European retail market. The website introduces the concept, presents a sample collection and fictional brand portfolio, explains proposed retailer services, and demonstrates a trade registration enquiry form. It is an academic project; it does not represent a live distributor or real brand agreements.

The intended audience is independent beauty retailers, online stores, beauty professionals, and other businesses exploring a Korean skincare assortment. Product availability and wholesale prices are illustrative.

## Technologies

- HTML5
- CSS3, including Flexbox, CSS Grid, responsive media queries, and CSS custom properties
- Vanilla JavaScript
- Local SVG illustrations

The project has no backend, database, framework, API, or build step. The registration form does not send or store data.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Introduces Glow Kontor and highlights selected products. |
| Collection | `collection.html` | Shows six sample products with title search and favorites. |
| Brands | `brands.html` | Presents four fictional skincare brand concepts and their focus. |
| Services | `services.html` | Describes the wholesale service concept and partnership process. |
| Trade Registration | `trade-registration.html` | Demonstrates an accessible, client-side trade enquiry form. |

## Project structure

```text
glow-kontor/
  index.html
  collection.html
  brands.html
  services.html
  trade-registration.html
  css/
    style.css
    homepage.css
    pages.css
    responsive.css
  js/
    script.js
  images/
    serum-bottle.svg
    skincare-still-life.svg
  README.md
  TESTS.md
```

## Run locally

1. Download or clone the project folder.
2. Open `index.html` in a current desktop or mobile browser.
3. Use the shared navigation to visit the other pages.

No installation or compilation is required. The two font families load from Google Fonts when an internet connection is available; CSS fallback fonts are provided for offline use.

## JavaScript functionality

All pages load the external `js/script.js` file with `defer`. Feature initializers check for their page elements before adding event listeners.

1. **Collection search/filter:** Filters the six collection cards in real time by product title, without regard to letter case. It updates the result count, shows a no-results message, and the **Show all** button clears the query and restores the cards.
2. **Trade registration form:** Trims user input and validates required values, email format, company name length (at least three characters), and message length (at least ten characters). Invalid values receive field-specific errors. A valid submission is prevented from reloading the page and displays an on-page summary. Nothing is sent or saved.
3. **Favorites list:** Adds or removes products from an in-memory `Set`, updates each product button and the counter, and displays the current list or its empty state. Favorites are not persisted after leaving or reloading the page.

The same script also handles opening and closing the mobile navigation, including closing it when a navigation link is selected.

## Images, fonts, and external references

| Resource | Source and use |
|---|---|
| `images/serum-bottle.svg`, `images/skincare-still-life.svg` | Local SVG illustrations in the project, used for product and editorial imagery. They were created with AI-assisted SVG markup; no external image URL is loaded. Students should confirm attribution requirements with their course. |
| Inter | Loaded from [Google Fonts](https://fonts.google.com/specimen/Inter); licensed under the [SIL Open Font License 1.1](https://github.com/rsms/inter/blob/master/LICENSE.txt). |
| Playfair Display | Loaded from [Google Fonts](https://fonts.google.com/specimen/Playfair+Display); licensed under the [SIL Open Font License 1.1](https://github.com/clauseggers/Playfair-Display/blob/master/OFL.txt). |
| Glow Kontor visual reference | [glowkontor.eu](https://www.glowkontor.eu/) informed the requested visual direction. The academic project does not claim affiliation. |

The project contains no separate image license file. Confirm AI attribution and licensing requirements with the course before submitting the SVGs.

### Product photography review

The product names below are displayed on `collection.html`; the first three are also featured on `index.html`. The image paths are local illustrations, not photographs of the listed products. Official product pages were checked to confirm product and variant identity. No permission or license to download and reuse their product photography was established, so no third-party photos were downloaded and the existing local files were left in place.

| Product | Brand | Current image (collection; homepage if shown) | Official product reference | Replacement decision |
|---|---|---|---|---|
| Glow Deep Serum : Rice + Alpha-Arbutin, 30 ml | Beauty of Joseon | `images/serum-bottle.svg`; `index.html` also uses this path | [Official product page](https://beautyofjoseon.com/products/glow-deep-serum-rice-alpha-arbutin) | Replacement needed: current file is an illustration. Exact product confirmed, but photo reuse permission is unverified, so retained. |
| Madagascar Centella Ampoule, 100 ml | SKIN1004 | `images/skincare-still-life.svg`; same path on `index.html` | [Official product page](https://www.skin1004.com/products/skin1004-madagascar-centella-ampoule) | Replacement needed: current file is an illustration. Exact product confirmed, but photo reuse permission is unverified, so retained. |
| 1025 Dokdo Cream, 80 ml | Round Lab | `images/skincare-still-life.svg`; `index.html` uses `images/serum-bottle.svg` | [Official product page](https://roundlab.com/products/1025-dokdo-cream) | Replacement needed: current files are illustrations. Exact product confirmed; terms require express written photo reuse permission, so retained. |
| Advanced Snail 96 Essence, 100 ml | COSRX | `images/serum-bottle.svg` | [Official product page](https://www.cosrx.com/products/advanced-snail-96-mucin-power-essence-new-original) | Replacement needed: current file is an illustration. Exact product confirmed; terms require prior content reuse consent, so retained. |
| Heartleaf 77 Soothing Toner, 250 ml | Anua | `images/skincare-still-life.svg` | [Official product page](https://anua.com/products/heartleaf-77-soothing-toner) | Replacement needed: current file is an illustration. Exact product confirmed; terms reserve photo rights, so retained. |
| Dive-In Low Molecular Hyaluronic Serum, 50 ml | Torriden | `images/serum-bottle.svg` | [Official product page](https://torriden.us/products/dive-in-serum) | Replacement needed: current file is an illustration. Exact product and size confirmed, but photo reuse permission is unverified, so retained. |

No third-party product photographs were added, so there are no downloaded-photo credits or image licenses to claim. For references to the reviewed restrictions, see the [Round Lab terms](https://roundlab.com/policies/terms-of-service), [COSRX terms](https://www.cosrx.com/policies/terms-of-service), and [Anua terms](https://anua.com/policies/terms-of-service).

The remaining SVGs on the home hero, fictional brand concepts, and services page are editorial illustrations for the academic concept, rather than photos claiming to depict one of the six named products; they remain unchanged.

No third-party JavaScript library or copied code snippet is used by `js/script.js`. The fictional brand portfolio, service descriptions, and sample wholesale details are project content, not real partnerships or offers.

## Authors

| Student | Full name |
|---|---|
| Student 1 | Ermira Rexhepi |
| Student 2 | Suela Musliu |

## Work division

| Contributor | Responsibilities |
|---|---|
| Ermira Rexhepi | HTML page structure and content across the site, including the home, collection, brands, services, and trade registration pages. |
| Suela Musliu | CSS styling and responsive layouts, JavaScript interactions, and project documentation in this README. |
| Shared work | Project planning, integrating the pages and features, and reviewing the finished site together. |

## Repository

- **Repository URL:** [Ermiraa/glowkontor](https://github.com/Ermiraa/glowkontor)
- **Latest commit:** `3acff082b42dff509291d0a329eb3b7d4a10f7a1` (Initial commit)

## AI use declaration

OpenAI Codex, accessed through ChatGPT, assisted with project code and documentation. Assistance included HTML structure and content, CSS organization and responsive fixes, JavaScript functionality, SVG markup, and README editing. During follow-up audits, Codex-reviewed code was modified to consolidate styles, close mobile navigation after link selection, guard JavaScript features on pages where they are absent, and correct text encoding. Browser checks were run for JavaScript interactions and responsive layouts. This does not replace the students' own review of their submission.
