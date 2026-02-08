export default function Header({ score, bestScore }) {
  return (
    <header>
      <div className="logo">
        <h1>Amphibia Memory Game</h1>
      </div>
      <div className="scoreboard">
        <p className="score">Score: {score}</p>
        <p className="best-score">Best score: {bestScore}</p>
      </div>
    </header>
  );
}
