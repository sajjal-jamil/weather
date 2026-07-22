import React, { useState } from 'react';
import searchIcon from '../assets/search.png';
import clearIcon from '../assets/clear-sky.png';
import cloudIcon from '../assets/clouds.png';
import humidityIcon from '../assets/humidity.png';
import snowIcon from '../assets/snow.png';
import windIcon from '../assets/wind.png';
import rainIcon from '../assets/heavy-rain.png';
import drizzleIcon from '../assets/clouds.png';
import './weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_KEY = "67d858e720ba44affa17a7fdf243ea65"; // ✅ your API key

  const weatherIcons = {
    '01d': clearIcon,
    '01n': clearIcon,
    '02d': cloudIcon,
    '02n': cloudIcon,
    '03d': cloudIcon,
    '03n': cloudIcon,
    '04d': cloudIcon,
    '04n': cloudIcon,
    '09d': drizzleIcon,
    '09n': drizzleIcon,
    '10d': rainIcon,
    '10n': rainIcon,
    '11d': cloudIcon,
    '11n': cloudIcon,
    '13d': snowIcon,
    '13n': snowIcon,
    '50d': cloudIcon,
    '50n': cloudIcon,
  };

  const searchWeather = async () => {
    if (city.trim() === '') {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeatherData(null);
    setForecastData([]);

    try {
      // ✅ Current weather
      const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const currentRes = await fetch(currentUrl);
      if (!currentRes.ok) throw new Error("Error fetching current weather");
      const currentData = await currentRes.json();
      setWeatherData(currentData);

      // ✅ 5-day forecast (3-hourly)
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
      const forecastRes = await fetch(forecastUrl);
      if (!forecastRes.ok) throw new Error("Error fetching forecast");
      const forecastJson = await forecastRes.json();

      // Group forecast by day
      const dailyMap = {};
      forecastJson.list.forEach(item => {
        const d = new Date(item.dt * 1000);
        const key = d.toISOString().split("T")[0]; // YYYY-MM-DD
        if (!dailyMap[key]) {
          dailyMap[key] = { temps: [], icon: item.weather[0].icon, date: d };
        }
        dailyMap[key].temps.push(item.main.temp);
      });

      const dailyForecast = Object.values(dailyMap).map(day => ({
        date: day.date,
        min: Math.round(Math.min(...day.temps)),
        max: Math.round(Math.max(...day.temps)),
        icon: day.icon,
      }));

      setForecastData(dailyForecast.slice(0, 5)); // only next 5 days
    } catch (err) {
      setError("Error fetching weather data. Please check your city or API key.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') searchWeather();
  };

  const getWeatherIcon = (iconCode) => {
    return weatherIcons[iconCode] || clearIcon;
  };

  return (
    <div className='weather-app'>
      <div className='search-bar'>
        <input
          type="text"
          className='city-input'
          placeholder='Search city'
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={searchWeather} className="search-button">
          <img src={searchIcon} alt="Search" />
        </button>
      </div>

      {loading && <p className="loading-message">Loading...</p>}
      {error && <p className="error-message">{error}</p>}

      {weatherData && (
        <>
          {/* Current weather */}
          <div className='weather-icon-container'>
            <img src={getWeatherIcon(weatherData.weather[0].icon)} alt="Weather Icon" className="weather-main-icon" />
            <p className='temperature'>{Math.round(weatherData.main.temp)}°C</p>
            <p className='location'>{weatherData.name}, {weatherData.sys.country}</p>
          </div>

          <div className='weather-details'>
            <div className='col'>
              <img src={humidityIcon} alt="Humidity" />
              <div>
                <p>{weatherData.main.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className='col'>
              <img src={windIcon} alt="Wind Speed" />
              <div>
                <p>{weatherData.wind.speed} m/s</p>
                <span>Wind Speed</span>
              </div>
            </div>
            <div className='col'>
              <img src={cloudIcon} alt="Pressure" />
              <div>
                <p>{weatherData.main.pressure} hPa</p>
                <span>Pressure</span>
              </div>
            </div>
          </div>

          {/* Forecast */}
          <div className="forecast-container">
            <h3>5-Day Forecast</h3>
            <div className="forecast-grid">
              {forecastData.map((day, idx) => {
                const weekday = day.date.toLocaleDateString("en-US", { weekday: "short" });
                const fullDate = day.date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                return (
                  <div key={idx} className="forecast-card">
                    <p className="forecast-day">{weekday}</p>
                    <p className="forecast-date">{fullDate}</p>
                    <img
                      src={getWeatherIcon(day.icon)}
                      alt="forecast icon"
                      className="forecast-icon"
                    />
                    <p className="forecast-temp">
                      <span className="max">{day.max}°C</span>{" "}
                      <span className="min">{day.min}°C</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
