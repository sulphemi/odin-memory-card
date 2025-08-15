interface CardProps {
  imgSrc: string;
  onClick: () => void;
}

function Card({ imgSrc, onClick }: CardProps) {
  return (
    <div className="card" onClick={onClick} >
      <div className="card-content">
        <img src={imgSrc} draggable="false" />
      </div>
    </div>
  );
}

export default Card;
