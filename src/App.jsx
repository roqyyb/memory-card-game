import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import { data, shuffleData } from "./utils/data.js";
import GameCard from "./components/GameCard.jsx";

let bestScore = 0;

function App() {
  const [score, setScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [gameData, setGameData] = useState(data);
  const hasWon = score === 12;

  function playRound(currentCard) {
    if (!clickedCards.includes(currentCard)) {
      setScore(score + 1);
      setClickedCards([...clickedCards, currentCard]);
      // shuffle game data
      setGameData(shuffleData(gameData));
    } else {
      // reset game
      reset();

      bestScore = Math.max(score, bestScore);
    }
  }

  function reset() {
    setScore(0);
    setClickedCards([]);
  }

  if (hasWon) {
    return (
      <div>
        <Header score={score} bestScore={bestScore} />

        <section className="won">
          <p>You won!!!</p>
          <button onClick={reset}>Restart</button>
        </section>
      </div>
    );
  }

  return (
    <div>
      <Header score={score} bestScore={bestScore} />

      <section className="game-cards">
        <p className="instruction">
          Get points by clicking on an image but don't click on any more than
          once!
        </p>
        <div className="cards-container">
          {gameData.map((item) => (
            <GameCard key={item.name} {...item} onClickCard={playRound} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
