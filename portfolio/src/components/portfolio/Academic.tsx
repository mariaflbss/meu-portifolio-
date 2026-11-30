import { ArrowUpRight, BookOpen, FileText, Search } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";

import tccPdf from "../../assets/documents/Trabalho de Conclusão.pdf";
import artigoPdf from "../../assets/documents/Iniciação Científica.pdf";
import pesquisaPdf from "../../assets/documents/Trabalho Final de Módulo 2EM Guia Inclusivo.pdf";

type Item = {
  type: "TCC" | "Artigo Científico" | "Pesquisa";
  titlePt: string;
  titleEn: string;
  metaPt: string;
  metaEn: string;
  excerptPt: string;
  excerptEn: string;
  link: string;
};

const items: Item[] = [
  {
    type: "TCC",
    titlePt: "Um estudo da ferramenta Blockchain juntamente com a Internet das coisas",
    titleEn: "A Study of Blockchain Technology Combined with the Internet of Things",
    metaPt: "2024 · Trabalho de Conclusão de Curso",
    metaEn: "2024 · Undergraduate Final Project",
    excerptPt: "O estudo busca ampliar o entendimento sobre como a combinação dessas tecnologias pode impactar o meio digital, contribuindo para o aprimoramento das práticas de gerenciamento e tratamento de dados.",
    excerptEn: "The study explores how combining these technologies can impact the digital environment and improve data management and processing practices.",
    link: tccPdf,
  },
  {
    type: "Artigo Científico",
    titlePt: "Um estudo sobre a ferramenta blockchain",
    titleEn: "A Study of Blockchain Technology",
    metaPt: "2024 · Encontro Latino-Americano de Iniciação Científica Júnior",
    metaEn: "2024 · Latin American Junior Scientific Initiation Meeting",
    excerptPt: "O artigo analisa a estrutura e o funcionamento da tecnologia Blockchain, suas principais vantagens, aplicações e limitações.",
    excerptEn: "The article analyzes the structure and operation of Blockchain technology, including its main advantages, applications, and limitations.",
    link: artigoPdf,
  },
  {
    type: "Pesquisa",
    titlePt: "Acessibilidade no Transporte Público para Pessoas com Deficiência",
    titleEn: "Accessibility in Public Transportation for People with Disabilities",
    metaPt: "2023 · Trabalho Final de Módulo",
    metaEn: "2023 · Final Module Project",
    excerptPt: "O estudo investiga uma solução de acessibilidade destinada a auxiliar pessoas com deficiência visual ou cognitiva na utilização do transporte público de forma mais autônoma e segura.",
    excerptEn: "The study investigates an accessibility solution to help people with visual or cognitive disabilities use public transportation more independently and safely.",
    link: pesquisaPdf,
  },
];

const icons: Record<Item["type"], React.ElementType> = {
  TCC: BookOpen,
  "Artigo Científico": FileText,
  Pesquisa: Search,
};

export function Academic() {
  const { language } = useLanguage();
  const pt = language === "pt";

  return (
    <section id="academico" className="px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker={pt ? "Pesquisa e Desenvolvimento" : "Research and Development"}
          title={pt ? "Trabalhos acadêmicos" : "Academic work"}
          description={
            pt
              ? "Trabalhos de conclusão, artigos e projetos de pesquisa que documentam minha trajetória acadêmica."
              : "Final projects, articles, and research work documenting my academic journey."
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => {
            const Icon = icons[it.type];
            return (
              <article key={it.titlePt} className="group flex flex-col rounded-2xl border border-border bg-surface p-8 transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid size-10 place-items-center rounded-lg bg-accent text-brand-accent"><Icon className="size-5" /></div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-silver">
                    {pt ? it.type : it.type === "TCC" ? "Final Project" : it.type === "Artigo Científico" ? "Research Article" : "Research"}
                  </span>
                </div>
                <h4 className="mb-2 font-display text-lg leading-snug text-foreground">{pt ? it.titlePt : it.titleEn}</h4>
                <p className="mb-5 text-xs italic text-brand-silver">{pt ? it.metaPt : it.metaEn}</p>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{pt ? it.excerptPt : it.excerptEn}</p>
                <a href={it.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-accent transition-all group-hover:gap-3">
                  {pt ? "Ver documento" : "View document"}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
