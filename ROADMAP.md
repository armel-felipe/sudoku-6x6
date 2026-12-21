# Roadmap — Sudoku 6×6

Documento vivo para registrar e controlar os desenvolvimentos do projeto.
Cópia canônica deste arquivo; original de trabalho em `/Users/mac/.opencode/plan/sudoku_6_roadmap.md`.
Última atualização: 2026-12-20.

## v6 — versão em produção
- [x] Jogo 6×6 com blocos 2×3, níveis fácil/médio/difícil (16/13/10 pistas)
- [x] Solução única garantida (`countSolutions` na geração do quebra-cabeça)
- [x] Saldo de dicas (máx. 10), sequência de vitórias, localStorage
- [x] Reforço de espessura a cada 2 linhas / 3 colunas (CSS `nth-child`)
- [x] Entrada por teclado (1–6, Backspace, setas)

## v7 — concluída em 2026-12-20 (design em `/Users/mac/.opencode/plan/2026-12-20-sudoku6-v7-design.md`)
- [x] Grade uniforme: `grid-template-rows:repeat(6,1fr)` no `.board`
      (corrige fileiras que "encolhem" quando vazias)
- [x] Dicas: sorteio ponderado pelo nº de candidatos (`pickHintTarget`; posições
      mais difíceis têm mais chance de receber a dica; casa selecionada mantém prioridade)
- [x] Reforços 2×3 verificados com a grade uniforme ( geometria 76px uniforme,
      bordas 4px nas posições corretas; 6 posições de dica distintas em 8 partidas)
- [x] Roadmap (este arquivo)
- [x] Testes: `tests/` (Node `node:test` + harness de DOM stub); suíte: 5 testes

## v8 — concluída em 2026-12-20/21
- [x] Botões de número travam quando as 6 posições do número estão completas:
      cor padrão diferente + não selecionáveis (clique e teclado); apagar
      desbloqueia; novo jogo reseta (`refreshPad` + guarda em `put`)
- [x] Arquivo único canônico `sudoku_6x6.html` (fim do esquema "novo arquivo por
      versão"); versão registrada no footer; tag + release GitHub por versão
- [x] Testes: `tests/padlock.test.mjs` (4 testes); suíte total: 9 verdes
      (`node --test tests/*.test.mjs`)

## Futuro — dispersão de dicas
- [ ] Com mais de uma dica no jogo, nova dica nunca pode cair na mesma linha,
      coluna ou célula da dica anterior (regra registrada; implementar em
      `pickHintTarget`/`hint`)

## Futuro — run mode
- [ ] Modo run: 5 fácil → 5 médio → 5 difícil (15 jogos; decisão confirmada)
- [ ] Perder no run encerra a sequência (proposto — confirmar)
- [ ] Estado do run persistido? (proposto: sim, localStorage, para não perder ao recarregar)

## Futuro — nível extra-difícil
- [ ] Nível extra-difícil solto no seletor de dificuldade
- [ ] Nº de pistas: 8 (proposto — confirmar)

## Futuro — recordes
- [ ] Recorde com nome digitado, por tipo de jogo: run, fácil, médio, difícil, extra-difícil
- [ ] Pontuação: vitória = base por dificuldade (10/25/50/100) + bônus de tempo;
      derrota = 0; cada dica usada = −5 (decisão confirmada)
- [ ] Guardar top 5 por modo em localStorage (proposto — confirmar)

## Questões em aberto
- Convenção de versão: novo arquivo vs. arquivo único? → resolvido em v8: arquivo único canônico `sudoku_6x6.html`
- Run: o que fazer ao perder (encerrar — proposto — ou reiniciar a fase)?
- Recordes: quantos guardar por modo?

## Histórico
- 2026-12-20 — Roadmap criado. Escopo v7 definido (grade uniforme, dicas
  ponderadas, reforços verificados). Run mode, extra-difícil e recordes
  agendados para o futuro com decisões de sequência e pontuação confirmadas.
- 2026-12-20 — v7 concluída e testada (5 testes verdes); ROADMAP.md movido
  para a pasta do projeto como cópia canônica.
- 2026-12-20 — Publicação: repo público
  `github.com/armel-felipe/sudoku-6x6` criado e v7 entregue em
  `https://armelfelipe.com.br/sudoku6/` (md5 local == remoto == servido;
  HTTP 200). README.md público adicionado ao repo.
- 2026-12-20/21 — v8: trava de botões de número completos, arquivo único
  canônico `sudoku_6x6.html`, regra de dispersão de dicas registrada no
  Futuro. Tag v8 + release GitHub.