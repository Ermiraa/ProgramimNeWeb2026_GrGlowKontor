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

No third-party JavaScript library or copied code snippet is used by `js/script.js`. The fictional brand portfolio, service descriptions, and sample wholesale details are project content, not real partnerships or offers.

## Authors

Add both students' full names before submission; names were not supplied in the project workspace.

| Student | Full name |
|---|---|
| Student 1 | [Enter full name] |
| Student 2 | [Enter full name] |

## Work division and commits

Complete this table using each student's verified contributions and the corresponding commits from the final project repository. Do not include unverified work or commit references in the submitted copy.

| Contributor | Actual implemented components | Corresponding commit SHA or link |
|---|---|---|
| [Student 1 full name] | [Describe verified work] | [Add verified commit SHA/link] |
| [Student 2 full name] | [Describe verified work] | [Add verified commit SHA/link] |
| Shared work | [Describe work actually completed jointly, or remove this row] | [Add verified commit SHA/link(s)] |

## Repository

The GitHub repository URL and final submitted commit were not available in the workspace. Add verified details after the students confirm repository access and select the submitted commit.

- **Repository URL:** [Add verified GitHub URL, or state that it is not published]
- **Final submitted commit:** [Add verified commit URL or SHA]

## AI use declaration

OpenAI Codex, accessed through ChatGPT, assisted with project code and documentation. Assistance included HTML structure and content, CSS organization and responsive fixes, JavaScript functionality, SVG markup, and README editing. During follow-up audits, Codex-reviewed code was modified to consolidate styles, close mobile navigation after link selection, guard JavaScript features on pages where they are absent, and correct text encoding. Browser checks were run for JavaScript interactions and responsive layouts. This does not replace the students' own review of their submission.

Students must review the final files themselves, make any changes they choose, and replace the placeholders below with an accurate record of their own work. Student review or authorship is not claimed here.

- **Student review and modifications:** [Describe what each student personally reviewed, tested, or changed.]
- **AI tools used by students independently, if any:** [Add details, or write "None" if accurate.]
