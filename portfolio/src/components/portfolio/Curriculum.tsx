import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";

type Entry = {
  periodPt: string;
  periodEn: string;
  titlePt: string;
  titleEn: string;
  org: string;
  descriptionPt: string;
  descriptionEn: string;
  type: "formacao" | "experiência";
  current?: boolean;
};

const entries: Entry[] = [
  {
    periodPt: "2025 — 2027",
    periodEn: "2025 — 2027",
    titlePt: "Desenvolvimento de Software Multiplataforma",
    titleEn: "Multiplatform Software Development",
    org: "FATEC Jessen Vidal",
    descriptionPt: "Graduação focada em desenvolvimento web, engenharia de software e aplicações multiplataforma.",
    descriptionEn: "Undergraduate program focused on web development, software engineering, and multiplatform applications.",
    type: "formacao",
    current: true,
  },
  {
    periodPt: "Nov 2026 — atual",
    periodEn: "Nov 2026 — present",
    titlePt: "Líder do Student Builder Group",
    titleEn: "Student Builder Group Leader",
    org: "AWS",
    descriptionPt: "Liderança estudantil no Student Builder Group da AWS, com participação em comunidade, tecnologia e desenvolvimento de iniciativas para estudantes.",
    descriptionEn: "Student leadership in the AWS Student Builder Group, with involvement in community, technology, and initiatives for students.",
    type: "experiência",
    current: true,
  },
  {
    periodPt: "Jul 2026 — atual",
    periodEn: "Jul 2026 — present",
    titlePt: "Embaixadora Estudantil",
    titleEn: "Google Student Ambassador",
    org: "Google",
    descriptionPt: "Atuação como Embaixadora Estudantil da Google, participando de iniciativas e atividades voltadas à comunidade estudantil de tecnologia.",
    descriptionEn: "Student ambassador role focused on initiatives and activities for the student technology community.",
    type: "experiência",
    current: true,
  },
  {
    periodPt: "2026 — atual",
    periodEn: "2026 — present",
    titlePt: "Estagiária de Desenvolvimento de Software",
    titleEn: "Software Development Intern",
    org: "Ericsson",
    descriptionPt: "Atuação em desenvolvimento de software, com foco em tecnologias utilizadas no ambiente profissional e colaboração com equipes de desenvolvimento.",
    descriptionEn: "Software development experience focused on technologies used in a professional environment and collaboration with development teams.",
    type: "experiência",
    current: true,
  },
  {
    periodPt: "2022 — 2024",
    periodEn: "2022 — 2024",
    titlePt: "Técnico em Administração",
    titleEn: "Technical Degree in Administration",
    org: "Colégio Técnico Antônio Teixeira Fernandes",
    descriptionPt: "Formação em gestão de processos, planejamento estratégico, administração financeira, organização de equipes e comunicação corporativa.",
    descriptionEn: "Training in process management, strategic planning, financial administration, team organization, and corporate communication.",
    type: "formacao",
  },
  {
    periodPt: "Set 2024 — Jan 2025",
    periodEn: "Sep 2024 — Jan 2025",
    titlePt: "Estagiária Administrativa",
    titleEn: "Administrative Intern",
    org: "ASV Bom Humor",
    descriptionPt: "Atuação em processos administrativos, controle de estoque, logística, gestão de projetos, organização documental e suporte à coordenação de equipes e reuniões.",
    descriptionEn: "Experience in administrative processes, inventory control, logistics, project management, documentation, and support for team coordination and meetings.",
    type: "experiência",
  },
];

export function Curriculum() {
  const { language } = useLanguage();
  const pt = language === "pt";
  const typeLabel = pt
    ? { formacao: "Formação", experiência: "Experiência" }
    : { formacao: "Education", experiência: "Experience" };

  return (
    <section id="trajetoria" className="px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker={pt ? "Trajetória" : "Journey"}
          title={pt ? "Formação e trajetória profissional" : "Education and professional journey"}
          description={
            pt
              ? "Minha jornada acadêmica e experiências profissionais que contribuíram para minha formação como desenvolvedora."
              : "My academic journey and professional experiences that have contributed to my development as a software developer."
          }
        />
        <ol className="relative space-y-14 before:absolute before:left-[17px] before:top-2 before:bottom-0 before:w-px before:bg-border">
          {entries.map((e, i) => (
            <li key={i} className="relative pl-12">
              <span
                className={`absolute left-0 top-1 grid size-[35px] place-items-center rounded-full border-2 bg-background ${
                  e.current ? "border-brand-accent" : "border-border"
                }`}
              >
                <span className={`size-2 rounded-full ${e.current ? "bg-brand-accent" : "bg-border"}`} />
              </span>
              <div className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-8">
                <div className="pt-1">
                  <p className="text-sm font-medium text-brand-silver">{pt ? e.periodPt : e.periodEn}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">
                    {typeLabel[e.type]}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{pt ? e.titlePt : e.titleEn}</h3>
                  <p className="text-sm font-medium text-brand-accent">{e.org}</p>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {pt ? e.descriptionPt : e.descriptionEn}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
