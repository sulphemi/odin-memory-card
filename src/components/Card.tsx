interface CardProps {
  imgSrc: string;
}

function Card({ imgSrc }: CardProps) {
  return (
    <div className="card">
      <div className="card-content">
        <img src={imgSrc} draggable="false" />
      </div>
    </div>
  );
}

export default Card;
