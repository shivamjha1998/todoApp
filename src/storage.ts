import type { Todo } from "./App";
import { DEFAULT_LANGUAGE, isLanguage, type Language } from "./i18n/translations";

const TODOS_KEY = "todoApp.todos";
const LANGUAGE_KEY = "todoApp.language";

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Todo[]) : [];
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch {
    // Storage can be unavailable (private mode, quota). The app keeps working in memory.
  }
}

export function loadLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANGUAGE_KEY);
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguage(language: Language): void {
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Same as above: the choice then lasts for this session only.
  }
}
