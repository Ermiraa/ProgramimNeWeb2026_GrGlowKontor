# Glow Kontor - Final QA Test Cases

**Test date:** 9 December 2026  
**Tested version:** Current workspace files; no Git repository or submitted commit was available.  
**Environment:** Headless Chrome 159 with Chrome DevTools Protocol. The five local HTML pages were opened in the browser. Interaction tests used browser DOM input, click, and submit events; the keyboard focus test sent a Tab key event. The registration form was never sent to a server. These results describe this workspace run and should be rerun against the commit submitted to the university.

## T1 - Pages, navigation, calls to action, and footer links

- **Description:** Check the required page set and local destinations used by the shared navigation, calls to action, and footer.
- **Steps:**
  1. Open each of `index.html`, `collection.html`, `brands.html`, `services.html`, and `trade-registration.html` in Chrome.
  2. Check each page's five header navigation destinations and active-page marker.
  3. Check the local links in page calls to action and footer; confirm their target files and any fragments exist.
- **Expected result:** Exactly five intended pages remain. All five open, share the same navigation destinations and footer, show the correct current page, and contain no broken local links or links to deleted pages.
- **Actual result:** Chrome opened all five pages. Each had five navigation links and one matching `aria-current="page"` item. The static target audit found all local links and fragments, including CTA and footer links, resolve; no deleted-page references were found. Navigation link clicks were not used for this destination audit.
- **Status:** **PASS**

## T2 - Search for an existing product

- **Description:** Verify a real-time, case-insensitive partial title search.
- **Steps:**
  1. Open `collection.html` and confirm at least six product cards are present.
  2. Enter `gLoW` in the product search field.
  3. Check the visible product and result count.
- **Expected result:** Only Glow Deep Serum matches, and the count reports one product.
- **Actual result:** Chrome found six cards. Entering `gLoW` displayed only Glow Deep Serum.
- **Status:** **PASS**

## T3 - No search results and Show All

- **Description:** Verify the empty search state and restoration of the full collection.
- **Steps:**
  1. Enter `not-a-real-product` in the collection search.
  2. Check the no-results message and result count.
  3. Select **Show all**.
- **Expected result:** No product cards remain visible and a clear no-results message appears. **Show all** clears the search and restores all six cards.
- **Actual result:** Chrome displayed the no-results message with zero results; **Show all** cleared the query and restored all six cards.
- **Status:** **PASS**

## T4 - Favorites across the collection

- **Description:** Verify adding/removing favorites across the catalogue, the counter, and the empty state.
- **Steps:**
  1. Add each of the six collection products to favorites.
  2. Remove one product from the favorites list.
  3. Remove the remaining products.
- **Expected result:** The list and counter reach six, decrease when an item is removed, then return to zero. The empty-state message is visible after the last removal.
- **Actual result:** Chrome showed six distinct favorites and a count of 6, then a count of 5 after one removal. Removing the rest returned the count to 0 and showed the empty-state message.
- **Status:** **PASS**

## T5 - Empty form and invalid email

- **Description:** Verify required-field validation and email validation.
- **Steps:**
  1. On `trade-registration.html`, submit the form with all fields empty.
  2. Enter otherwise valid data with `invalid-email` as the email and submit again.
- **Expected result:** Both submit events are prevented. The empty submission shows errors for all required fields; the second submission shows a clear email error.
- **Actual result:** Chrome confirmed `defaultPrevented` for the empty and invalid-email submissions. All four required-field errors appeared for the empty attempt; the email error appeared for the invalid address.
- **Status:** **PASS**

## T6 - Additional company and message validation

- **Description:** Verify JavaScript length checks beyond the browser's basic required/email checks.
- **Steps:**
  1. Submit with a two-character company name and otherwise valid values.
  2. Submit with a valid company name and a nine-character message.
- **Expected result:** Both submissions are prevented and show the corresponding company-name or message-length error.
- **Actual result:** Chrome confirmed both submissions were prevented and displayed the relevant errors.
- **Status:** **PASS**

## T7 - Valid demonstration form submission

- **Description:** Verify trimming, `preventDefault()`, and the local confirmation summary.
- **Steps:**
  1. Enter a valid company name, email, business type, and message, adding surrounding spaces to the text values.
  2. Submit the form.
  3. Inspect the confirmation summary.
- **Expected result:** The page does not reload or submit to a server. The summary contains trimmed values and makes clear that information was not sent or saved.
- **Actual result:** Chrome confirmed the submit event was prevented. The summary showed trimmed company, email, and message values and stated that nothing was sent or saved.
- **Status:** **PASS**

## T8 - Responsive layout at four widths

- **Description:** Check every page at 360px, 768px, 1000px, and 1440px.
- **Steps:**
  1. Emulate each listed viewport width for every page in Chrome.
  2. Check page/body overflow, text clipping in headings, paragraphs, buttons, labels and inputs, image bounds/loading, and hero copy/visual overlap.
- **Expected result:** No horizontal overflow, clipped checked text, broken image sizing, or hero overlap at any tested width.
- **Actual result:** All 20 page/width combinations passed. The checks found no horizontal overflow, no clipped checked text, no image sizing/loading failures, and no hero copy/visual overlap.
- **Status:** **PASS**

## T9 - Keyboard focus, form labels, and image alternatives

- **Description:** Check keyboard focus visibility and basic form/image accessibility.
- **Steps:**
  1. Open the collection page, press Tab, and inspect the focused control and its computed focus outline.
  2. Check that each registration control has a matching label.
  3. Check that page images have non-empty alt text and load in Chrome.
- **Expected result:** Keyboard focus is visible; form controls have associated labels; images have meaningful non-empty alt text and load.
- **Actual result:** The Tab key focused the visible "Skip to content" link with a solid 3px outline. Every form control matched a label `for` to a unique control ID. All page images had non-empty alt text and loaded in Chrome.
- **Status:** **PASS**

## T10 - Files, assets, and JavaScript errors

- **Description:** Check the project file set, references, and browser runtime errors.
- **Steps:**
  1. Count the root HTML pages and inspect the CSS, JavaScript, and image directories.
  2. Check local asset references, empty files, unused stylesheets, and deleted-page references.
  3. Open pages and run the search, favorites, form, and mobile-menu interactions while observing page errors, unhandled rejections, and `console.error` calls.
- **Expected result:** Exactly five intended HTML pages remain; referenced files exist; there are no empty or unreferenced code files and no JavaScript runtime errors.
- **Actual result:** Five intended HTML pages remain. All local page and asset references resolve; all CSS files are referenced; `js/script.js` is the only JavaScript file; no empty files were found in `css/`, `js/`, or `images/`. The browser error hooks captured no page errors, unhandled rejections, or `console.error` calls during the checked flows.
- **Status:** **PASS**
