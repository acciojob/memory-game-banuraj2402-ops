import React, { useState, useEffect } from "react";
import "./../styles/App.css";

const levelConfig = {
  easy: 4,
  normal: 8,
  hard: 16,
};

const generateCards = (count) => {
  const numbers = Array.from({ length: count / 2 }, (_, i) => i + 1);
  const cards = [...numbers, ...numbers]
    .sort(() => Math.random() - 0.5)
    .map((num, index) => ({
      id: index,
      value: num,
      flipped: false,
      matched: false,
    }));

  return cards;
};

const App = () => {
  const [level, setLevel] = useState("");
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (level) {
      setCards(generateCards(levelConfig[level]));
      setFlipped([]);
    }
  }, [level]);

  const handleFlip = (index) => {
    if (disabled) return;

    const newCards = [...cards];
    const clickedCard = newCards[index];

    if (clickedCard.flipped || clickedCard.matched) return;

    clickedCard.flipped = true;

    const newFlipped = [...flipped, index];
    setCards(newCards);
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);

      const [firstIdx, secondIdx] = newFlipped;

      if (newCards[firstIdx].value === newCards[secondIdx].value) {
        newCards[firstIdx].matched = true;
        newCards[secondIdx].matched = true;
        setCards(newCards);
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          newCards[firstIdx].flipped = false;
          newCards[secondIdx].flipped = false;
          setCards([...newCards]);
          setFlipped([]);
          setDisabled(false);
        }, 800);
      }
    }
  };

  return (
    <div className="app">
      <h1>Memory Game</h1>

      <select onChange={(e) => setLevel(e.target.value)} value={level}>
        <option value="">Select Level</option>
        <option value="easy">Easy</option>
        <option value="normal">Normal</option>
        <option value="hard">Hard</option>
      </select>

      <div className="grid">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`card ${card.flipped || card.matched ? "flipped" : ""}`}
            onClick={() => handleFlip(index)}
          >
            {card.flipped || card.matched ? card.value : "?"}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;