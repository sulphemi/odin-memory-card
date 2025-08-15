import { useState, useEffect } from "react";
import Card from "./components/Card.tsx"
import "./styles/style.css"

const API_URL = "https://api.thecatapi.com/v1/images/search?limit=10&mime_types=png,jpg";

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

function shuffle<T>(arr: T[]) {
  for (let i = 0; i < arr.length; i++) {
    const j = randInt(i, arr.length - 1);
    [ arr[i], arr[j] ] = [ arr[j], arr[i] ];
  }
}


function App() {
  const [ cats, setCats ] = useState<Cat[]>([]);
  const [ score, setScore ] = useState(0);
  const [ highScore, setHighScore ] = useState(0);
  const [ gameEnd, setGameEnd ] = useState(false);

  const clickCard = (index: number) => {
    if (gameEnd) return;
    if (cats[index].clicked ?? false) {
      setScore(0);
      badClick();
    } else {
      setScore(score + 1);
      setHighScore(Math.max(highScore, score + 1));
      goodClick(index);
    }
  }

  const resetGame = () => {
    const newCats = [ ...cats ];
    for (const cat of newCats) {
      cat.clicked = false;
    }

    shuffle(newCats);
    setCats(newCats);
    setGameEnd(false);
  }

  const badClick = () => {
    setGameEnd(true);
  }

  const goodClick = (index: number) => {
    const newCats = [ ...cats ];
    newCats[index] = {
      ...newCats[index],
      clicked: true,
    }

    let allDone = true;
    for (const cat of newCats) {
      if (!cat.clicked) {
        allDone = false;
        break;
      }
    }

    if (allDone) {
      getCats();
    } else {
      shuffle(newCats);
      setCats(newCats);
    }
  }

  const getCats = () => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          console.log("response is not ok");
        }
        return response.json();
      })
      .then((data) => {
        setCats(data);
      })
      .catch((e) => {
        console.error(e);
      })
  }

  useEffect(getCats, []);

  return (
    <>
      <div id="title-module">
        <h1>That memory card game from Odin Project</h1>
        <h2>Rules</h2>
        <p>Don't click on the same image twice</p>
        <p>Something like that</p>
      </div>
      <div id="top-bar">
        <div id="score-display" className="top-bar-module">
          <p>Your score is {score}</p>
          <p>High score: {highScore}</p>
        </div>
        <div className="top-bar-module">
          <button onClick={resetGame}>
            Reset Game
          </button>
        </div>
      </div>
      <div className="card-container">
        { cats.length === 0 &&
          <div className="loading-message">
            <h2>Please hang tight!</h2>
            <p>Loading your cats...</p>
          </div>
        }
        { cats.map((item: Cat, index: number) => (
          <div 
            className={(gameEnd && cats[index].clicked) ? "card-wrong" : ""}
            key={index}
          >
            <Card imgSrc={item.url}
              onClick={() => clickCard(index)} />
          </div>
        )) }
      </div>
    </>
  );
}

export default App;
