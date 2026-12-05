# Department of Agriculture prototype and screenshot gallery

Two separate static websites are included. The original HCI paper is preserved.

Website addresses:

- Portal: https://da-portal-prototype-eran.jeward-3539.chatgpt.site
- Screenshot gallery: https://da-design-gallery-eran.jeward-3539.chatgpt.site

Hosted access is private to the owner by default.

- **Main portal:** `da-prototype/dist/index.html`
- **Before-and-after gallery:** `da-gallery/dist/index.html`

Run `node preview.mjs` from this folder, then open:

- Main portal: http://127.0.0.1:4173
- Gallery: http://127.0.0.1:4174

Both sites also work by opening their `index.html` files directly. All assets and fonts are bundled. External official DA document and agency links require internet access.

The portal includes seven service detail pages, 42 office links, 66 publications, 26 downloadable forms and references, seven transparency collections, 15 issuance categories and five news articles. Eight sourced event-photo records support the asset inventory. The total inventory is 176 records. Historical archives remain available through explicit official collection links. See `da-prototype/research/coverage.txt` for scope and exclusions.

The gallery presents eight selected before-and-after comparisons. Originals appear on the left and redesigns on the right, with specific labels, short explanations and PNG download links. The complete 30-screen desktop/mobile archive is retained in da-prototype/screenshots.

Source content, collection dates and asset provenance are in `da-prototype/data` and `da-prototype/research`. Study findings and their fixes are mapped in `research/findings-to-fixes.csv`. Captures and verification reports are retained in the project folders.

With the preview running, execute `npm.cmd test` for the functional checks and `npm.cmd run audit` for automated WCAG 2.1 A/AA tagged checks on Windows. Test dependencies are installed under `da-prototype`; reinstall with `npm.cmd --prefix da-prototype ci` if needed. The scripts use installed Google Chrome in headless mode.

This is an academic prototype. Contact interactions only preview input in the browser; they do not send or save messages. Actual applications, inquiries, legal documents and current requirements use the linked official DA sources.
