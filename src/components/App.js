import React, { useState } from "react";
import "./../styles/App.css";

const levelConfig = {
  easy: 4,
  normal: 8,
  hard: 16,
};

const App = () => {
  const [level, setLevel] = useState("");
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [disabled, setDisabled] = useState(false);

  const createBoard = (pairs) => {
    const numbers = [];

    for (let i = 1; i <= pairs; i++) {
      numbers.push(i);
      numbers.push(i);
    }
    const shuffled = numbers
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
      }));

    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setDisabled(false);
  };

  const handleLevel = (selectedLevel) => {
    setLevel(selectedLevel);
    createBoard(levelConfig[selectedLevel]);
  };

  const handleCardClick = (card) => {
  if (
    disabled ||
    flipped.find((c) => c.id === card.id) ||
    matched.includes(card.value)
  ) {
    return;
  }

  const newFlipped = [...flipped, card];
  setFlipped(newFlipped);

  if (newFlipped.length === 2) {
    setDisabled(true);

    if (newFlipped[0].value === newFlipped[1].value) {
      setMatched((prev) => [...prev, newFlipped[0].value]);

      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 500);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 1000);
    }
  }
};

 return (
  <div>
    {/* Do not remove the main div */}

    {level === "" ? (
      <div className="levels_container">
        <h2>Select Level</h2>

        <label>
          <input
            type="radio"
            id="easy"
            name="level"
            onChange={() => handleLevel("easy")}
          />
          Easy
        </label>

        <label>
          <input
            type="radio"
            id="normal"
            name="level"
            onChange={() => handleLevel("normal")}
          />
          Normal
        </label>

        <label>
          <input
            type="radio"
            id="hard"
            name="level"
            onChange={() => handleLevel("hard")}
          />
          Hard
        </label>
      </div>
    ) : (
      <>
        <h2>{level.toUpperCase()} LEVEL</h2>

        <div className="cells_container">
          {cards.map((card) => {
            const isOpen =
              flipped.find((c) => c.id === card.id) ||
              matched.includes(card.value);

            return (
              <div
                key={card.id}
                className={`cell ${isOpen ? "open" : ""}`}
                onClick={() => handleCardClick(card)}
              >
                {isOpen ? card.value : "?"}
              </div>
            );
          })}
        </div>

        {matched.length === levelConfig[level] && (
          <h2>🎉 You Won!</h2>
        )}
      </>
    )}
  </div>
);
};

export default App;