import { readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import HoverRevealCards, { type CardItem } from "@/components/ui/cards";

const items: CardItem[] = [
  {
    id: "mocao",
    imageClassName: "object-top",
    title: "Moção Honrosa",
    subtitle: "Câmara de Vereadores de Niterói",
    imageUrl: "assets/img/mocao-honrosa.jpg",
    alt: "Welber Soares segura o certificado da moção, ao lado de outras pessoas no plenário.",
  },
  {
    id: "posse",
    imageClassName: "object-[33%_center]",
    title: "Posse na Comissão de Processo e Direito Penal",
    subtitle: "OAB/RJ · 25ª Subseção de Itaboraí",
    imageUrl: "assets/img/posse-comissao-penal.jpg",
    alt: "Welber Soares posa com um grupo diante da identificação da 25ª Subseção de Itaboraí da OAB/RJ.",
  },
  {
    id: "anacrim",
    imageClassName: "object-[48%_65%]",
    title: "Associação à Anacrim",
    subtitle: "Advocacia criminal",
    imageUrl: "assets/img/associacao-anacrim.jpg",
    alt: "Welber Soares segura um certificado da Anacrim em uma foto de grupo.",
  },
];

const gallery = renderToStaticMarkup(
  <HoverRevealCards
    items={items}
    cardClassName="max-lg:min-h-[max(20rem,58vw)] lg:min-h-[clamp(17rem,25vw,21rem)]"
    className="mt-[clamp(24px,5vw,54px)] md:grid-cols-1 lg:grid-cols-[1fr_1.45fr_1fr]"
  />,
);

const path = "site/index.html";
const html = readFileSync(path, "utf8");
const region = /<!-- gallery:start -->[\s\S]*?<!-- gallery:end -->/;
if (!region.test(html)) throw new Error("Marcadores da galeria ausentes.");

const page = html.replace(region, () =>
  `<!-- gallery:start -->\n        ${gallery}\n        <!-- gallery:end -->`,
);
writeFileSync(path, page);

const previous = page
  .replace("<body>", '<body class="navy">')
  .replace('name="theme-color" content="#303e4a"', 'name="theme-color" content="#0f1c2e"')
  .replaceAll('class="section light"', 'class="section"');
if (!previous.includes('<body class="navy">')) throw new Error("Tema escuro ausente.");
writeFileSync("site/fundo-anterior.html", previous);
