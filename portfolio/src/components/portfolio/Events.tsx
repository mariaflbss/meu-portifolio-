import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";

import pydayPdf from "../../assets/documents/Certificado PyDay.pdf";
import scienceBusinessPdf from "../../assets/documents/Certificado Science & Business Connection.pdf";

type Event = {
  id: string;
  year: number;
  datePt: string;
  dateEn: string;
  monthPt?: string;
  monthEn?: string;
  titlePt: string;
  titleEn: string;
  orgPt: string;
  orgEn: string;
  typePt: string;
  typeEn: string;
  descriptionPt: string;
  descriptionEn: string;
  current?: boolean;
  certificate?: string;
};

// Ordem de exibição: atuais primeiro; depois, do mais recente para o mais antigo dentro de cada ano.
const events: Event[] = [
  {
    id: "aws-student-builder",
    year: 2026,
    datePt: "Nov 2026 — atual",
    dateEn: "Nov 2026 — present",
    titlePt: "Líder do Student Builder Group",
    titleEn: "Student Builder Group Leader",
    orgPt: "AWS",
    orgEn: "AWS",
    typePt: "Liderança Estudantil",
    typeEn: "Student Leadership",
    descriptionPt: "Organização e desenvolvimento da comunidade estudantil de tecnologia.",
    descriptionEn: "Community organization and initiatives for students in technology.",
    current: true,
  },
  {
    id: "google-student-ambassador",
    year: 2026,
    datePt: "Jul 2026 — atual",
    dateEn: "Jul 2026 — present",
    titlePt: "Embaixadora Estudantil",
    titleEn: "Google Student Ambassador",
    orgPt: "Google",
    orgEn: "Google",
    typePt: "Programa Estudantil",
    typeEn: "Student Program",
    descriptionPt: "Participação em iniciativas e atividades voltadas à comunidade estudantil de tecnologia.",
    descriptionEn: "Participation in initiatives and activities for the student technology community.",
    current: true,
  },
  {
    id: "innovation-week",
    year: 2026,
    datePt: "Ago 2026",
    dateEn: "Aug 2026",
    monthPt: "Ago",
    monthEn: "Aug",
    titlePt: "Innovation Week 2026",
    titleEn: "Innovation Week 2026",
    orgPt: "Parque de Inovação Tecnológica (PIT)",
    orgEn: "Technology Innovation Park (PIT)",
    typePt: "Evento de Inovação",
    typeEn: "Innovation Event",
    descriptionPt: "Participação na 13ª Innovation Week, realizada no Parque de Inovação Tecnológica de São José dos Campos.",
    descriptionEn: "Participation in the 13th Innovation Week at the Technology Innovation Park in São José dos Campos.",
  },
  {
    id: "science-business-connection",
    year: 2026,
    datePt: "Mai 2026",
    dateEn: "May 2026",
    monthPt: "Mai",
    monthEn: "May",
    titlePt: "Science & Business Connection",
    titleEn: "Science & Business Connection",
    orgPt: "Parque de Inovação Tecnológica (PIT)",
    orgEn: "Technology Innovation Park (PIT)",
    typePt: "Programa de Inovação",
    typeEn: "Innovation Program",
    descriptionPt: "Participação em desafios que conectam ciência, tecnologia, mercado e empreendedorismo.",
    descriptionEn: "Participation in challenges connecting science, technology, the market, and entrepreneurship.",
    certificate: scienceBusinessPdf,
  },
  {
    id: "business-communication",
    year: 2026,
    datePt: "2026",
    dateEn: "2026",
    titlePt: "Comunicação Empresarial",
    titleEn: "Business Communication",
    orgPt: "Centro Paula Souza",
    orgEn: "Centro Paula Souza",
    typePt: "Curso",
    typeEn: "Course",
    descriptionPt: "Curso complementar voltado à comunicação no contexto profissional e empresarial.",
    descriptionEn: "Additional course focused on communication in professional and business contexts.",
  },
  {
    id: "information-security",
    year: 2026,
    datePt: "2026",
    dateEn: "2026",
    titlePt: "Introdução à Segurança da Informação",
    titleEn: "Introduction to Information Security",
    orgPt: "Centro Paula Souza",
    orgEn: "Centro Paula Souza",
    typePt: "Curso",
    typeEn: "Course",
    descriptionPt: "Curso introdutório sobre fundamentos de segurança da informação.",
    descriptionEn: "Introductory course covering information security fundamentals.",
  },
  {
    id: "english-interviews",
    year: 2026,
    datePt: "2026",
    dateEn: "2026",
    titlePt: "Inglês para Entrevistas Internacionais e Processos Seletivos",
    titleEn: "English for International Interviews and Recruitment Processes",
    orgPt: "Centro Paula Souza",
    orgEn: "Centro Paula Souza",
    typePt: "Curso",
    typeEn: "Course",
    descriptionPt: "Curso voltado ao uso do inglês em entrevistas internacionais e processos de recrutamento.",
    descriptionEn: "Course focused on English for international interviews and recruitment processes.",
  },
  {
    id: "hackathon-fatec",
    year: 2025,
    datePt: "Nov 2025",
    dateEn: "Nov 2025",
    monthPt: "Nov",
    monthEn: "Nov",
    titlePt: "Hackathon FATEC São José dos Campos",
    titleEn: "FATEC São José dos Campos Hackathon",
    orgPt: "FATEC Prof. Jessen Vidal",
    orgEn: "FATEC Prof. Jessen Vidal",
    typePt: "Hackathon",
    typeEn: "Hackathon",
    descriptionPt: "Desenvolvimento de uma solução em equipe, aplicando programação, prototipação e resolução de problemas sob prazo limitado.",
    descriptionEn: "Team development of a solution using programming, prototyping, and problem-solving under a limited deadline.",
  },
  {
    id: "python-day",
    year: 2025,
    datePt: "Set 2025",
    dateEn: "Sep 2025",
    monthPt: "Set",
    monthEn: "Sep",
    titlePt: "Python Day São José dos Campos",
    titleEn: "Python Day São José dos Campos",
    orgPt: "Comunidade Python SJC e Vale do Paraíba",
    orgEn: "Python SJC and Vale do Paraíba Community",
    typePt: "Evento Técnico",
    typeEn: "Technical Event",
    descriptionPt: "Palestras e atividades técnicas sobre Python, projetos open source e tendências do setor.",
    descriptionEn: "Talks and technical activities about Python, open-source projects, and technology trends.",
    certificate: pydayPdf,
  },
  {
    id: "inic-univap",
    year: 2024,
    datePt: "Out 2024",
    dateEn: "Oct 2024",
    monthPt: "Out",
    monthEn: "Oct",
    titlePt: "XVIII Encontro Latino-Americano de Iniciação Científica Júnior",
    titleEn: "XVIII Latin American Junior Scientific Initiation Meeting",
    orgPt: "Universidade do Vale do Paraíba (UNIVAP)",
    orgEn: "University of Vale do Paraíba (UNIVAP)",
    typePt: "Evento Científico",
    typeEn: "Scientific Event",
    descriptionPt: "Apresentação do artigo científico 'Um estudo sobre a ferramenta Blockchain' e participação em discussões acadêmicas.",
    descriptionEn: "Presentation of the research article 'A Study of Blockchain Technology' and participation in academic discussions.",
  },
];

export function Events() {
  const { language } = useLanguage();
  const pt = language === "pt";

  const current = events.filter((e) => e.current);
  const past = events.filter((e) => !e.current);
  const years = Array.from(new Set(past.map((e) => e.year))).sort((a, b) => b - a);

  return (
    <section id="eventos" className="px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker={pt ? "Vivência" : "Experience"}
          title={pt ? "Eventos e atividades" : "Events and activities"}
          description={
            pt
              ? "Participações, cursos e experiências que complementam minha formação acadêmica e profissional."
              : "Events, courses, and experiences that complement my academic and professional development."
          }
        />

        {/* Atuação atual */}
        <div className="mb-20">
          <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent">
            {pt ? "Em andamento" : "Ongoing"}
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {current.map((e) => (
              <article
                key={e.id}
                className="flex flex-col rounded-2xl border border-brand-accent/30 bg-surface p-7 shadow-elegant"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-accent">
                    {pt ? e.typePt : e.typeEn}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-brand-silver">
                    <span className="size-1.5 rounded-full bg-brand-accent" aria-hidden />
                    {pt ? e.datePt : e.dateEn}
                  </span>
                </div>
                <h3 className="font-display text-xl leading-snug text-foreground">{pt ? e.titlePt : e.titleEn}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{pt ? e.orgPt : e.orgEn}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {pt ? e.descriptionPt : e.descriptionEn}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Histórico por ano */}
        <div className="space-y-14">
          {years.map((year) => (
            <div key={year} className="grid gap-5 md:grid-cols-[120px_1fr] md:gap-10">
              <h3 className="font-display text-2xl text-brand-silver md:sticky md:top-28 md:self-start">{year}</h3>
              <ul className="divide-y divide-border border-y border-border">
                {past
                  .filter((e) => e.year === year)
                  .map((e) => (
                    <EventRow key={e.id} event={e} pt={pt} />
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventRow({ event: e, pt }: { event: Event; pt: boolean }) {
  const [open, setOpen] = useState(false);
  const panelId = `event-${e.id}`;

  return (
    <li>
      <div className="flex items-start gap-3 py-5 sm:gap-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex min-w-0 flex-1 items-start gap-4 text-left"
        >
          <span className="w-9 shrink-0 pt-[3px] text-xs font-semibold uppercase tracking-wider text-brand-silver">
            {(pt ? e.monthPt : e.monthEn) ?? "—"}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-brand-accent">
              {pt ? e.typePt : e.typeEn}
            </span>
            <span className="mt-1 block font-medium leading-snug text-foreground transition-colors group-hover:text-brand-accent">
              {pt ? e.titlePt : e.titleEn}
            </span>
            <span className="mt-0.5 block text-sm text-muted-foreground">{pt ? e.orgPt : e.orgEn}</span>
          </span>
        </button>

        {e.certificate && (
          <a
            href={e.certificate}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-3 py-1 text-[11px] font-semibold text-brand-accent transition-colors hover:border-brand-accent"
          >
            {pt ? "Certificado" : "Certificate"}
            <ArrowUpRight className="size-3" />
          </a>
        )}

        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => setOpen((v) => !v)}
          className="group mt-0.5 grid size-6 shrink-0 place-items-center text-brand-silver hover:text-brand-accent"
        >
          <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-5 pl-[52px] text-sm leading-relaxed text-muted-foreground">
            {pt ? e.descriptionPt : e.descriptionEn}
          </p>
        </div>
      </div>
    </li>
  );
}
