# TAREFAS — Portfólio da Bruna

Leia o `AGENTS.md` antes de começar. Uma tarefa por vez, na ordem. Marque `[x]` só quando a lista de verificação do `AGENTS.md` passar.

Responsáveis: **Claude** (planejar, revisar, commit), **Codex** (implementar), **Copilot** (conferir visualmente, sem mudar código).

## Em andamento
- (nenhuma)

## Fila
- [x] P1 — Paleta do Linktree (Codex). Em `src/styles/index.css`, criar no `@theme` as cores bordô, bordô escuro, off-white, grafite, dourado e dourado claro, com os valores do `AGENTS.md`. Trocar as classes `lime-*` por essas cores nos componentes, sem mudar layout. Modo claro e escuro continuam funcionando. Arquivos: `src/styles/index.css` e componentes com `lime-`.
- [x] P2 — Botões e links no estilo do Linktree (Codex). Em `Hero.jsx` e nos demais botões do site (incluindo "Vamos conversar"): preenchimento dourado no hover com transição de 0,6s a 1s, sem trocar o texto. Respeitar `prefers-reduced-motion`. Não mexer no formulário.
- [x] P3 — Ordem das ferramentas (Codex). Em `src/components/Stack.jsx` e `src/data/portfolio.js`, mostrar as tecnologias de front-end primeiro (JavaScript, React, Tailwind) e as de back-end no final (Python, FastAPI, Java/Spring Boot). Remover HTML e CSS da lista principal se a Bruna confirmar. Não inventar tecnologias novas.
- [x] P4 — Foto do Hero no estilo do Linktree (Codex). Só se a Bruna aprovar: borda da foto em degradê dourado para bordô. Se não aprovada, pular e marcar como "não feito".
- [x] P5 — Conferência visual (Copilot). Rodar `npm run dev` e conferir em 390px e no desktop, claro e escuro: cores, contraste, botões, ordem da stack, sem rolagem horizontal. Só relatar; não mudar código.
- [x] P6 — Revisão e commit (Claude). Conferir `git diff`, rodar `npm run build` e `npm run lint`, e fazer o commit.

- [x] P7 — Foto de perfil igual à do Linktree (Codex). Copiar `/Users/brunalopes/linkTree-desenvolvedora/public/imagem/perfil.png` (600×600, fundo grafite e luz dourada) para `public/perfil.png`. Trocar a foto do `Hero.jsx` (mobile e desktop) de `/avatar.webp` para `/perfil.png`, mantendo as medidas atuais e o `alt` descritivo. Não mexer em `About.jsx` nem em `imagemsobre.webp`. Não apagar `avatar.webp`.
- [x] P8 — Ondas no topo (Codex). Copiar o efeito de ondas do Linktree (`src/App.jsx` e `src/style.css` do projeto em `/Users/brunalopes/linkTree-desenvolvedora`): três ondas SVG animadas por CSS, com as cores da paleta do portfólio (bordô e dourado), sem biblioteca nova. Colocar no topo do `Hero.jsx` ou do cabeçalho da página, atrás do conteúdo e sem bloquear cliques. Respeitar `prefers-reduced-motion` e não causar rolagem horizontal em 390px.
- [x] P9 — Ondas no rodapé (Codex). Mesmo efeito da P8, espelhado (ondas viradas para cima), no `Footer.jsx`. Respeitar `prefers-reduced-motion` e manter os links do rodapé legíveis sobre as ondas.
- [x] P10 — Conferência das P7 a P9 (Copilot). Rodar `npm run dev` e conferir em 390px e no desktop, claro e escuro: foto igual à do Linktree, ondas no topo e no rodapé, texto legível, sem rolagem horizontal. Só relatar; não mudar código.

## Concluídas
- P1 a P6: PRs #2 (CSP só em produção) e #3 (paleta, botões, stack, foto com degradê), mesclados na `main`.
- P7 a P10: branch `feat/foto-e-ondas` (foto de perfil, ondas no topo e no rodapé; conferência feita no Chrome, 390px e 1280px, claro e escuro, sem erro de console e sem rolagem horizontal).

## Observações
- `perfil.png` tem 441 KB; converter para WebP seria um ganho de desempenho no celular.
- README ainda lista só `avatar.webp` e `imagemsobre.webp` em `public/`.
