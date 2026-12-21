import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Executa o <script> inline de sudoku_6x6.html num contexto vm com stubs de DOM,
// expondo function declarations top-level (ctx.hint, ctx.put...) e o estado léxico via ctx.__peek().
export function bootGame() {
  const html = readFileSync(new URL('../sudoku_6x6.html', import.meta.url), 'utf8');
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const store = new Map();
  const els = new Map();
  const el = () => ({
    textContent: '', value: '', className: '', disabled: false, onclick: null,
    classList: (() => {
      const s = new Set();
      return {
        add: c => s.add(c),
        remove: c => s.delete(c),
        contains: c => s.has(c),
        toggle: (c, force) => { const on = force === undefined ? !s.has(c) : !!force; on ? s.add(c) : s.delete(c); return on; },
      };
    })(),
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
  // Expõe bindings léxicos top-level (let/const) do jogo para os testes.
  vm.runInContext('globalThis.__peek=()=>({values,solution,fixed,hinted,selected,mistakes})', ctx);
  return { ctx, els, peek: ctx.__peek };
}