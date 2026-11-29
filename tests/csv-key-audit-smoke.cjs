// Dependency-free, DOM-stub smoke test for the public static walkthrough.
// Run from repository root: node tests/csv-key-audit-smoke.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const makeButton = () => ({
  attrs: {}, handler: null,
  setAttribute(k, v) { this.attrs[k] = v; },
  classList: { toggle() {} },
  addEventListener(type, fn) { if (type === 'click') this.handler = fn; }
});
const output = { innerHTML: '' };
const elements = {
  'show-before': makeButton(),
  'show-after': makeButton(),
  'show-report': makeButton(),
  'example-output': output
};
const document = {
  getElementById(id) {
    assert.ok(elements[id], `Missing demo element: ${id}`);
    return elements[id];
  }
};
const source = fs.readFileSync(path.join(__dirname, '../site/examples/csv-key-audit/demo.js'), 'utf8');
vm.runInNewContext(source, { document, Map, Object, String, Error });
assert.match(output.innerHTML, /Added: 1 · Removed: 1 · Changed: 1 · Unchanged: 1/);
assert.equal((output.innerHTML.match(/<tr>/g) || []).length, 5);
for (const [mode, expected] of [
  ['before', 'Before export · 3 rows'],
  ['after', 'After export · 3 rows'],
  ['report', 'Rows reconciled: old 3\/3, new 3\/3']
]) {
  elements[`show-${mode}`].handler();
  assert.ok(output.innerHTML.includes(expected));
  for (const key of ['before', 'after', 'report']) {
    assert.equal(elements[`show-${key}`].attrs['aria-pressed'], String(key === mode));
  }
}
console.log('PASS CSV key-audit DOM-stub smoke test');
// Scope: unit-level DOM stub only. Not deployed HTTP, responsive layout or checkout QA.
