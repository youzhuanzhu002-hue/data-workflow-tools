# How to check a CSV before merging it

A CSV can open in a spreadsheet and still have inconsistent record widths, missing cells or duplicate header names. Before combining datasets, use a structural check to identify these problems without sending your data to an external service.

## 1. Download the free tool

Get [csv_preflight.py](../csv_preflight.py) and [example.csv](../example.csv). Install Python 3.10 or newer if needed. Open a terminal in the folder containing both files.

Run:

```sh
python csv_preflight.py example.csv
```

The included example intentionally contains an uneven record. The expected JSON report is:

```json
{
  "columns": 3,
  "data_records": 4,
  "inconsistent_width_records": 1,
  "matching_width_records": 3,
  "blank_values_by_column_position": [0, 0, 1],
  "structure_check": "review"
}
```

## 2. Interpret the result

- The header defines three columns.
- Four logical data records follow the header.
- One record has a different number of fields. Review it in the original file before merging.
- One cell in the third column of the three matching-width records is empty. The uneven record is not included in the blank counts.
- An exit code of 1 means review is required; 0 means no uneven widths were found; 2 indicates an input error.

## 3. Check your own file

Keep the source file unchanged while inspecting it.

```sh
python csv_preflight.py your-data.csv
```

The free tool requires UTF-8 comma-delimited input with a header and accepts at most 10 MB and 500 columns, subject to Python's default CSV field-size limit. It reports counts, not cell values or header names. A consistent structure does not establish correctness, unique keys or compliance.

## 4. Choose the next workflow

For merging multiple CSVs, keep the originals and check the expected output row count. Decide explicitly whether repeated records should be retained or removed. When comparing two snapshots, choose a stable unique key rather than relying on row order.

If you need more than the free structural check, the same creator sells [CSV Merge & Audit](https://zhuanzhu.gumroad.com/l/aevqlb?utm_source=github&utm_medium=tutorial&utm_campaign=csv_preflight) for local browser-based merging and exact deduplication (Windows Chrome/Edge target), and [CSV Key Compare](https://zhuanzhu.gumroad.com/l/afuwor?utm_source=github&utm_medium=tutorial&utm_campaign=csv_preflight) as a Python source-and-guide kit. These are optional paid products; no purchase is needed to use the free checker.

The example is synthetic, and this guide was prepared with AI assistance. Do not post confidential CSV data in public issue reports.
