# Meik Móveis · Fase 1 (front-end)

    npm install && npm run dev

## Rotas
/ · /portfolio · /sobre · /orcamento · /contato · /painel (demonstração) · * (não encontrada)

## Pastas
- src/App.jsx: rotas (BrowserRouter + layout compartilhado)
- src/context/AppContext.jsx: leads (localStorage), projeto de referência vindo do portfólio
- src/data/dados.js: unidade (Ponta Grossa), contatos, categorias, acabamentos e projetos de demonstração
- src/components: Layout (cabeçalho e rodapé), Foto (placeholder visual)
- src/pages: uma página por rota
- src/styles/global.css: tokens e estilos

## Sistema de design
Cores: marfim #f5f0e6, areia #e6dcc8, carvão #211f1c, grafite #3b3935, bronze #7f5f36 (único acento).
Tipografia: Fraunces (títulos, serifada editorial) e Instrument Sans (texto e interface).
Espaçamento generoso, raio de 4px, foco visível, movimento mínimo (respeita prefers-reduced-motion).

## Para trocar antes de publicar
- Horário de atendimento da loja (provisório) em data/dados.js
- WhatsApp: o número (51) 98453-0285 está em WHATS (data/dados.js)
- Imagens: o componente Foto usa um placeholder em CSS; substitua por fotos reais dos projetos
