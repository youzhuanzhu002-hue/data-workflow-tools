# Free sample — data handoff reconciliation
This is a standalone, simplified example for a fictional data delivery. It illustrates the type of workflow used by the paid Data Handoff Field Kit; it is not the complete kit or a compliance certificate.

## Example
A delivery starts with 120 records. Five exact duplicates and two invalid records are excluded. The expected delivered count is 113. The observed count is 113.

| Stage | Count | Evidence |
|---|---:|---|
| Source | 120 | Original export |
| Exact duplicates excluded | 5 | Duplicate report |
| Other excluded records | 2 | Exception register |
| Expected delivered | 113 | 120 − 5 − 2 |
| Observed delivered | 113 | Output CSV count |
| Difference | 0 | Observed − expected |

The exclusion categories must be mutually exclusive for this equation. If they overlap, reconcile using unique record identifiers. Matching counts do not establish content correctness.

## Copy-ready reconciliation record
| Source count | Duplicate exclusions | Other exclusions | Expected output | Observed output | Difference | Evidence reference | Reviewer |
|---:|---:|---:|---:|---:|---:|---|---|
| | | | | | | | |

Before delivery, preserve the source, confirm the output schema, record exclusions, and review the remaining exceptions. Use fictional or non-sensitive data in any public examples.

Optional commercial companion: [Data Handoff Field Kit](https://zhuanzhu.gumroad.com/l/psxtnv?utm_source=github&utm_medium=sample&utm_campaign=handoff_sample) includes the broader release brief, file manifest, dictionary, QA checklist, exception log and handoff workflow in editable English Markdown. It is a manual toolkit. This sample works without a purchase.

Created with AI assistance. This standalone sample may be copied for personal or internal work; it is not a redistribution license for the separate paid product.
