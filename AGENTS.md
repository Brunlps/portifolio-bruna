# AGENTS.md — Portfólio da Bruna Lopes

Fonte de contexto para todas as ferramentas (Claude, Copilot, Codex). Leia tudo antes de começar.

## Projeto
- Portfólio pessoal da Bruna Lopes, desenvolvedora, para recrutadores e clientes de freela.
- Stack: React 19 + Vite 8 + Tailwind CSS 4 + React Router. Conteúdo em `src/data/portfolio.js`.
- Publicado em: https://portifolio-bruna.onrender.com
- Dependências já existem. Não instalar nenhuma nova sem aprovação da Bruna.

## Mudança em andamento: identidade do Linktree
A Bruna quer que o portfólio use a mesma linguagem visual do Linktree (https://linktree-desenvolvedora.onrender.com), que está em `/Users/brunalopes/linkTree-desenvolvedora`.
- Trocar a paleta verde-limão (`lime-*`) pela paleta do Linktree, definida em `src/style.css` daquele projeto no `:root`:
  - Bordô `#6D1A2A`, bordô escuro `#4E111E`, off-white `#F7F3EE`, grafite `#2E2E33`, dourado queimado `#B8862B`.
  - Dourado claro (`--dourado-claro`, usado para texto sobre bordô) está no mesmo arquivo. Use o valor de lá.
- Defina as cores como variáveis no `@theme` de `src/styles/index.css` (ex.: `--color-bordo`), e use nas classes. Não escreva hex solto nos componentes.
- Manter o modo claro e escuro (classe `.dark`). Em ambos, o contraste de texto precisa ficar legível.
- Botões no mesmo estilo do Linktree: preenchimento dourado ao passar o mouse, com transições lentas (cerca de 0,6s a 1s). Transição curta demais foi o problema que a Bruna notou no Linktree.
- Respeitar `prefers-reduced-motion`: sem animação e sem transform no hover para quem pediu.

## Regras para todos
- Mexer só nos arquivos da tarefa em andamento.
- Não alterar `src/services/github.js`, o formulário de contato (Formspree) nem os cabeçalhos de segurança (CSP). Foram endurecidos no commit `92a8e2e`.
- Nunca abrir nem editar `.env`, nem colar segredos em arquivos ou respostas.
- Não fazer commit, push ou merge: isso é do Claude.
- Não instalar dependências. Não trocar o layout nem apagar seções sem a Bruna pedir.
- `npm run build` e `npm run lint` precisam passar sem erro.
- Respostas curtas: listar o que mudou e o que sobrou.

## Lista de verificação (antes de fechar uma tarefa)
- A página abre sem erro no console.
- Sem rolagem horizontal em 390px.
- Modo claro e escuro legíveis, com contraste suficiente.
- Botões com hover dourado e lento; `prefers-reduced-motion` respeitado.
- Links (WhatsApp, GitHub, LinkedIn, formulário) continuam iguais.
- `npm run build` e `npm run lint` passam.
