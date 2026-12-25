
import { useState, useEffect } from 'react';

const API =
  'https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=YOUR_ACTUAL_API_KEY';
function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchWeather() {
      try {
        const response = await fetch(API);

        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();

        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  if (loading) {
    return <h2>Loading weather...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="card">
      <h1>Weather App</h1>

      <h2>{weather.name}</h2>

      <p>
        Temperature: {Math.round(weather.main.temp - 273.15)}°C
      </p>

      <p>
        Weather: {weather.weather[0].description}
      </p>

      <p>
        Humidity: {weather.main.humidity}%
      </p>
    </div>
  );
}

export default App;
