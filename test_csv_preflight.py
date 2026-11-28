import tempfile
import unittest
from pathlib import Path
from csv_preflight import inspect_csv

class PreflightTests(unittest.TestCase):
    def run_input(self, payload):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d)/'data.csv'
            p.write_bytes(payload)
            return inspect_csv(p)
    def test_standard(self):
        self.assertEqual(self.run_input(b'a,b\n1,2\n3,\n')['blank_values_by_column_position'], [0,1])
    def test_ragged(self):
        r=self.run_input(b'a,b\n1\n2,3\n4,5,6\n'); self.assertEqual((r['data_records'],r['inconsistent_width_records'],r['matching_width_records'],r['structure_check']),(3,2,1,'review'))
    def test_quoted(self):
        r=self.run_input(b'a,b\r\n"1,2","line\nnext"\r\n'); self.assertEqual(r['data_records'],1)
    def test_bom_unicode(self):
        r=self.run_input('\ufeff名称,数值\n样本,1\n'.encode()); self.assertEqual(r['columns'],2)
    def test_header_only(self):
        self.assertEqual(self.run_input(b'a,b\n')['data_records'],0)
    def test_duplicate(self):
        with self.assertRaises(ValueError): self.run_input(b'a,a\n1,2\n')
    def test_blank_header(self):
        with self.assertRaises(ValueError): self.run_input(b'a, \n1,2\n')
    def test_empty(self):
        with self.assertRaises(ValueError): self.run_input(b'')
    def test_invalid_utf8(self):
        with self.assertRaises(UnicodeError): self.run_input(b'a\n\xff\n')
    def test_unclosed_quote(self):
        import csv
        with self.assertRaises(csv.Error): self.run_input(b'a\n"hello\n')
    def test_limits(self):
        with self.assertRaises(ValueError): self.run_input(b'a\n'+b'x'*10_000_000)
    def test_whitespace(self):
        self.assertEqual(self.run_input(b'a,b\n ,0\n')['blank_values_by_column_position'],[1,0])
    def test_no_field_values(self):
        import json
        self.assertNotIn('SECRET',json.dumps(self.run_input(b'SECRET\nSECRET\n')))
    def test_unchanged(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'data.csv'; original=b'a,b\n1,2\n';p.write_bytes(original); inspect_csv(p);self.assertEqual(p.read_bytes(),original)
if __name__=='__main__': unittest.main()
