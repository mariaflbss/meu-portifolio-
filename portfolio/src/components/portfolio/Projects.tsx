import { useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import guiaMobi from "../../assets/images/guiamobi.png";
import dataPanic from "../../assets/images/data-panic.png";
import apiCrows from "../../assets/images/api-crows-1sem.png";
import apiKingfisher from "../../assets/images/api-kingfisher-2sem.png";
import apiJavatheHutt from "../../assets/images/api-javathehutt-3sem.png";
import agenteFilmes from "../../assets/images/data-agent-filmes.png";
import embaixadoresGoogle from "../../assets/images/embaixadores-google.png";
import sistemaAtlantis from "../../assets/images/sistema-gestao-atlantis.png";
import { useLanguage } from "@/hooks/use-language";

type Localized = { pt: string; en: string };

type Project = {
  id: string;
  name: Localized;
  category: Localized;
  cover?: string;
  description: Localized;
  problem: Localized;
  solution: Localized;
  methodology: Localized;
  results: { pt: string[]; en: string[] };
  tech: string[];
  repo: string;
  liveUrl?: string;
  gallery: string[];
};

const same = (text: string): Localized => ({ pt: text, en: text });

const projects: Project[] = [
  {
    id: "guiamobi",
    name: same("GuiaMobi Acessível"),
    category: { pt: "Projeto de Desenvolvimento | Mobilidade e Acessibilidade", en: "Development Project | Mobility and Accessibility" },
    cover: guiaMobi,
    description: {
      pt: "Aplicativo de transporte público acessível voltado à autonomia de pessoas com deficiência visual.",
      en: "Accessible public transportation app focused on the autonomy of people with visual disabilities.",
    },
    problem: {
      pt: "Facilitar o acesso a informações e recursos de mobilidade urbana de forma mais acessível durante a viagem.",
      en: "Make urban mobility information and resources more accessible and easier to use during a trip.",
    },
    solution: {
      pt: "Foi desenvolvido um aplicativo com acompanhamento de viagem, recursos de acessibilidade, notificações e interação por voz, integrado a uma API.",
      en: "A mobile app was developed with trip tracking, accessibility features, notifications, and voice interaction, integrated with an API.",
    },
    methodology: {
      pt: "Desenvolvimento incremental com histórias de usuário e integração entre aplicativo mobile e API.",
      en: "Incremental development using user stories and integration between the mobile application and API.",
    },
    results: {
      pt: ["Aplicativo mobile para acompanhamento de viagens.", "Recursos de acessibilidade e interação por voz.", "Integração com API para suporte às funcionalidades."],
      en: ["Mobile app for trip tracking.", "Accessibility and voice interaction features.", "API integration supporting the application."],
    },
    tech: ["React Native", "TypeScript", "Expo", "Node.js", "API REST"],
    repo: "https://github.com/mariaflbss/guiamobi/tree/main",
    gallery: [guiaMobi],
  },
  {
    id: "data-panic",
    name: same("Plataforma de monitoramento de desastres naturais - Kernel Panic"),
    category: { pt: "Aprendizagem por Projeto Integrado | 4º Semestre", en: "Integrated Project Learning | 4th Semester" },
    cover: dataPanic,
    description: {
      pt: "API de monitoramento de desastres naturais, desenvolvida para integrar dados de estações de monitoramento e apoiar o acompanhamento operacional do sistema.",
      en: "Natural disaster monitoring API designed to integrate monitoring-station data and support operational tracking of the system.",
    },
    problem: {
      pt: "Centralizar e acompanhar informações provenientes de estações de monitoramento para apoiar a identificação e o acompanhamento de situações de risco.",
      en: "Centralize and track information from monitoring stations to support the identification and monitoring of risk situations.",
    },
    solution: {
      pt: "Foi desenvolvida uma API com persistência de dados e recursos para disponibilidade, ingestão e acompanhamento das informações das estações.",
      en: "An API was developed with data persistence and resources for availability, ingestion, and monitoring of station information.",
    },
    methodology: {
      pt: "Desenvolvimento em equipe utilizando práticas ágeis, sprints e integração entre aplicação, API, banco de dados e infraestrutura.",
      en: "Team development using agile practices, sprints, and integration between the application, API, database, and infrastructure.",
    },
    results: {
      pt: ["Desenvolvimento de uma API para monitoramento.", "Integração com PostgreSQL.", "Recursos para disponibilidade, ingestão e acompanhamento de dados.", "Aplicação de práticas de desenvolvimento e DevOps."],
      en: ["Monitoring API development.", "PostgreSQL database integration.", "Resources for availability, ingestion, and data tracking.", "Application of development and DevOps practices."],
    },
    tech: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Prometheus", "Grafana"],
    repo: "https://github.com/Kernel-Panic-FatecSjc/KP-4DSM-API",
    gallery: [dataPanic],
  },
  {
    id: "portfolio-google",
    name: { pt: "Portfólio — Embaixadora Estudantil da Google", en: "Portfolio — Google Student Ambassador" },
    category: { pt: "Atuação Estudantil | Google", en: "Student Role | Google" },
    cover: embaixadoresGoogle,
    description: {
      pt: "Espaço dedicado à minha atuação como Embaixadora Estudantil da Google, reunindo iniciativas, atividades e experiências desenvolvidas no programa.",
      en: "A portfolio space dedicated to my work as a Google Student Ambassador, bringing together initiatives, activities, and experiences from the program.",
    },
    problem: {
      pt: "Organizar e apresentar de forma clara as atividades e experiências relacionadas à atuação como Embaixadora Estudantil da Google.",
      en: "Present the activities and experiences related to my Google Student Ambassador role in a clear and organized way.",
    },
    solution: {
      pt: "Uma página dedicada à atuação no programa, com espaço para registrar iniciativas, participações e resultados.",
      en: "A dedicated portfolio page to document initiatives, participation, and results from the program.",
    },
    methodology: {
      pt: "Organização das atividades por iniciativa e experiência, com atualização contínua conforme novas ações forem realizadas.",
      en: "Activities are organized by initiative and experience, with continuous updates as new actions take place.",
    },
    results: {
      pt: ["Registro da atuação como Embaixadora Estudantil da Google.", "Organização das iniciativas e atividades do programa."],
      en: ["Documentation of my Google Student Ambassador role.", "Organization of program initiatives and activities."],
    },
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repo: "https://github.com/mariaflbss/gemini-study-guide",
    liveUrl: "https://gemini-study-guide.vercel.app/",
    gallery: [],
  },
  {
    id: "crows",
    name: { pt: "Visualização de Dados de Importação e Exportação — Crows", en: "Import and Export Data Visualization — Crows" },
    category: { pt: "Aprendizagem por Projeto Integrado | 1º Semestre", en: "Integrated Project Learning | 1st Semester" },
    cover: apiCrows,
    description: {
      pt: "Plataforma web desenvolvida para análise do desempenho dos municípios do estado de São Paulo no comércio exterior utilizando dados abertos.",
      en: "Web platform developed to analyze the performance of municipalities in São Paulo's foreign trade using open data.",
    },
    problem: {
      pt: "A dificuldade de visualizar e interpretar dados de comércio exterior dos municípios paulistas dificultava a identificação de oportunidades e tendências.",
      en: "The difficulty of visualizing and interpreting foreign-trade data made it harder to identify opportunities and regional trends.",
    },
    solution: {
      pt: "Foi desenvolvida uma plataforma para organizar e apresentar informações sobre o desempenho dos municípios no mercado internacional.",
      en: "A platform was developed to organize and present information about municipalities' performance in the international market.",
    },
    methodology: {
      pt: "Desenvolvimento com Scrum, divisão em sprints, organização de backlog e acompanhamento contínuo das entregas.",
      en: "Development with Scrum, sprint-based work, backlog organization, and continuous delivery tracking.",
    },
    results: {
      pt: ["Aplicação web utilizando Flask.", "Uso de dados abertos para análise de informações.", "Aplicação de metodologia ágil.", "Desenvolvimento colaborativo e acompanhamento de entregas."],
      en: ["Web application using Flask.", "Open-data analysis solution.", "Application of agile methods.", "Collaborative development and delivery tracking."],
    },
    tech: ["Python", "Flask", "GitHub", "HTML5", "CSS3", "Plotly", "Google Colab", "Figma", "Jira", "Git"],
    repo: "https://github.com/fatec-api/api-crows",
    gallery: [apiCrows],
  },
  {
    id: "kingfisher",
    name: { pt: "Plataforma de Gestão Integrada — Kingfisher", en: "Integrated Management Platform — Kingfisher" },
    category: { pt: "Aprendizagem por Projeto Integrado | 2º Semestre", en: "Integrated Project Learning | 2nd Semester" },
    cover: apiKingfisher,
    description: {
      pt: "Plataforma de gestão integrada desenvolvida para centralizar processos administrativos, comerciais e operacionais da empresa NeweLog.",
      en: "Integrated management platform developed to centralize NeweLog's administrative, commercial, and operational processes.",
    },
    problem: {
      pt: "O uso de diferentes ferramentas causava fragmentação de informações, retrabalho, inconsistência de dados e dificuldade na análise dos resultados.",
      en: "The use of multiple tools caused fragmented information, rework, inconsistent data, and difficulty analyzing results.",
    },
    solution: {
      pt: "Foi desenvolvida uma plataforma web integrada para unificar os processos da empresa e melhorar o controle das atividades e informações.",
      en: "An integrated web platform was developed to unify company processes and improve control over activities and information.",
    },
    methodology: {
      pt: "Desenvolvimento com Scrum, backlog, planejamento de entregas, desenvolvimento incremental e acompanhamento junto ao cliente.",
      en: "Development with Scrum, backlog management, delivery planning, incremental development, and continuous client feedback.",
    },
    results: {
      pt: ["Aplicação web para gestão integrada de processos.", "Centralização de informações administrativas, comerciais e operacionais.", "Aplicação de conceitos de front-end e banco de dados.", "Participação em todas as etapas do ciclo de desenvolvimento."],
      en: ["Web application for integrated process management.", "Centralized administrative, commercial, and operational information.", "Application of front-end and database concepts.", "Participation across the software development lifecycle."],
    },
    tech: ["TypeScript", "React", "JavaScript", "Tailwind CSS", "MySQL", "Git", "GitHub", "Figma", "Vertabelo"],
    repo: "https://github.com/fatec-api/kingfisher-fatec-api",
    gallery: [apiKingfisher],
  },
  {
    id: "java-the-hutt",
    name: { pt: "Controle de Apontamento de Horas — Java The Hutt", en: "Time Tracking Control — Java The Hutt" },
    category: { pt: "Aprendizagem por Projeto Integrado | 3º Semestre", en: "Integrated Project Learning | 3rd Semester" },
    cover: apiJavatheHutt,
    description: {
      pt: "Sistema web desenvolvido para a GSW para centralizar o controle de horas e gerar maior visibilidade sobre produtividade, custos e desempenho das equipes.",
      en: "Web system developed for GSW to centralize time tracking and provide greater visibility into team productivity, costs, and performance.",
    },
    problem: {
      pt: "O sistema anterior era obsoleto, apresentava lentidão, falhas de integração e não oferecia indicadores adequados para análise.",
      en: "The previous system was outdated, with performance and integration issues and insufficient indicators for analysis.",
    },
    solution: {
      pt: "Foi desenvolvida uma aplicação web para centralizar registros de horas, analisar projetos e gerar indicadores de produtividade, custos e eficiência.",
      en: "A web application was developed to centralize time records, analyze projects, and generate productivity, cost, and efficiency indicators.",
    },
    methodology: {
      pt: "Projeto desenvolvido com Scrum, backlog, critérios de entrega, planejamento de sprints e acompanhamento contínuo das necessidades do cliente.",
      en: "The project used Scrum, backlog management, delivery criteria, sprint planning, and continuous client feedback.",
    },
    results: {
      pt: ["Arquitetura baseada em microserviços.", "APIs REST para comunicação entre sistemas.", "Funcionalidades para análise de apontamentos, custos e produtividade.", "Integração entre frontend, backend e banco de dados."],
      en: ["Microservices-based architecture.", "REST APIs for system communication.", "Time, cost, and productivity analysis features.", "Frontend, backend, and database integration."],
    },
    tech: ["Java", "Spring Boot", "React", "TypeScript", "Tailwind CSS", "MySQL", "Docker", "Git", "GitHub", "Jira", "Insomnia"],
    repo: "https://github.com/fatec-api/java-the-hutt",
    gallery: [apiJavatheHutt],
  },
  {
    id: "agente-filmes",
    name: { pt: "Agente de IA para Análise de Filmes (2009–2019)", en: "AI Agent for Film Analysis (2009–2019)" },
    category: { pt: "Interação Humano Computador | Agentes de Dados", en: "Human-Computer Interaction | Data Agents" },
    cover: agenteFilmes,
    description: {
      pt: "Agente de dados conversacional capaz de responder perguntas em linguagem natural sobre filmes exibidos no Brasil entre 2009 e 2019.",
      en: "Conversational data agent capable of answering natural-language questions about films shown in Brazil from 2009 to 2019.",
    },
    problem: {
      pt: "A exploração de grandes volumes de dados cinematográficos normalmente exige conhecimento técnico em SQL e ferramentas de análise.",
      en: "Exploring large volumes of film data often requires technical knowledge of SQL and data-analysis tools.",
    },
    solution: {
      pt: "Foi desenvolvido um agente inteligente capaz de interpretar perguntas, consultar o banco de dados e retornar respostas contextualizadas.",
      en: "An intelligent agent was developed to interpret questions, query the database, and return contextualized answers.",
    },
    methodology: {
      pt: "Fluxo agentivo com planejamento, execução de ferramentas e síntese da resposta, incluindo geração de consultas SQL quando necessário.",
      en: "Agentic workflow with planning, tool execution, and response synthesis, including SQL query generation when needed.",
    },
    results: {
      pt: ["Agente conversacional orientado a dados.", "Integração com SQLite.", "Conversão de linguagem natural em consultas estruturadas.", "Aplicação de conceitos de IA Generativa e Agentic AI."],
      en: ["Data-oriented conversational agent.", "SQLite integration.", "Natural language converted into structured queries.", "Practical use of Generative AI and Agentic AI concepts."],
    },
    tech: ["Python", "SQLite", "OpenAI API", "Ollama", "KaggleHub", "Pandas", "Jupyter Notebook", "SQL", "Git", "GitHub"],
    repo: "https://github.com/mariaflbss/data-agent-filmes",
    gallery: [agenteFilmes],
  },
  {
    id: "atlantis",
    name: { pt: "Atlantis — Sistema de Gestão para Hotéis, Pousadas e Resorts", en: "Atlantis — Management System for Hotels, Inns, and Resorts" },
    category: { pt: "Técnicas de Programação II | Desenvolvimento Full Stack", en: "Programming Techniques II | Full-Stack Development" },
    cover: sistemaAtlantis,
    description: {
      pt: "Sistema de gestão hoteleira com frontend e backend separados, permitindo gerenciar clientes, acomodações, reservas e métricas operacionais.",
      en: "Hotel management system with separate frontend and backend layers for managing customers, accommodations, reservations, and operational metrics.",
    },
    problem: {
      pt: "Processos de hospedagem fragmentados dificultavam o gerenciamento centralizado de hóspedes, acomodações, reservas e indicadores.",
      en: "Fragmented hospitality processes made it difficult to centrally manage guests, accommodations, reservations, and metrics.",
    },
    solution: {
      pt: "Foi desenvolvido um sistema integrado com autenticação, gerenciamento de clientes, acomodações e reservas, além de dashboards com métricas em tempo real.",
      en: "An integrated system was developed with authentication, customer, accommodation, and reservation management, plus real-time dashboards.",
    },
    methodology: {
      pt: "Arquitetura cliente-servidor com React e TypeScript no frontend, Express no backend e SQLite para persistência.",
      en: "Client-server architecture using React and TypeScript on the frontend, Express on the backend, and SQLite for persistence.",
    },
    results: {
      pt: ["Autenticação integrada.", "CRUD para clientes e dependentes.", "CRUD para acomodações.", "Sistema de reservas.", "Dashboard com métricas operacionais.", "Integração REST entre React e Express."],
      en: ["Integrated authentication.", "CRUD for customers and dependents.", "CRUD for accommodations.", "Reservation management.", "Operational metrics dashboard.", "REST integration between React and Express."],
    },
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "REST API", "Fetch API", "CORS", "Git", "GitHub"],
    repo: "https://github.com/mariaflbss/AV5_tecprogII",
    gallery: [sistemaAtlantis],
  },
];

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const { language } = useLanguage();
  const pt = language === "pt";

  return (
    <section id="projetos" className="bg-primary px-6 py-28 text-primary-foreground lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-primary-foreground/60">
              {pt ? "Projetos" : "Projects"}
            </p>
            <h2 className="font-display text-4xl tracking-tight md:text-5xl">
              {pt ? "Projetos desenvolvidos" : "Selected projects"}
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => setOpen(p)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] bg-clip-padding text-left"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                {p.cover ? (
                  <img
                    src={p.cover}
                    alt={p.name[language]}
                    loading="lazy"
                    width={896}
                    height={672}
                    className="size-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-br from-brand-accent/30 via-black/30 to-black/70 p-8 text-center">
                    <span className="font-display text-3xl text-primary-foreground">{p.name[language]}</span>
                  </div>
                )}
              </div>
              <div className="space-y-4 p-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground/50">
                  {p.category[language]}
                </span>
                <h3 className="font-display text-2xl text-primary-foreground">{p.name[language]}</h3>
                <p className="text-sm leading-relaxed text-primary-foreground/60">{p.description[language]}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tech.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-primary-foreground/70">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-3 text-xs font-medium text-primary-foreground/80">
                  {pt ? "Ver mais sobre o projeto" : "View project details"}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && <ProjectModal project={open} language={language} onClose={() => setOpen(null)} />}
    </section>
  );
}

function ProjectModal({ project, language, onClose }: { project: Project; language: "pt" | "en"; onClose: () => void }) {
  const pt = language === "pt";

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm animate-fade" onClick={onClose}>
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-background text-foreground shadow-deep" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label={pt ? "Fechar" : "Close"} className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-border bg-background/80 backdrop-blur hover:bg-accent">
          <X className="size-4" />
        </button>
        <div className="aspect-[16/9] overflow-hidden bg-muted">
          {project.cover ? (
            <img src={project.cover} alt={project.name[language]} className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center bg-gradient-to-br from-brand-accent/30 via-muted to-background p-8 text-center">
              <span className="font-display text-3xl text-foreground">{project.name[language]}</span>
            </div>
          )}
        </div>
        <div className="space-y-8 p-8 md:p-12">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brand-accent">{project.category[language]}</p>
            <h3 className="font-display text-3xl md:text-4xl">{project.name[language]}</h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{project.description[language]}</p>
          </div>

          <Detail label={pt ? "Problema identificado" : "Identified problem"} text={project.problem[language]} />
          <Detail label={pt ? "Solução desenvolvida" : "Developed solution"} text={project.solution[language]} />
          <Detail label={pt ? "Metodologia aplicada" : "Methodology"} text={project.methodology[language]} />

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">{pt ? "Resultados obtidos" : "Results"}</p>
            <ul className="space-y-2">
              {project.results[language].map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">{pt ? "Tecnologias" : "Technologies"}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </div>

          {project.gallery.length > 1 && (
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">{pt ? "Galeria" : "Gallery"}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.gallery.map((g, i) => <img key={i} src={g} alt="" className="aspect-video w-full rounded-lg object-cover ring-1 ring-border" />)}
              </div>
            </div>
          )}

          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              <Github className="size-4" /> {pt ? "Ver repositório" : "View repository"}
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-accent">
              <ArrowUpRight className="size-4" /> {pt ? "Ver projeto online" : "View live project"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Detail({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">{label}</p>
      <p className="text-sm leading-relaxed text-foreground/85">{text}</p>
    </div>
  );
}
