import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext } from "./LanguageContext";
import { translations, type Language } from "./translations";
import { loadLanguage, saveLanguage } from "../storage";

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(loadLanguage);

  useEffect(() => {
    // Keeps screen readers and font selection in step with the UI language.
    document.documentElement.lang = language;
    saveLanguage(language);
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
