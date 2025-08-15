import { useState, useEffect } from "react";
import Card from "./components/Card.tsx"
import "./styles/style.css"

interface Cat {
  id: string;
  url: string;
  height: number;
  width: number;
}

function App() {
  const API_URL = "https://api.thecatapi.com/v1/images/search?limit=10&mime_types=png,jpg";
  const [ cats, setCats ] = useState<Cat[]>([]);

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
      
      <div className="card-container">
        { cats.map((item: Cat, index: number) => (
          <Card imgSrc={item.url} key={index} />
        )) }
      </div>
    </>
  );
}

export default App;
