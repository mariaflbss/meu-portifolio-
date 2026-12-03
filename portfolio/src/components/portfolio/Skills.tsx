import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";
import {
  SiTypescript,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiAngular,
  SiTailwindcss,
  SiNodedotjs,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiGit,
  SiGithub,
  SiDocker,
  SiFigma,
  SiJira,
} from "react-icons/si";
import { FaJava, FaCss3Alt } from "react-icons/fa";

const hard = [
  {
    pt: "Linguagens",
    en: "Languages",
    items: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
    ],
  },
  {
    pt: "Frameworks",
    en: "Frameworks",
    items: [
      { name: "React", icon: SiReact },
      { name: "Angular", icon: SiAngular },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Spring Boot", icon: SiSpringboot },
    ],
  },
  {
    pt: "Bancos de Dados",
    en: "Databases",
    items: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    pt: "Ferramentas",
    en: "Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Docker", icon: SiDocker },
      { name: "Figma", icon: SiFigma },
      { name: "Jira", icon: SiJira },
    ],
  },
];

const soft = [
  {
    pt: "Pensamento Estratégico",
    en: "Strategic Thinking",
    skillsPt: ["Pensamento Analítico", "Visão de Contexto", "Aprendizado Contínuo", "Visão Estratégica"],
    skillsEn: ["Analytical Thinking", "Context Awareness", "Continuous Learning", "Strategic Thinking"],
  },
  {
    pt: "Construção de Relacionamentos",
    en: "Relationship Building",
    skillsPt: ["Adaptabilidade", "Conexão com Pessoas", "Empatia", "Colaboração", "Relacionamento Interpessoal"],
    skillsEn: ["Adaptability", "Connecting with People", "Empathy", "Collaboration", "Interpersonal Skills"],
  },
  {
    pt: "Influência",
    en: "Influence",
    skillsPt: ["Proatividade", "Comunicação Clara"],
    skillsEn: ["Proactivity", "Clear Communication"],
  },
  {
    pt: "Execução",
    en: "Execution",
    skillsPt: ["Organização", "Consistência", "Disciplina", "Foco em Resultados", "Responsabilidade"],
    skillsEn: ["Organization", "Consistency", "Discipline", "Results Focus", "Accountability"],
  },
];

export function Skills() {
  const { language } = useLanguage();
  const pt = language === "pt";

  return (
    <section id="habilidades" className="border-y border-border bg-surface px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker={pt ? "Competências" : "Skills"}
          title={pt ? "Habilidades técnicas e humanas" : "Technical and interpersonal skills"}
          description={
            pt
              ? "Conhecimentos técnicos desenvolvidos na prática, combinados com competências comportamentais que sustentam colaboração e entrega."
              : "Technical knowledge developed through practice, combined with interpersonal skills that support collaboration and delivery."
          }
        />

        <div className="mb-20">
          <p className="mb-8 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent">{pt ? "Competências Técnicas" : "Hard Skills"}</p>
          <div className="grid gap-10 md:grid-cols-2">
            {hard.map((g) => (
              <div key={g.en}>
                <h4 className="mb-5 text-sm font-semibold text-foreground">{pt ? g.pt : g.en}</h4>
                <div className="flex flex-wrap gap-5">
                  {g.items.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div
                        key={s.name}
                        className="group relative flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-background transition-all hover:-translate-y-1 hover:border-brand-accent"
                      >
                        <Icon size={28} className="text-muted-foreground transition-colors group-hover:text-brand-accent" />
                        <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-3 py-1 text-xs font-medium text-background opacity-0 transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100">
                          {s.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-8 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-accent">{pt ? "Competências Comportamentais" : "Soft Skills"}</p>
          <div className="grid gap-8 md:grid-cols-2">
            {soft.map((s) => {
              const skills = pt ? s.skillsPt : s.skillsEn;
              return (
                <div key={s.en}>
                  <h4 className="mb-4 text-sm font-semibold text-foreground">{pt ? s.pt : s.en}</h4>
                  <div className="flex flex-wrap gap-3">
                    {skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-all hover:border-brand-accent hover:text-brand-accent">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
