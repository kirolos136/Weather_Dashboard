import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CityWeatherCard.css";

const CityWeatherCard = ({ city }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        setWeather(response.data);
      } catch (err) {
        setError("Failed to fetch weather data");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  const getWeatherImage = (main) => {
    switch (main) {
      case "Clear":
        return "./sunny.jpg";
      case "Clouds":
        return "./cloudy.jpg";
      case "Rain":
        return "./rainy.jpg";
      case "Snow":
        return "./snow.jpg";
      case "Smoke":
        return "./cloudy.jpg";
      default:
        return "./default.jpg";
    }
  };

  return (
    <div className="weather-card">
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <img
            src={getWeatherImage(weather.weather[0].main)}
            alt={weather.weather[0].description}
            className="weather-image"
          />
          <h2>{city}</h2>
          <p>{weather.weather[0].main}</p>
          <p>{weather.weather[0].description}</p>
          <p>Temp: {weather.main.temp}°C</p>
          <p>Min: {weather.main.temp_min}°C</p>
          <p>Max: {weather.main.temp_max}°C</p>
        </>
      )}
    </div>
  );
};

export default CityWeatherCard;
