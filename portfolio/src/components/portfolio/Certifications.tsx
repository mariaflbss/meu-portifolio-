import { useState } from "react";
import { Award, ExternalLink, X, Microscope, Code2, Lightbulb } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";

import inicAprovacaoPdf from "../../assets/documents/Certificado Aprovação INIC.pdf";
import inicApresentacaoPdf from "../../assets/documents/Certificado Apresentação INIC.pdf";
import escolaInovadoresPdf from "../../assets/documents/Certificado Escola de Inovadores.pdf";
import meninasProgramadorasPdf from "../../assets/documents/Certificado MP USP.pdf";

type CertCategory = "Pesquisa" | "Programação" | "Inovação";
type Cert = {
  titlePt: string;
  titleEn: string;
  issuerPt: string;
  issuerEn: string;
  year: string;
  hours: string;
  pdf: string;
  category: CertCategory;
};

const certs: Cert[] = [
  {
    titlePt: "Artigo Científico Aprovado para Publicação",
    titleEn: "Scientific Article Approved for Publication",
    issuerPt: "XVIII Encontro Latino-Americano de Iniciação Científica Júnior",
    issuerEn: "XVIII Latin American Junior Scientific Initiation Meeting",
    year: "2024",
    hours: "",
    pdf: inicAprovacaoPdf,
    category: "Pesquisa",
  },
  {
    titlePt: "Apresentação de Trabalho em Evento Científico",
    titleEn: "Research Presentation at a Scientific Event",
    issuerPt: "XVIII Encontro Latino-Americano de Iniciação Científica Júnior",
    issuerEn: "XVIII Latin American Junior Scientific Initiation Meeting",
    year: "2024",
    hours: "36h",
    pdf: inicApresentacaoPdf,
    category: "Pesquisa",
  },
  {
    titlePt: "Escola de Inovadores",
    titleEn: "Innovators School",
    issuerPt: "Centro Paula Souza",
    issuerEn: "Centro Paula Souza",
    year: "2025",
    hours: "40h",
    pdf: escolaInovadoresPdf,
    category: "Inovação",
  },
  {
    titlePt: "Meninas Programadoras",
    titleEn: "Meninas Programadoras",
    issuerPt: "Universidade de São Paulo (USP)",
    issuerEn: "University of São Paulo (USP)",
    year: "2024",
    hours: "48h",
    pdf: meninasProgramadorasPdf,
    category: "Programação",
  },
];

const categoryConfig: Record<CertCategory, { icon: React.ElementType; pt: string; en: string }> = {
  Pesquisa: { icon: Microscope, pt: "Pesquisa", en: "Research" },
  Programação: { icon: Code2, pt: "Programação", en: "Programming" },
  Inovação: { icon: Lightbulb, pt: "Inovação", en: "Innovation" },
};

export function Certifications() {
  const { language } = useLanguage();
  const pt = language === "pt";
  const [open, setOpen] = useState<Cert | null>(null);
  const ModalIcon = open ? categoryConfig[open.category].icon : Award;

  return (
    <section id="certificacoes" className="border-y border-border bg-surface px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker={pt ? "Credenciais" : "Credentials"}
          title={pt ? "Certificações" : "Certifications"}
          description={
            pt
              ? "Reconhecimentos formais obtidos em programas de formação, pesquisa e desenvolvimento."
              : "Formal recognitions earned through education, research, and development programs."
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certs.map((c) => {
            const Icon = categoryConfig[c.category].icon;
            return (
              <button key={c.titlePt} onClick={() => setOpen(c)} className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background text-left transition-all hover:-translate-y-1 hover:border-brand-accent/40 hover:shadow-elegant">
                <div className="relative grid aspect-[4/3] place-items-center overflow-hidden border-b border-border bg-gradient-to-br from-accent to-background">
                  <span className="absolute left-4 top-4 z-20 rounded-full border border-border bg-background/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {pt ? categoryConfig[c.category].pt : categoryConfig[c.category].en}
                  </span>
                  <div className="absolute inset-6 rounded-lg border border-border bg-background/70 backdrop-blur-sm" />
                  <div className="relative z-10 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground"><Icon className="size-6" /></div>
                  <span className="absolute bottom-4 right-4 font-display text-xs italic text-brand-silver">{c.year}</span>
                </div>
                <div className="p-6">
                  <h4 className="font-display text-lg leading-snug text-foreground">{pt ? c.titlePt : c.titleEn}</h4>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground">{pt ? c.issuerPt : c.issuerEn}</p>
                    <p className="font-mono text-[10px] tracking-wider text-brand-silver">{c.hours}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm animate-fade" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-background shadow-deep" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-border bg-background/80 backdrop-blur hover:bg-accent" aria-label={pt ? "Fechar" : "Close"}>
              <X className="size-4" />
            </button>
            <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-accent to-background">
              <div className="m-8 grid aspect-[4/3] w-full max-w-md place-items-center rounded-xl border border-border bg-background p-10 text-center shadow-elegant">
                <ModalIcon className="mx-auto size-12 text-brand-accent" />
                <span className="rounded-full border border-border px-3 py-1 text-xs font-medium">
                  {pt ? categoryConfig[open.category].pt : categoryConfig[open.category].en}
                </span>
                <h3 className="mt-6 font-display text-2xl">{pt ? open.titlePt : open.titleEn}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{pt ? open.issuerPt : open.issuerEn}</p>
                <p className="mt-1 font-mono text-xs text-brand-silver">{[open.year, open.hours].filter(Boolean).join(" · ")}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border p-6">
              <p className="text-sm text-muted-foreground">{pt ? "Certificado verificável" : "Verifiable certificate"}</p>
              <a href={open.pdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground hover:opacity-90">
                {pt ? "Abrir PDF" : "Open PDF"} <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
