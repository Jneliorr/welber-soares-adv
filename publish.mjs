import { cpSync } from "node:fs";

// Só as imagens preparadas para a página devem acompanhar o site público.
for (const path of [
  "index.html",
  "favicon.png",
  "assets/css",
  "assets/fonts",
  "assets/js",
  "assets/img/marca",
  "assets/img/galeria",
]) {
  cpSync(`site/${path}`, `dist/${path}`, { recursive: true });
}
