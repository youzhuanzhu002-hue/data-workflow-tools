# M003 — interactive sample audit, 2026-11-29

Goal: make value and limitations of the existing P004 CSV Key Compare product inspectable from a free worked example. No new paid listing; no price change; no upload control; no network calls. Demo matches 3 old and 3 new synthetic records by exact ID, reports four statuses, and demonstrates count conservation. A separate paid-source link includes campaign-specific UTM. This is a **conversion-path test asset**, not external traffic or sales.

Deployment source: site/examples/csv-key-audit/index.html + demo.js. Links from site homepage and existing ID-comparison guide; sitemap adds the demo as the eleventh URL. Existing CSP denies connect-src, and JS only reads hard-coded records. Browser QA must test 4 statuses, responsive layout, console errors, and outbound links before claiming production-ready. Test production deployment URL and Cloudflare status after commit. Do not claim demand or users without evidence.
