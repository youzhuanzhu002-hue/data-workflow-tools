# Compare two CSV snapshots by ID, not row order

When a CSV export is sorted differently or gains new records, comparing lines one by one can make unchanged records appear modified. Match records by a stable, unique identifier instead.

## A reproducible example

Before:

```csv
id,status,amount
001,open,20
002,open,30
003,closed,40
```

After:

```csv
id,status,amount
003,closed,40
001,closed,20
004,open,50
```

Expected result: ID 001 changed status; 002 was removed; 003 is unchanged; 004 was added. A change in row order is not a change in value. Preserve ID strings, including leading zeros.

## A free check before comparing

Use [CSV Preflight](../csv_preflight.py) to inspect both exports locally. It reports record counts, inconsistent widths and blank-cell counts. It does not verify key uniqueness, so also check the chosen ID column for blanks or repeated values before matching.

```sh
python csv_preflight.py before.csv
python csv_preflight.py after.csv
```

A repeated ID makes a one-to-one comparison ambiguous. Resolve the duplicate, or choose a genuinely unique composite key. Agree on exact versus normalized matching before comparison; do not silently trim text or convert identifiers to numbers.

## Reconcile the results

For an exact one-to-one comparison with matching schemas, verify:

- Old record count = removed + changed + unchanged.
- New record count = added + changed + unchanged.
- The same key cannot belong to multiple result groups.
- Retain both original snapshots and the comparison report.

For the example above, both row counts equal 3: 1 removed or added, 1 changed, and 1 unchanged.

## Optional paid workflow

The same creator offers [CSV Key Compare](https://zhuanzhu.gumroad.com/l/afuwor?utm_source=github&utm_medium=tutorial&utm_campaign=csv_key_compare), an English Markdown kit with complete Python source, instructions and a JSON comparison report workflow. It requires Python 3.10+ and a terminal, not a GUI. For delivery documentation, see [Data Handoff Field Kit](https://zhuanzhu.gumroad.com/l/psxtnv?utm_source=github&utm_medium=tutorial&utm_campaign=csv_key_compare).

These are commercial links, not required for the free checks described above. The data is synthetic. Prepared with AI assistance; independently verify important results.
