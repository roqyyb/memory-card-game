export default function GameCard({ name, image, onClickCard }) {
  return (
    <div onClick={(e) => onClickCard(name)} className="game-card">
      <img src={image} alt={name} />
      <h3 className="title">{name}</h3>
    </div>
  );
}
