import { readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import PhotoGallery, { type CardItem } from "@/components/ui/cards";

const items: CardItem[] = [
  {
    id: "posse-comissao-penal",
    wide: true,
    title: "Posse na Comissão de Processo e Direito Penal",
    subtitle: "OAB/RJ · 25ª Subseção de Itaboraí",
    alt: "Welber Soares com os integrantes da comissão diante da identificação da OAB de Itaboraí.",
  },
  {
    id: "auditorio",
    wide: true,
    title: "Semana Jurídica",
    subtitle: "UCAM · Araruama",
    alt: "Welber Soares e outros participantes com certificados diante da plateia no auditório.",
  },
  {
    id: "mocao-honrosa",
    title: "Moção Honrosa",
    subtitle: "Câmara de Vereadores de Niterói",
    alt: "Welber Soares exibe a Moção Honrosa ao lado de três pessoas na Câmara de Niterói.",
  },
  {
    id: "conversa",
    title: "Roda de conversa",
    subtitle: "Semana Jurídica",
    alt: "Welber fala ao público ao lado da mesa de convidados.",
  },
  {
    id: "associacao-anacrim",
    title: "Associação à Anacrim",
    subtitle: "Advocacia criminal",
    alt: "Welber Soares segura o certificado da Anacrim em uma foto de grupo.",
  },
  {
    id: "escritorio",
    title: "Retrato profissional",
    subtitle: "Welber Soares",
    alt: "Welber Soares de terno azul-marinho e braços cruzados diante de uma estante de livros jurídicos.",
  },
  {
    id: "atendimento",
    title: "Escuta e orientação",
    subtitle: "Atendimento jurídico",
    alt: "Welber Soares sentado à mesa diante de uma estante de livros jurídicos.",
  },
  {
    id: "anotacoes",
    title: "Estudo e preparação",
    subtitle: "Atuação diária",
    alt: "Welber Soares faz anotações em um caderno sentado em uma poltrona de escritório.",
  },
];

const gallery = renderToStaticMarkup(<PhotoGallery items={items} />);
const path = "site/index.html";
const html = readFileSync(path, "utf8");
const region = /<!-- gallery:start -->[\s\S]*?<!-- gallery:end -->/;
if (!region.test(html)) throw new Error("Marcadores da galeria ausentes.");

writeFileSync(path, html.replace(region, () =>
  `<!-- gallery:start -->\n        ${gallery}\n        <!-- gallery:end -->`,
));
