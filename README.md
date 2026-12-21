# Sudoku 6×6

Jogo de sudoku 6×6 (blocos 2×3) em **arquivo HTML único, zero dependências de runtime** — roda offline em qualquer navegador.

**▶ Jogue online:** <https://armelfelipe.com.br/sudoku6/>

## Regras

- Cada linha, coluna e bloco 2×3 deve conter 1 a 6 sem repetir.
- Três níveis: **Fácil**, **Médio** e **Difícil** (menos pistas geradas).
- Por partida: até 3 erros, 3 dicas, cronômetro e sequência de vitórias.
- Dicas sorteadas com peso pela dificuldade da casa (nº de candidatos); casa selecionada tem prioridade.
- Grade com reforços visíveis a cada 2 linhas e 3 colunas (blocos 2×3).

## Desenvolvimento

```sh
node --test tests/*.test.mjs   # suíte: 9 testes (gerador, solver, dicas ponderadas, trava do pad)
```

Os testes carregam o `<script>` inline do jogo via `tests/harness.mjs` (VM + stubs de DOM) e afirmam comportamento real, sem mocks de lógica.

## Estrutura

| Arquivo | Descrição |
|---|---|
| `sudoku_6x6.html` | Jogo atual (single-file, zero dependências; arquivo único canônico desde a v8) |
| `sudoku_6x6_v6.html` | Versão anterior (preservada para referência) |
| `tests/` | Suíte de testes Node (sem dependências) |
| `ROADMAP.md` | Histórico entregue + itens futuros (run mode, extra-difícil, recordes) |

## Deploy

```sh
scp sudoku_6x6.html VPS:/opt/casa-girassois/site/armelfelipe/sudoku6/index.html
```

Caddy lê do disco a cada request — sem reload. Verificar md5 local == remoto e smoke test em `https://armelfelipe.com.br/sudoku6/`.