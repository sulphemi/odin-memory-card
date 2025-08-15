import { useState, useEffect } from "react";
import Card from "./components/Card.tsx"
import "./styles/style.css"

interface Cat {
  id: string;
  url: string;
  height: number;
  width: number;
  clicked?: boolean;
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function App() {
  const API_URL = "https://api.thecatapi.com/v1/images/search?limit=10&mime_types=png,jpg";
  const [ cats, setCats ] = useState<Cat[]>([]);
  const [ score, setScore ] = useState(0);
  const [ highScore, setHighScore ] = useState(0);

  const clickCard = (index: number) => {
    console.log(index + " was clicked");
    if (cats[index].clicked ?? false) {
      setScore(0);
    } else {
      cats[index].clicked = true;
      setScore(score + 1);
      setHighScore(Math.max(highScore, score + 1));
    }
    shuffleCards();
  }

  const shuffleCards = () => {
    const newCats = [ ...cats ];
    for (let i = 0; i < newCats.length; i++) {
      const j = randInt(i, newCats.length - 1);
      [newCats[i], newCats[j]] = [newCats[j], newCats[i]];
    }
  
    setCats(newCats);
  }

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          console.log("response is not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setCats(data);
      })
      .catch((e) => {
        console.error(e);
      })
  }, []);

  return (
    <>
      { cats.length === 0 &&
        <p>Loading your cats...</p>
      }
      
      <p>Your score is {score}</p>
      <p>High score: {highScore}</p>
      <div className="card-container">
        { cats.map((item: Cat, index: number) => (
          <Card imgSrc={item.url} key={index} onClick={() => clickCard(index)} />
        )) }
      </div>
    </>
  );
}

export default App;
