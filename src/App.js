import React, { useState } from "react";
import { fetchWeather } from "./api/fetchWeather";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [cityName, setCityName] = useState("");
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(false);

  const getWeather = async (city) => {
    setLoading(true);
    try {
      const data = await fetchWeather(city);
      setWeatherData(data);
      setError(null);
      // Add to recent searches, keep unique and limit to 5
      setRecentSearches(prev => [city, ...prev.filter(c => c !== city)].slice(0, 5));
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async (e) => {
    if (e.key === "Enter" && cityName.trim()) {
      await getWeather(cityName);
      setCityName("");
    }
  };

  const handleRecentClick = async (city) => {
    await getWeather(city);
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Enter city name..."
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        onKeyDown={fetchData}
      />
      {error && <div style={{ color: "red" }}> {error}</div>}
      {loading && <div>Loading weather data...</div>}
      {recentSearches.length > 0 && (
        <div>
          <h3>Recent Searches:</h3>
          <ul>
            {recentSearches.map(city => (
              <li key={city}>
                <button onClick={() => handleRecentClick(city)}>{city}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {weatherData?.location && (
        <div>
          <h2>
            {weatherData.location.name}, {weatherData.location.region},{" "}
            {weatherData.location.country}
          </h2>
          <p>
            Temperature: {weatherData.current.temp_c} °C (
            {weatherData.current.temp_f} °F )
          </p>
          <p>Condition: {weatherData.current.condition.text}</p>
          <img
            src={weatherData.current.condition.icon}
            alt={weatherData.current.condition.text}
          />
          <p>Humidity: {weatherData.current.humidity}</p>
          <p>Pressure: {weatherData.current.pressure_mb}</p>
          <p>Visibility: {weatherData.current.vis_km}</p>
        </div>
      )}
    </div>
  );
};

export default App;
