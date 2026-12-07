import { Todo } from "./App";
import { useLanguage } from "./i18n/LanguageContext";
import "./styles/Gameified.css";

import Bird1 from "./assets/bird1.webp";
import Bird2 from "./assets/bird2.webp";
import Bird3 from "./assets/bird3.webp";
import Bird4 from "./assets/bird4.webp";

import TreeImage from "./assets/tree.webp";

const BIRD_ASSETS = [Bird1, Bird2, Bird3, Bird4];

// Intrinsic pixel sizes of the webp assets. Giving the browser these up front
// reserves the right box before the image loads, so nothing shifts around.
const TREE_SIZE = 1600;
const BIRD_SIZE = 320;

interface GamifiedViewProps {
  todos: Todo[];
}

export default function GamifiedView({ todos }: GamifiedViewProps) {
  const { t } = useLanguage();

  return (
    <div className="game-container">
      <div className="tree-container">
        <img
          src={TreeImage}
          alt={t.treeAlt}
          className="tree"
          width={TREE_SIZE}
          height={TREE_SIZE}
          decoding="async"
        />

        {todos.map((todo) => {
          const birdImage = BIRD_ASSETS[todo.birdIndex];
          const isCompleted = todo.completed;

          return (
            <img
              key={todo.id}
              src={birdImage}
              alt={t.birdAlt}
              className={`bird ${isCompleted ? "bird-static" : ""}`}
              width={BIRD_SIZE}
              height={BIRD_SIZE}
              decoding="async"
              style={
                {
                  "--bird-left": `${todo.positionX}%`,
                  "--bird-top": `${todo.positionY}%`,
                  "--bird-opacity": isCompleted ? 0.5 : 1,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>
    </div>
  );
}
