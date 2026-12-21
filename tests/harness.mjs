import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Executa o <script> inline de sudoku_6x6_v7.html num contexto vm com stubs de DOM,
// expondo apenas function declarations top-level (ex.: ctx.hint, ctx.pickHintTarget).
export function bootGame() {
  const html = readFileSync(new URL('../sudoku_6x6_v7.html', import.meta.url), 'utf8');
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const store = new Map();
  const els = new Map();
  const el = () => ({
    textContent: '', value: '', className: '', disabled: false, onclick: null,
    classList: { add() {}, remove() {}, contains() { return false; } },
    children: [],
    append(...c) { this.children.push(...c); },
    replaceChildren(...c) { this.children = c; },
    setAttribute() {},
  });
  const document = {
    getElementById(id) { if (!els.has(id)) els.set(id, el()); return els.get(id); },
    createElement() { return el(); },
    addEventListener() {},
  };
  els.set('level', Object.assign(el(), { value: 'easy' }));
  const ctx = vm.createContext({
    document,
    localStorage: {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
    },
    setInterval: () => 0,
    clearInterval: () => {},
  });
  vm.runInContext(script, ctx);
  return { ctx, els };
}