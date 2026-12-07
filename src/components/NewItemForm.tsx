import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

interface NewItemFormProps {
  onAddTodo: (title: string) => void;
  showNotification: (
    message: string,
    type: "added" | "completed" | "deleted"
  ) => void;
}

export default function NewItemForm({
  onAddTodo,
  showNotification,
}: NewItemFormProps) {
  const { t } = useLanguage();
  const [newItem, setNewItem] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newItem.trim()) {
      showNotification(t.notifyEmpty, "deleted");
      return;
    }

    onAddTodo(newItem.trim());
    setNewItem("");
  }

  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row">
        <div className="input-with-button">
          <input
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            type="text"
            id="item"
            placeholder={t.inputPlaceholder}
          />
          <button className="btn inside-button" type="submit">
            {t.addButton}
          </button>
        </div>
      </div>
    </form>
  );
}
