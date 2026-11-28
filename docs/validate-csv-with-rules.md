# Validate a CSV with explicit rules before delivery

A CSV with equal-width rows can still contain repeated identifiers, missing required values or out-of-range measurements. Separate structural validation from business-rule validation.

## Worked example

```csv
id,amount,status
001,2,active
001,4,closed
,NaN,active
short
```

Suppose each ID must be nonblank and unique, amount must be a finite decimal between 0 and 3 inclusive, and status must be exactly active. Write the rules down:

```json
{"required":["id"],"unique":["id"],"decimal_ranges":{"amount":["0","3"]},"allowed":{"status":["active"]}}
```

There are seven rule findings in this example: duplicate ID, out-of-range amount, disallowed status, missing required ID, blank unique ID, nonfinite amount, and inconsistent record width. Findings are not the number of distinct bad rows: several findings can refer to the same row. The malformed-width record must be reviewed separately rather than checked as if all fields were present.

## A practical sequence

1. Keep the original CSV unchanged.
2. Run the free [CSV Preflight](../csv_preflight.py) to check widths and blank-cell counts.
3. Agree on exact field names, whether case and whitespace matter, and which values are required.
4. Validate uniqueness and allowed values, then finite decimal ranges. A blank numeric field is not necessarily invalid unless required.
5. Keep the rule definitions and report together. Review exceptions before delivery.

Use synthetic data for public examples and never include sensitive values in public issue reports. Structural and explicit rule checks cannot prove that data describes reality correctly.

## Optional paid utility

[CSV Rule Check](https://zhuanzhu.gumroad.com/l/zdogua?utm_source=github&utm_medium=tutorial&utm_campaign=csv_rules) is a complete Python 3.10+ source-and-guide kit that implements the checks above and reports issue counts and example positions. It is a local command-line tool delivered as English Markdown, not a graphical application. It does not implement composite uniqueness or cross-file rules.

[Data Handoff Field Kit](https://zhuanzhu.gumroad.com/l/psxtnv?utm_source=github&utm_medium=tutorial&utm_campaign=csv_rules) provides editable manual delivery and reconciliation templates.

If you also need merging and key-based comparison, the [CSV Data Workflow Bundle](https://zhuanzhu.gumroad.com/l/sfscjf?utm_source=github&utm_medium=tutorial&utm_campaign=csv_bundle) combines four existing products. It includes separate browser, Python and documentation tools, not a unified app.

Both are optional commercial links from the same creator. The worked example and free structural checker require no purchase. Prepared with AI assistance; independently verify important results.
