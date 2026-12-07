import { useLanguage } from "../i18n/LanguageContext";

interface FilterHeaderProps {
  selectedFilter: "All" | "Done" | "Undone";
  onChangeFilter: (filter: "All" | "Done" | "Undone") => void;
}

export default function FilterHeader({
  selectedFilter,
  onChangeFilter,
}: FilterHeaderProps) {
  const { t } = useLanguage();

  return (
    <div className="header-container">
      <h1 className="header">{t.appTitle}</h1>
      <select
        value={selectedFilter}
        onChange={(e) =>
          onChangeFilter(e.target.value as "All" | "Done" | "Undone")
        }
        className="filter-dropdown"
      >
        <option value="All">{t.filterAll}</option>
        <option value="Done">{t.filterDone}</option>
        <option value="Undone">{t.filterUndone}</option>
      </select>
    </div>
  );
}
