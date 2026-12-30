# Welber Soares

A página oficial usa o tema azul-marinho em `site/index.html`. Para gerar e conferir a versão de publicação, execute na raiz do projeto com Node.js, npm e Python 3 instalados.

```sh
npm ci
npm run build
python -m http.server 5173 --bind 127.0.0.1 --directory dist
```

Abra http://127.0.0.1:5173/. O Netlify publica `dist/` e redireciona o antigo endereço `/fundo-anterior.html` para a página inicial. O script `publish.mjs` copia os arquivos públicos, mantendo os originais de `site/assets/img/documentos`, `fotos` e `logos` fora da publicação.

## Como editar

- Edite o texto em `site/index.html` e os estilos gerais em `site/assets/css/style.css`.
- A marca e o retrato ficam em `site/assets/img/marca/`.
- Edite fotos, ordem e legendas em `gallery.tsx`. Cada foto usa `<id>.webp` e `<id>-mini.webp` em `site/assets/img/galeria/`.
- Em `site/assets/img/fotos/`, os originais estão separados em `institucionais`, `retratos`, `semana-juridica` e `instagram`. Guarde em `reserva` os pares WebP retirados da galeria. O build copia para publicação todos os arquivos de `galeria`.
- O componente React em `components/ui/cards.tsx` gera o trecho entre os marcadores da galeria. Os estilos ficam em `styles/gallery.css` e a navegação em `site/assets/js/main.js`. O Tailwind CSS 4 é usado sem Preflight para preservar os estilos gerais.
- Execute `npm run build` e mantenha o HTML e o CSS gerado em `site/assets/css/gallery.css` no controle de versão.

## Versões arquivadas

As versões anteriores estão em `arquivo/azul-acinzentado.html` e `arquivo/versao-3.html`, com seus próprios recursos. Para consultá-las, sirva a pasta `arquivo/` localmente. O build não altera essas páginas.
