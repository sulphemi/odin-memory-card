interface CardProps {
  imgSrc: string;
}

function Card({ imgSrc }: CardProps) {
  return (
    <div className="card">
      <div className="card-content">
        <img src={imgSrc} />
      </div>
    </div>
  );
}

export default Card;
