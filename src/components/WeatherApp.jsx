import React, { useState } from "react";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "6c1d926ca782e2504497dfa9582a8f22";

  const searchWeather = async () => {
    if (!city) return;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`;

    const response = await fetch(url);
    const data = await response.json();
    setWeather(data);
  };

  return (
  <div className="card">
    <h2>Clima React ⛅</h2>

    <input 
      type="text"
      placeholder="Escribe una ciudad..."
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />

    <button onClick={searchWeather}>Buscar clima</button>

    {weather && weather.main && (
      <div className="info">
        <h3>{weather.name}</h3>
        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="icon_clima"
        />
        <p style={{ textTransform: "capitalize" }}>
          {weather.weather[0].description}
        </p>
        <p>🌡 {weather.main.temp} °C</p>
        <p>💧 Humedad: {weather.main.humidity}%</p>
      </div>
    )}
  </div>
);

}

export default WeatherApp;
