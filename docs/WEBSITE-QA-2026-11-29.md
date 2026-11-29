# Website acceptance — 2026-11-29

Existing production home page was inspected in connected Chrome. Ten paid listings and both free tools were present. Real UI clicks verified the CSV sample: 3 columns, 4 logical data records, 1 uneven-width record, blank counts [0,0,1]. Margin calculator: cost 0 / price 100 returns profit 100, margin 100%, markup undefined; price 0 returns a validation error. Default amounts restored. This verifies these examples, not all browsers, devices or file inputs.

Seven existing guides and sample records are now built as static HTML pages under `/guides/`, retaining synthetic examples, explicit limitations and optional commercial links. Home-page and tool-page guide links remain on this website. A downloadable synthetic CSV is under `/examples/preflight.csv`. Canonical URLs and sitemap expanded to 10 entries. No tracking script, form, secret, backend, payment flow or subscription added.

Checks before commit: 11 HTML pages parsed; no broken internal href/src paths; exactly one title per HTML page; 7 guide pages; valid XML sitemap with 10 URLs. Existing 14 Python CSV-preflight tests pass. Fixed a broken relative example-download link found by the internal-link check before committing.

Build: `node tools/build-guides.mjs` from repository root. Requires Node.js and the `marked` package, available in the Work runtime; other development hosts can install `marked` locally. No build command or Node dependency is required by Cloudflare: the resulting HTML files are committed in `site/`.

These pages provide useful free content and product discovery links. Publishing them does not prove indexing, search traffic, customer demand, conversion or revenue. Verify the production response after the existing Cloudflare deployment processes the commit.
