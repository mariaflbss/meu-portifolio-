import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/hooks/use-language";

export function Introduction() {
  const { language } = useLanguage();
  const pt = language === "pt";

  const interests = pt
    ? [
        "Desenvolvimento web",
        "Desenvolvimento front-end",
        "UX/UI",
        "Engenharia de Software",
        "Banco de Dados",
        "Metodologias Ágeis e Product Management",
      ]
    : [
        "Web development",
        "Front-end development",
        "UX/UI",
        "Software Engineering",
        "Databases",
        "Agile Methods and Product Management",
      ];

  return (
    <section id="intro" className="border-y border-border bg-surface px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker={pt ? "Apresentação" : "About"}
          title={pt ? "Sobre mim" : "About me"}
        />
        <div className="grid gap-16 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-foreground/85">
              {pt
                ? "Atualmente, sou estudante de Desenvolvimento de Software Multiplataforma na FATEC Jessen Vidal e estagiária de Desenvolvimento de Software na Ericsson. Sou formada como Técnica em Administração. Tenho interesse em desenvolvimento web e busco construir soluções que unam tecnologia, usabilidade e impacto real para os usuários."
                : "I am currently a Multiplatform Software Development student at FATEC Jessen Vidal and a Software Development intern at Ericsson. I also hold a technical degree in Administration. I am interested in web development and aim to build solutions that combine technology, usability, and real impact for users."}
            </p>
            <p className="text-lg leading-relaxed text-foreground/85">
              {pt
                ? "Ao longo da minha trajetória, participei de projetos acadêmicos, pesquisa científica e experiências profissionais que fortaleceram minhas habilidades técnicas e interpessoais. Também atuo como Embaixadora Estudantil da Google e Líder do Student Builder Group da AWS, ampliando minha experiência em tecnologia, comunidade e liderança."
                : "Throughout my journey, I have taken part in academic projects, scientific research, and professional experiences that strengthened my technical and interpersonal skills. I also serve as a Google Student Ambassador and AWS Student Builder Group Leader, expanding my experience in technology, community, and leadership."}
            </p>
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                {pt ? "Áreas de interesse" : "Areas of interest"}
              </p>
              <ul className="flex flex-wrap gap-2">
                {interests.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-8">
            <Block label={pt ? "Atuação atual" : "Current roles"}>
              {pt
                ? "Estagiária de Desenvolvimento de Software na Ericsson, Embaixadora Estudantil da Google e Líder do Student Builder Group da AWS."
                : "Software Development Intern at Ericsson, Google Student Ambassador, and AWS Student Builder Group Leader."}
            </Block>
            <Block label={pt ? "Áreas de interesse" : "Areas of interest"}>
              {pt
                ? "Desenvolvimento Full Stack, desenvolvimento web, UX/UI, engenharia de software e banco de dados."
                : "Full-stack development, web development, UX/UI, software engineering, and databases."}
            </Block>
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-brand-accent/30 pl-5">
      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">{label}</p>
      <p className="text-sm leading-relaxed text-foreground/80">{children}</p>
    </div>
  );
}
