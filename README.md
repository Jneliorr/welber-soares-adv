# Welber Soares

O site estático fica em `site/`. Para testar localmente, execute na raiz do projeto com Node.js, npm e Python 3 instalados.

```sh
npm ci
npm run build
python -m http.server 5173 --bind 127.0.0.1 --directory site
```

Compare a versão azul-acinzentada em http://127.0.0.1:5173/ com a versão azul-marinho em http://127.0.0.1:5173/fundo-anterior.html.
Edite o conteúdo em `site/index.html`. O comando `npm run build` gera novamente a página de comparação a partir da inicial.

## Como editar

- A paleta e os estilos gerais ficam em `site/assets/css/style.css`.
- Edite fotos, legendas e enquadramento em `gallery.tsx`. O React gera o trecho entre os marcadores da galeria em `site/index.html`.
- O componente fica em `components/ui/cards.tsx`. O alias `@/components/ui` em `components.json` mantém os componentes reutilizáveis no caminho usado pela CLI do shadcn. A função `cn` fica em `lib/utils.ts`.
- O Tailwind CSS 4 usa `styles/gallery.css` sem Preflight para preservar os estilos gerais. O TypeScript usa `tsconfig.json`.

Execute `npm run build` depois de editar a galeria. Mantenha o HTML e o CSS gerado em `site/assets/css/gallery.css` junto com as fontes no controle de versão. A configuração do shadcn já está pronta. Para adicionar outro componente compatível, use `npx shadcn@latest add <nome>`. Componentes interativos que dependem de JavaScript exigem inicialização no navegador.
