interface CardProps {
  imgSrc: string;
}

function Card({ imgSrc }: CardProps) {
  return (
    <img src={imgSrc} />
  );
}

export default Card;
