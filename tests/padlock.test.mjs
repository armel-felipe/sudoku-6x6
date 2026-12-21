import test from 'node:test';
import assert from 'node:assert';
import { bootGame } from './harness.mjs';

// Preenche todas as 6 posições corretas de um número, como um jogador perfeito faria.
function completeNumber(ctx, els, peek, n) {
  const { solution } = peek();
  const board = els.get('board');
  for (let i = 0; i < 36; i++) {
    if (solution[i] === n) { board.children[i].onclick(); ctx.put(n); }
  }
}

test('botão do número bloqueia quando as 6 posições estão completas', () => {
  const { ctx, els, peek } = bootGame();
  const pad = els.get('pad');
  assert.strictEqual(pad.children.length, 6);
  for (let n = 1; n <= 6; n++) assert.strictEqual(pad.children[n - 1].disabled, false);
  completeNumber(ctx, els, peek, 4);
  assert.strictEqual(pad.children[3].disabled, true);
  assert.ok(pad.children[3].classList.contains('done'));
  for (const m of [1, 2, 3, 5, 6]) assert.strictEqual(pad.children[m - 1].disabled, false);
});

test('put é bloqueado para número completo e avisa no message', () => {
  const { ctx, els, peek } = bootGame();
  completeNumber(ctx, els, peek, 2);
  const empty = peek().values.findIndex(v => v === 0);
  assert.ok(empty >= 0);
  els.get('board').children[empty].onclick();
  ctx.put(2);
  assert.strictEqual(peek().values[empty], 0);
  assert.match(els.get('message').textContent, /completo/);
});

test('apagar (put 0) desbloqueia o botão do número', () => {
  const { ctx, els, peek } = bootGame();
  const n = 5;
  completeNumber(ctx, els, peek, n);
  assert.strictEqual(els.get('pad').children[n - 1].disabled, true);
  // Apaga uma casa preenchida pelo jogador (não-fixada) que contém n.
  const i = peek().solution.findIndex((v, k) => v === n && !peek().fixed[k]);
  assert.ok(i >= 0);
  els.get('board').children[i].onclick();
  ctx.put(0);
  assert.strictEqual(els.get('pad').children[n - 1].disabled, false);
});

test('novo jogo desbloqueia todos os botões', () => {
  const { ctx, els, peek } = bootGame();
  completeNumber(ctx, els, peek, 1);
  ctx.newGame();
  const pad = els.get('pad');
  for (let n = 1; n <= 6; n++) assert.strictEqual(pad.children[n - 1].disabled, false);
});