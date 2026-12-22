# Glow Kontor - Korean Skincare Wholesale

## Project overview

Glow Kontor is an academic premium Korean skincare wholesale concept for the European retail market. The website introduces the concept, presents a sample collection and curated portfolio of real brands, explains proposed retailer services, and demonstrates a trade registration enquiry form. It does not represent a live distributor or real brand agreements.

The intended audience is independent beauty retailers, online stores, beauty professionals, and other businesses exploring a Korean skincare assortment. Product availability and wholesale prices are illustrative.

## Technologies

- HTML5
- CSS3, including Flexbox, CSS Grid, responsive media queries, and CSS custom properties
- Vanilla JavaScript
- Local product photographs and editorial SVG illustrations

The project has no backend, database, framework, API, or build step. The registration form does not send or store data.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Introduces Glow Kontor and highlights selected products. |
| Collection | `collection.html` | Shows six sample products with title search and favorites. |
| Brands | `brands.html` | Presents six established Korean skincare brands with accessible, interactive brand details. |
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
    images/glow-deep-serum.png
    images/madagascar-centella-ampoule.png
    images/1025-dokdo-cream.jpg
    images/advanced-snail-96-essence.png
    images/heartleaf-77-soothing-toner.jpg
    images/dive-in-serum-main.jpg
    images/homepage-skincare-edit.png
    images/glow-deep-serum-advertisement.png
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
| `images/serum-bottle.svg`, `images/skincare-still-life.svg` | Local AI-assisted SVG editorial illustrations used on other project pages. |
| `images/homepage-skincare-edit.png` | User-provided homepage hero image. The hero heading and photo index remain overlaid by the existing HTML. |
| `images/glow-deep-serum-advertisement.png` | User-provided services page hero image. The heading and photo index remain overlaid by the existing HTML. |
| Inter | Loaded from [Google Fonts](https://fonts.google.com/specimen/Inter); licensed under the [SIL Open Font License 1.1](https://github.com/rsms/inter/blob/master/LICENSE.txt). |
| Playfair Display | Loaded from [Google Fonts](https://fonts.google.com/specimen/Playfair+Display); licensed under the [SIL Open Font License 1.1](https://github.com/clauseggers/Playfair-Display/blob/master/OFL.txt). |
| Glow Kontor visual reference | [glowkontor.eu](https://www.glowkontor.eu/) informed the requested visual direction. The academic project does not claim affiliation. |

The project contains no separate image license file. Confirm AI attribution and licensing requirements with the course before submitting the SVGs.

### Brands page

`brands.html` presents ROUND LAB, ANUA, COSRX, BEAUTY OF JOSEON, SKIN1004, and TORRIDEN. Selecting a card opens an accessible native dialog with a short brand profile, cited official brand information, and three product links. The dialog supports the close button, backdrop click, Escape, and focus return. Product images are local files already used elsewhere in this project; each is shown only with its matching brand and product.

| Brand | Official brand information / product source | Local image used |
|---|---|---|
| ROUND LAB | [Our Story](https://roundlab.com/pages/our-story), [1025 Dokdo Cleanser](https://roundlab.com/products/1025-dokdo-cleanser), [Birch Moisturizing Sunscreen](https://roundlab.com/products/birch-moisturizing-uv-sunscreen) | `images/1025-dokdo-cream.jpg` |
| ANUA | [Our Ingredients](https://anua.com/pages/our-ingredients), [Heartleaf 77 Toner](https://anua.com/products/heartleaf-77-soothing-toner), [Heartleaf Cleansing Oil](https://anua.com/products/heartleaf-pore-control-cleansing-oil-200ml) | `images/heartleaf-77-soothing-toner.jpg` |
| COSRX | [Advanced Snail collection](https://www.cosrx.com/collections/snail-mucin), [Advanced Snail 96 Essence](https://www.cosrx.com/products/advanced-snail-96-mucin-power-essence-new-original) | `images/advanced-snail-96-essence.png` |
| BEAUTY OF JOSEON | [About the brand](https://beautyofjoseon.com/pages/about-beauty-of-joseon), [Relief Sun](https://beautyofjoseon.com/products/relief-sun-rice-probiotics), [Glow Deep Serum](https://beautyofjoseon.com/products/glow-deep-serum-rice-alpha-arbutin) | `images/glow-deep-serum.png` |
| SKIN1004 | [Madagascar Centella Ampoule](https://www.skin1004.com/products/skin1004-madagascar-centella-ampoule), [Hyalu-Cica Sun Serum](https://www.skin1004.com/products/skin1004-madagascar-centella-hyalu-cica-water-fit-sun-serum) | `images/madagascar-centella-ampoule.png` |
| TORRIDEN | [Official site](https://torriden.com/), [DIVE-IN Serum](https://torriden.com/products/dive-in-serum) | `images/dive-in-serum-main.jpg` |

The official product imagery remains subject to each rights holder’s terms. No separate image reuse permission was verified. Brand inclusion on this academic project does not claim an authorized distribution relationship.

### Product photography review

The product names below are displayed on `collection.html`; the first three are also featured on `index.html`. Local product photos are linked from the official brand product pages and match the product names and sizes shown. The brands' image reuse terms were not cleared; no reuse permission is claimed.

| Product | Brand | Local image | Original image URL / product page | Creator and license status |
|---|---|---|---|---|
| Glow Deep Serum : Rice + Alpha-Arbutin, 30 ml | Beauty of Joseon | `images/glow-deep-serum.png` (collection, home, and brand card) | [Image](https://beautyofjoseon.com/cdn/shop/files/Untitled_design_-_2025-04-28T173106.372_61d6cf83-e4d7-4fbf-8c55-8c62304642ff.png?v=1777588874&width=2200) · [Product page](https://beautyofjoseon.com/products/glow-deep-serum-rice-alpha-arbutin) | Brand: Beauty of Joseon; photographer not identified. No reuse license or permission verified. |
| Madagascar Centella Ampoule, 100 ml | SKIN1004 | `images/madagascar-centella-ampoule.png` (collection and home) | [Image](https://www.skin1004.com/cdn/shop/files/skin1004-ampoule-serum-centella-ampoule-1246455500.png?v=1782787571&width=1445) · [Product page](https://www.skin1004.com/products/skin1004-madagascar-centella-ampoule) | Brand: SKIN1004; photographer not identified. No reuse license or permission verified. |
| 1025 Dokdo Cream, 80 ml | Round Lab | `images/1025-dokdo-cream.jpg` (collection and home) | [Image](https://roundlab.com/cdn/shop/files/1025-dokdo-cream-round-lab-1_66b8271b-613f-4510-82e8-b15abb0f1e37.jpg?v=1772849283&width=1946) · [Product page](https://roundlab.com/products/1025-dokdo-cream) | Brand: Round Lab; photographer not identified. Terms reserve image rights and require express written reuse permission; not verified. |
| Advanced Snail 96 Essence, 100 ml | COSRX | `images/advanced-snail-96-essence.png` (collection) | [Image](https://www.cosrx.com/cdn/shop/files/Snail_96_Promo-Image-1_1024x1024.png?v=1763519441) · [Product page](https://www.cosrx.com/products/advanced-snail-96-mucin-power-essence-new-original) | Brand: COSRX; photographer not identified. Terms require prior consent for reuse; not verified. |
| Heartleaf 77 Soothing Toner, 250 ml | Anua | `images/heartleaf-77-soothing-toner.jpg` (collection) | [Image](https://anua.com/cdn/shop/files/anua-us-toner-heartleaf-77-soothing-toner-1239193744.jpg?v=1779181932&width=2000) · [Product page](https://anua.com/products/heartleaf-77-soothing-toner) | Brand: Anua; photographer not identified. Terms reserve image rights; reuse permission not verified. |
| Dive-In Low Molecular Hyaluronic Serum, 50 ml | Torriden | `images/dive-in-serum-main.jpg` (collection) | [Image](https://torriden.us/cdn/shop/files/01_1.jpg?v=1797090495) · [Product page](https://torriden.us/products/dive-in-serum) | Brand: Torriden; photographer not identified. No reuse license or permission verified. |

For references to the reviewed restrictions, see the [Beauty of Joseon terms](https://beautyofjoseon.com/pages/terms-and-conditions), [Round Lab terms](https://roundlab.com/policies/terms-of-service), [COSRX terms](https://www.cosrx.com/policies/terms-of-service), and [Anua terms](https://anua.com/policies/terms-of-service).

The remaining SVGs on the home hero and services page are editorial illustrations for the academic concept; they remain unchanged.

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
