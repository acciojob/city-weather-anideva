import React, { useState } from "react";
import './../styles/App.css';

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather]= useState(null);

 const handleSearch = () => {
  if (!city.trim()) {
    return;
  }

  const API_KEY = "5c79c44b960d45af6049fe6e437307a8";

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      setWeather(data);
      setCity("");
    });
};
  return (
    <div>
      {/* Do not remove the main div */}

      <h1>City Weather</h1>

      <input
        type="text"
        className="search"
        placeholder="Enter city name"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>

      <div className="weather">
  {weather && (
    <div>
      <h2>{weather.name}</h2>

      <p>Temperature: {weather.main.temp}°C</p>

      <p>Description: {weather.weather[0].description}</p>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />
    </div>
  )}
</div>
    </div>
  );
};

export default App;