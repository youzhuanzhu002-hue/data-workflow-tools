#!/usr/bin/env python3
"""Local CSV preflight: report structure, not field values. Python 3.10+."""
import argparse
import csv
import json
import sys
from pathlib import Path

MAX_BYTES = 10_000_000

def inspect_csv(path):
    path = Path(path)
    if not path.is_file():
        raise ValueError('Input must be a regular file.')
    if path.stat().st_size > MAX_BYTES:
        raise ValueError('Input exceeds the 10 MB limit.')
    with path.open('r', encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream, strict=True)
        header = next(reader, None)
        if not header:
            raise ValueError('No header record.')
        if len(header) > 500:
            raise ValueError('More than 500 columns.')
        if any(not h.strip() for h in header) or len(set(header)) != len(header):
            raise ValueError('Header contains a blank or repeated name.')
        rows = malformed = 0
        blanks = [0] * len(header)
        for row in reader:
            rows += 1
            if len(row) != len(header):
                malformed += 1
                continue
            for i, v in enumerate(row):
                blanks[i] += not v.strip()
    return {'columns': len(header), 'data_records': rows,
            'inconsistent_width_records': malformed,
            'matching_width_records': rows-malformed,
            'blank_values_by_column_position': blanks,
            'structure_check': 'review' if malformed else 'ok'}

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_file', help='UTF-8 comma-delimited CSV with header')
    args = parser.parse_args(argv)
    try:
        report = inspect_csv(args.csv_file)
    except (OSError, UnicodeError, csv.Error, ValueError) as exc:
        # Do not emit file content, full path or raw CSV parser error.
        print(json.dumps({'error': 'Cannot inspect input. Check file accessibility, UTF-8 CSV syntax, header names and size limits.'}), file=sys.stderr)
        return 2
    print(json.dumps(report, indent=2))
    return 1 if report['structure_check'] == 'review' else 0

if __name__ == '__main__':
    sys.exit(main())
