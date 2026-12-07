import { useLanguage } from "../i18n/LanguageContext";
import { LANGUAGES, type Language } from "../i18n/translations";

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <select
      className="filter-dropdown language-select"
      value={language}
      onChange={(e) => setLanguage(e.target.value as Language)}
      aria-label={t.languageLabel}
    >
      {LANGUAGES.map(({ code, label }) => (
        <option key={code} value={code}>
          {label}
        </option>
      ))}
    </select>
  );
}
