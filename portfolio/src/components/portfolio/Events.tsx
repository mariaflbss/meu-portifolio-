import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";

import pydayPdf from "../../assets/documents/Certificado PyDay.pdf";
import scienceBusinessPdf from "../../assets/documents/Certificado Science & Business Connection.pdf";

type Event = {
  datePt: string;
  dateEn: string;
  title: string;
  org: string;
  typePt: string;
  typeEn: string;
  descriptionPt: string;
  descriptionEn: string;
  current?: boolean;
  certificate?: string;
};

const events: Event[] = [
  {
    datePt: "Nov 2026 — atual",
    dateEn: "Nov 2026 — present",
    title: "Student Builder Group Leader",
    org: "AWS",
    typePt: "Liderança Estudantil",
    typeEn: "Student Leadership",
    descriptionPt: "Organização e desenvolvimento da comunidade estudantil de tecnologia.",
    descriptionEn: "Community organization and initiatives for students in technology.",
    current: true,
  },
  {
    datePt: "Jul 2026 — atual",
    dateEn: "Jul 2026 — present",
    title: "Google Student Ambassador",
    org: "Google",
    typePt: "Programa Estudantil",
    typeEn: "Student Program",
    descriptionPt: "Participação em iniciativas e atividades voltadas à comunidade estudantil de tecnologia.",
    descriptionEn: "Participation in initiatives and activities for the student technology community.",
    current: true,
  },
  {
    datePt: "Ago 2026",
    dateEn: "Aug 2026",
    title: "Innovation Week 2026",
    org: "Parque de Inovação Tecnológica (PIT)",
    typePt: "Evento de Inovação",
    typeEn: "Innovation Event",
    descriptionPt: "Participação na 13ª Innovation Week, realizada no Parque de Inovação Tecnológica de São José dos Campos.",
    descriptionEn: "Participation in the 13th Innovation Week at the Technology Innovation Park in São José dos Campos.",
  },
  {
    datePt: "2026",
    dateEn: "2026",
    title: "Business Communication",
    org: "Centro Paula Souza",
    typePt: "Curso",
    typeEn: "Course",
    descriptionPt: "Curso complementar voltado à comunicação no contexto profissional e empresarial.",
    descriptionEn: "Additional course focused on communication in professional and business contexts.",
  },
  {
    datePt: "2026",
    dateEn: "2026",
    title: "Introduction to Information Security",
    org: "Centro Paula Souza",
    typePt: "Curso",
    typeEn: "Course",
    descriptionPt: "Curso introdutório sobre fundamentos de segurança da informação.",
    descriptionEn: "Introductory course covering information security fundamentals.",
  },
  {
    datePt: "2026",
    dateEn: "2026",
    title: "English for International Interviews and Recruitment Processes",
    org: "Centro Paula Souza",
    typePt: "Curso",
    typeEn: "Course",
    descriptionPt: "Curso voltado ao uso do inglês em entrevistas internacionais e processos de recrutamento.",
    descriptionEn: "Course focused on English for international interviews and recruitment processes.",
  },
  {
    datePt: "Mai 2026",
    dateEn: "May 2026",
    title: "Science & Business Connection",
    org: "Parque de Inovação Tecnológica (PIT)",
    typePt: "Programa de Inovação",
    typeEn: "Innovation Program",
    descriptionPt: "Participação em desafios que conectam ciência, tecnologia, mercado e empreendedorismo.",
    descriptionEn: "Participation in challenges connecting science, technology, the market, and entrepreneurship.",
    certificate: scienceBusinessPdf,
  },
  {
    datePt: "Set 2025",
    dateEn: "Sep 2025",
    title: "Python Day São José dos Campos",
    org: "Comunidade Python SJC e Vale do Paraíba",
    typePt: "Evento Técnico",
    typeEn: "Technical Event",
    descriptionPt: "Palestras e atividades técnicas sobre Python, projetos open source e tendências do setor.",
    descriptionEn: "Talks and technical activities about Python, open-source projects, and technology trends.",
    certificate: pydayPdf,
  },
  {
    datePt: "Nov 2025",
    dateEn: "Nov 2025",
    title: "Hackathon FATEC São José dos Campos",
    org: "FATEC Prof. Jessen Vidal",
    typePt: "Hackathon",
    typeEn: "Hackathon",
    descriptionPt: "Desenvolvimento de uma solução em equipe, aplicando programação, prototipação e resolução de problemas sob prazo limitado.",
    descriptionEn: "Team development of a solution using programming, prototyping, and problem-solving under a limited deadline.",
  },
  {
    datePt: "Out 2024",
    dateEn: "Oct 2024",
    title: "XVIII Encontro Latino-Americano de Iniciação Científica Júnior",
    org: "Universidade do Vale do Paraíba (UNIVAP)",
    typePt: "Evento Científico",
    typeEn: "Scientific Event",
    descriptionPt: "Apresentação do artigo científico 'Um estudo sobre a ferramenta Blockchain' e participação em discussões acadêmicas.",
    descriptionEn: "Presentation of the research article 'A Study of Blockchain Technology' and participation in academic discussions.",
  },
];

export function Events() {
  const { language } = useLanguage();
  const pt = language === "pt";

  return (
    <section id="eventos" className="border-y border-border bg-surface px-6 py-28 lg:py-32">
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

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={`${event.title}-${event.datePt}`}
              className={`group flex min-h-[250px] flex-col rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-elegant ${
                event.current ? "border-brand-accent/40 bg-background" : "border-border bg-background/60"
              }`}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <span className="text-xs font-semibold text-brand-silver">{pt ? event.datePt : event.dateEn}</span>
                {event.current && (
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-brand-accent">
                    {pt ? "Atual" : "Current"}
                  </span>
                )}
              </div>

              <div className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-accent">
                  {pt ? event.typePt : event.typeEn}
                </span>
                <h3 className="mt-2 font-display text-xl leading-snug text-foreground">{event.title}</h3>
                <p className="mt-1 text-xs font-medium text-muted-foreground">{event.org}</p>
              </div>

              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {pt ? event.descriptionPt : event.descriptionEn}
              </p>

              {event.certificate && (
                <a
                  href={event.certificate}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline"
                >
                  {pt ? "Abrir certificado" : "Open certificate"}
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
