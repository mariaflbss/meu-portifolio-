import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Language = "pt" | "en";

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "pt",
  toggleLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem("portfolio-language");
    return stored === "en" ? "en" : "pt";
  });

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

    document.title =
      language === "pt"
        ? "Maria Fernanda Laboissiere — Portfólio Acadêmico e Profissional"
        : "Maria Fernanda Laboissiere — Academic and Professional Portfolio";

    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      language === "pt"
        ? "Portfólio acadêmico e profissional de Maria Fernanda Laboissiere."
        : "Academic and professional portfolio of Maria Fernanda Laboissiere."
    );

    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute(
      "content",
      language === "pt"
        ? "Maria Fernanda Laboissiere — Portfólio"
        : "Maria Fernanda Laboissiere — Portfolio"
    );

    const ogDescription = document.querySelector('meta[property="og:description"]');
    ogDescription?.setAttribute(
      "content",
      language === "pt"
        ? "Desenvolvimento de software, projetos acadêmicos e experiências em tecnologia."
        : "Software development, academic projects, and technology experiences."
    );
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage: () => setLanguage((current) => (current === "pt" ? "en" : "pt")),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
