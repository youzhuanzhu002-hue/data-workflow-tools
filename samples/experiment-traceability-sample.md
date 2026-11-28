# Free sample — trace an experimental result to its source
This is a fictional recordkeeping example for a small measurement experiment, not a lab safety procedure or a complete electronic laboratory notebook.

## Example lineage
| Item | Identifier | Evidence |
|---|---|---|
| Sample | S-001 | Sample register |
| Run | R-001 | Instrument settings and run notes |
| Raw file | raw/R-001.csv | Preserve original bytes |
| Processing | A-001 | Script version and parameters |
| Derived result | derived/A-001.csv | Output linked to R-001 |
| Decision | D-001 | Review of exclusions and assumptions |

Synthetic example: three voltage readings are 1.20, 1.30 and 1.40 V. Their arithmetic mean is 1.30 V. A mean alone does not quantify measurement uncertainty or demonstrate calibration.

## Copy-ready lineage record
| Run ID | Sample ID | Raw file | File digest (if used) | Processing version | Parameters reference | Output file | Exclusions reference | Reviewer |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Record units, instrument configuration, calibration references, uncertainties and exclusions in the appropriate records. Keep raw files unchanged and follow your institution's approved data and safety policies.

Optional commercial companion: [Experiment Run & Traceability Kit](https://zhuanzhu.gumroad.com/l/swgrnu?utm_source=github&utm_medium=sample&utm_campaign=experiment_sample) provides a broader set of experiment planning, sample registration, run records, raw-data manifest, processing lineage, decision and review templates in English Markdown.

Created with AI assistance. This standalone sample may be copied for personal or internal work; no purchase required.
