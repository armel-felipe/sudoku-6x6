import test from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../sudoku_6x6_v7.html', import.meta.url), 'utf8');

test('board define linhas uniformes', () => {
  assert.match(html, /\.board\{[^}]*grid-template-rows:repeat\(6,1fr\)/);
});