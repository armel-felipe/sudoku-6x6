import test from 'node:test';
import assert from 'node:assert';
import { bootGame } from './harness.mjs';

test('pickHintTarget: todos zero devolve -1', () => {
  const { ctx } = bootGame();
  assert.strictEqual(ctx.pickHintTarget([0, 0, 0]), -1);
});

test('pickHintTarget: peso maior domina a escolha', () => {
  const { ctx } = bootGame();
  let hits = 0;
  for (let i = 0; i < 3000; i++) if (ctx.pickHintTarget([1, 1, 6]) === 2) hits++;
  assert.ok(hits / 3000 > 0.5); // esperado ~0.75
});

test('pickHintTarget: pesos uniformes ~uniformes', () => {
  const { ctx } = bootGame();
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < 4000; i++) counts[ctx.pickHintTarget([1, 1, 1, 1])]++;
  for (const c of counts) assert.ok(c > 700 && c < 1300);
});

test('hint() preenche casa selecionada e consome saldo', () => {
  const { ctx, els } = bootGame();
  const board = els.get('board');
  const empty = board.children.findIndex(c => c.textContent === '');
  assert.ok(empty >= 0);
  board.children[empty].onclick(); // seleciona
  ctx.hint();
  assert.notStrictEqual(board.children[empty].textContent, '');
  assert.strictEqual(els.get('hints').textContent, 'Dicas: 2');
});