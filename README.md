# Data Workflow Tools — free local utilities

**[Visit the website and try the free browser tools](https://data-workflow-tools.pages.dev/?utm_source=github&utm_medium=readme&utm_campaign=website_launch)**

Check a CSV's structure before merging or handing it to someone else. This free, local Python utility counts logical records, columns, uneven row widths and whitespace-only cells. It prints counts rather than field values or column names, does not modify the input, and makes no network requests. No sign-up, external packages or payment required.

## Interactive CSV change audit (free)

**[Explore the fixed-data CSV change audit](https://data-workflow-tools.pages.dev/examples/csv-key-audit/?utm_source=github&utm_medium=readme&utm_campaign=csv_key_audit_demo)** — click **Before**, **After**, and **Compare by ID** to see why reordered rows are not necessarily changes. It shows one each of added, removed, changed, and unchanged IDs, using fictional records only. No upload, signup or purchase is needed. For repeated comparisons of your own CSV files, the separately sold [CSV Key Compare Python source kit](https://zhuanzhu.gumroad.com/l/afuwor?utm_source=github&utm_medium=readme&utm_campaign=csv_key_audit_demo) is optional; Python 3.10+ and a terminal are required.

## Free browser calculator

[Margin vs. Markup Calculator](tools/margin-markup.html) is a free standalone HTML tool. Open the file on GitHub, use its download/raw-file option to save the HTML, then open the downloaded file in a recent browser. It calculates gross profit, margin and markup from cost and selling price without sending data anywhere. No Python installation needed. Core arithmetic and input checks passed 215 assertions in a JavaScript runtime; independent browser/device testing is pending. See the [worked pricing tutorial](docs/fixed-price-quote-margin.md) for interpretation.

## CSV Preflight: quick start

Requirements: Python 3.10+, UTF-8 comma-delimited CSV with a header, at most 10,000,000 bytes and 500 columns. The file must remain unchanged during inspection. Python's CSV parser also applies its default field-size limit.

```sh
python csv_preflight.py example.csv
```

The example intentionally includes a row of the wrong width. Expected: 3 columns, 4 data records, 1 inconsistent-width record, blank counts `[0, 0, 1]` among the 3 matching-width records. Exit status 1 means review needed, 0 means no uneven widths found, 2 means input error. On systems where `python` is unavailable, use `python3`.

## What this does not validate

It does not validate data types, unique identifiers, business rules, duplicate records, correctness, security or compliance. Whitespace-only cells count as blank. Blank counts exclude uneven rows. A structurally consistent file can still contain invalid data. Do not share sensitive data or rely on this report as a certification. Tested on Linux; other operating systems are not independently verified.

## Free worked samples and copy-ready forms

- [Data delivery reconciliation](samples/data-handoff-sample.md): reconcile input, exclusions and output record counts.
- [Project scope change record](samples/scope-change-sample.md): document a proposed change, price impact and pending approval.
- [Experiment result traceability](samples/experiment-traceability-sample.md): connect synthetic run, raw file, processing and decision records.

Each is an independently usable sample with fictional data, not the complete paid toolkit.

## Optional paid tools from the same creator

These are commercial links; the free utility works independently. The paid tools have different workflows and are not necessary to run the free version.

- [CSV Merge & Audit — $4.99](https://zhuanzhu.gumroad.com/l/aevqlb?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): browser-based local merge, exact deduplication and provenance export; Windows Chrome/Edge target.
- [CSV Key Compare — $8.99](https://zhuanzhu.gumroad.com/l/afuwor?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): Python source and guide for comparing CSV snapshots by keys.
- [Data Handoff Field Kit — $6.99](https://zhuanzhu.gumroad.com/l/psxtnv?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): editable Markdown workflow for data-delivery checks and reconciliation.
- [File Integrity Manifest Kit — $6.99](https://zhuanzhu.gumroad.com/l/qhggy?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): Python source and guide for local file-manifest comparisons.
- [Scope Change Decision Kit — $7.99](https://zhuanzhu.gumroad.com/l/ihnxdf?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): editable Markdown project change templates.
- [Experiment Run & Traceability Kit — $9.99](https://zhuanzhu.gumroad.com/l/swgrnu?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): editable Markdown research-record templates.

- [CSV Rule Check — $9.99](https://zhuanzhu.gumroad.com/l/zdogua?utm_source=github&utm_medium=readme&utm_campaign=csv_preflight): Python source and guide for validating required values, unique identifiers, decimal ranges and allowed values.
- [Fixed-Price Quote Calculator — $5.99](https://zhuanzhu.gumroad.com/l/lfils?utm_source=github&utm_medium=readme&utm_campaign=quote_margin): Python source and guide for cost-based quotes and target profit margins.

## Optional bundles

- [CSV Data Workflow Bundle — $19.99](https://zhuanzhu.gumroad.com/l/sfscjf?utm_source=github&utm_medium=readme&utm_campaign=csv_bundle): four existing products for CSV merging, comparison, rule checks and handoff documentation (separately $30.96 at launch). One browser tool, two Python source kits and one manual Markdown toolkit; not an integrated application.
- [Freelancer Pricing & Scope Bundle — $9.99](https://zhuanzhu.gumroad.com/l/thofo?utm_source=github&utm_medium=readme&utm_campaign=freelancer_bundle): quote calculator source kit plus editable scope-change templates (separately $13.98 at launch). Python 3.10+ required for the calculator.

Try the free tools first and purchase only if the included workflows fit your needs. These are optional commercial links from the same creator.

## Tests

```sh
python -m unittest -v
```

Created with AI assistance and tested using synthetic data. No customer data is included. See LICENSE for the free utility's license; paid products are separate.

## Practical tutorial

- [How to check a CSV before merging it](docs/check-csv-before-merging.md): a reproducible example, report interpretation, and next-step workflows.
- [Compare two CSV snapshots by ID](docs/compare-csv-snapshots-by-id.md): key choice, matching, and row-count reconciliation.
- [Fixed-price freelance quotes: margin vs. markup](docs/fixed-price-quote-margin.md): a worked fee and profit calculation, with scope-management guidance.
- [Validate a CSV with explicit rules](docs/validate-csv-with-rules.md): a worked example of required, unique, range and allowed-value checks.

## Website deployment

Seven worked guides and sample records also have website HTML editions under `site/guides/`, linked from the home page and included in the sitemap. Regenerate with `node tools/build-guides.mjs` (Node.js and `marked` required only during generation). The static host serves the committed files without a build dependency. See [website acceptance evidence](docs/WEBSITE-QA-2026-11-29.md).

The static site lives in [`site/`](site/). Deploy it using a commercial-compatible static host such as Cloudflare Pages, not GitHub Pages (which restricts commercial storefront hosting). Connect only this repository, production branch `main`, framework preset None, no build command, output directory `site`. Use the free plan and keep all payments on Gumroad. The site contains two local browser tools, ten current product listings and seven public guides/samples. It does not require server functions, payment collection, secrets, or a database. Cloudflare reported successful initial deployment at https://data-workflow-tools.pages.dev/ on 2026-11-28. Canonical and sitemap configuration are maintained in `site/`. Independent public reachability and browser interaction checks are required before claiming full live acceptance.
