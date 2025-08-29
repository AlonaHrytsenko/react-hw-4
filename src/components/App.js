import "../App.css";
import React, { useState } from "react";
import CitySelector from "./CitySelector";
import CityCard from "./CityCard";
import citiesData from "./citiesData";
import MathQuiz from "./MathQuiz";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  const handleSelectCity = (cityName) => {
    const city = citiesData.find((c) => c.name === cityName);
    setSelectedCity(city || null);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>City Cards</h1>
      <CitySelector cities={citiesData} onSelectCity={handleSelectCity} />
      <CityCard city={selectedCity} />

      <MathQuiz />
    </div>
  );
}

export default App;
