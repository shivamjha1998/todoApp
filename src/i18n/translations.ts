export type Language = "en" | "ja";

export const DEFAULT_LANGUAGE: Language = "ja";

// Labels are written in their own language on purpose, so a user who cannot
// read the current language can still find their own.
export const LANGUAGES: { code: Language; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
];

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((l) => l.code === value);
}

export interface Translations {
  appTitle: string;
  filterAll: string;
  filterDone: string;
  filterUndone: string;
  inputPlaceholder: string;
  addButton: string;
  progress: string;
  completedCount: (count: number) => string;
  deleteButton: string;
  showGame: string;
  hideGame: string;
  showTodo: string;
  minimizeTodo: string;
  notifyAdded: (title: string) => string;
  notifyCompleted: (title: string) => string;
  notifyDeleted: (title: string) => string;
  notifyEmpty: string;
  confirmDelete: (title: string) => string;
  treeAlt: string;
  birdAlt: string;
  languageLabel: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appTitle: "To-dos",
    filterAll: "All",
    filterDone: "Done",
    filterUndone: "Undone",
    inputPlaceholder: "Add your to-do…",
    addButton: "Add",
    progress: "Progress",
    completedCount: (count) => `${count} completed`,
    deleteButton: "Delete",
    showGame: "Show Game",
    hideGame: "Hide Game",
    showTodo: "Show To-Do",
    minimizeTodo: "Minimize To-Do",
    notifyAdded: (title) => `Added: ${title}`,
    notifyCompleted: (title) => `Completed: ${title}`,
    notifyDeleted: (title) => `Deleted: ${title}`,
    notifyEmpty: "Text is empty",
    confirmDelete: (title) => `Are you sure you want to delete: ${title}?`,
    treeAlt: "Tree",
    birdAlt: "Bird",
    languageLabel: "Language",
  },
  ja: {
    appTitle: "To-Do リスト",
    filterAll: "すべて",
    filterDone: "完了",
    filterUndone: "未完了",
    inputPlaceholder: "To-Do を入力…",
    addButton: "追加",
    progress: "進捗",
    completedCount: (count) => `${count} 件完了`,
    deleteButton: "削除",
    showGame: "ゲームを表示",
    hideGame: "ゲームを隠す",
    showTodo: "To-Do を表示",
    minimizeTodo: "To-Do を最小化",
    notifyAdded: (title) => `追加しました: ${title}`,
    notifyCompleted: (title) => `完了しました: ${title}`,
    notifyDeleted: (title) => `削除しました: ${title}`,
    notifyEmpty: "テキストが空です",
    confirmDelete: (title) => `「${title}」を削除しますか?`,
    treeAlt: "木",
    birdAlt: "鳥",
    languageLabel: "言語",
  },
};
