# Powell’s Roofing — independent portfolio concept

[Website after Pages is enabled](https://barbosawebstudio.github.io/Powells-Roofing/)

AI-assisted independent demo; not the official company website. Actual services, prices, qualifications and photos are not verified.

## Features
Red/charcoal identity, split roof-detail hero, material profile comparisons, pitch-adjusted roof area calculator (single uniform slope), material-only waste allowance, integer-cent cost calculations, downloadable budget, local inspection draft with no booking or data transmission, responsive design, keyboard navigation and automated tests.

## Images
Third-party reference photography, not company projects:
- [Gray overlapping roof shingles](https://unsplash.com/photos/a-roof-with-shingles-qNSeWy_ZZ6w) — Ciella, Unsplash License.
- [Weathered terracotta roof tiles](https://unsplash.com/photos/close-up-of-weathered-terracotta-roof-tiles-S7bFgamAVS8) — engin akyurt, Unsplash License.
CDN image loading is not covered by offline tests.

## Development
Run `python3 -m http.server 8000` and open http://localhost:8000/.
Unit tests: `node --test model.test.mjs`.
Browser tests: install axe-core 4.10.3 and Playwright 1.51.0 with Chromium, then run `python browser_test.py`.
CI runs on pushes and pull requests. Manual accessibility, real-device and live image checks remain required.

## Deploy
Settings → Pages → Deploy from a branch → main → / (root).
[Back to Barbosa Web Studio](https://barbosawebstudio.github.io/Barbosa-Web-Studio/).
