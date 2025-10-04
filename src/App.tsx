import { useState } from "react";
import { restaurants } from "./restaurants";
import "./App.css";

function App() {
  const [recommendation, setRecommendation] = useState("");

  const handleRecommendation = () => {
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    setRecommendation(restaurants[randomIndex].name);
  };

  return (
    <div className="App">
      <h1>Restaurant Recommendation</h1>
      <div className="card">
        <button onClick={handleRecommendation}>Get Recommendation</button>
        {recommendation && (
          <p>
            You should eat at: <strong>{recommendation}</strong>
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
