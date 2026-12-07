import { lazy, Suspense, useEffect, useState } from "react";
import SimpleToDo from "./SimpleToDo";
import "./styles/styles.css";
import { loadTodos, saveTodos } from "./storage";

const GamifiedView = lazy(() => import("./GamifiedView"));

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  birdIndex: number;
  positionX: number;
  positionY: number;
}

export interface Notification {
  id: string;
  message: string;
  type: "added" | "completed" | "deleted";
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showGame, setShowGame] = useState<boolean>(false);
  const [minimized, setMinimized] = useState<boolean>(false);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      birdIndex: Math.floor(Math.random() * 4),
      positionX: Math.random() * 35 + 25,
      positionY: Math.random() * 60 + 20,
    };
    setTodos((prev) => [...prev, newTodo]);
    showNotification(`Added: ${title}`, "added");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id: string) {
    const toDelete = todos.find((t) => t.id === id);
    if (!toDelete) return;

    const isConfirmed = window.confirm(
      `Are you sure you want to delete: ${toDelete.title}?`
    );
    if (!isConfirmed) return;

    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    showNotification(`Deleted: ${toDelete.title}`, "deleted");
  }

  function showNotification(
    message: string,
    type: "added" | "completed" | "deleted"
  ) {
    const newNotification: Notification = {
      id: crypto.randomUUID(),
      message,
      type,
    };
    setNotifications((prev) => [...prev, newNotification]);

    setTimeout(() => {
      setNotifications((prev) =>
        prev.filter((n) => n.id !== newNotification.id)
      );
    }, 2000);
  }

  const handleMinimizeToggle = () => {
    setMinimized(!minimized);
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {showGame && (
        <div className="app-game-container">
          <Suspense fallback={null}>
            <GamifiedView todos={todos} />
          </Suspense>
        </div>
      )}

      <div
        style={{
          position: "relative",
          zIndex: 2,
          opacity: showGame ? 0.85 : 1,
          display: minimized ? "none" : "block",
          transition: "opacity 0.3s",
        }}
      >
        <SimpleToDo
          todos={todos}
          onAddTodo={addTodo}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          notifications={notifications}
          showNotification={showNotification}
        />
      </div>
      <div className="game-button">
        <button className="btn" onClick={() => setShowGame(!showGame)}>
          {showGame ? "Hide Game" : "Show Game"}
        </button>
        {showGame && (
          <button
            onClick={handleMinimizeToggle}
            className="btn game-todo-button"
          >
            {minimized ? "Show To-Do" : "Minimize To-Do"}
          </button>
        )}
      </div>
    </div>
  );
}
