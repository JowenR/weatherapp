import { useState } from "react";

const API_KEY = "f8f6667fe63911ae87c144c17f3d8018";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function getWindDir(deg) {
  return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(deg / 45) % 8];
}

function formatTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const res = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) {
        if (res.status === 404) throw new Error("City not found");
        throw new Error("Failed to fetch weather data");
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background-color: #f0f4ff;
          font-family: Arial, sans-serif;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .container {
          background-color: #ffffff;
          border: 1px solid #c0ccee;
          border-radius: 8px;
          padding: 32px 28px;
          width: 100%;
          max-width: 400px;
        }

        h1 {
          font-size: 1.3rem;
          color: #1a3a8f;
          text-align: center;
          margin-bottom: 6px;
          font-weight: bold;
        }

        .subtitle {
          text-align: center;
          font-size: 0.82rem;
          color: #5a6fa8;
          margin-bottom: 24px;
        }

        .search-row {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
        }

        .search-row input {
          flex: 1;
          border: 1px solid #b0bde8;
          border-radius: 4px;
          padding: 9px 12px;
          font-size: 0.95rem;
          color: #1a3a8f;
          outline: none;
          font-family: Arial, sans-serif;
        }

        .search-row input:focus {
          border-color: #1a3a8f;
        }

        .search-row input::placeholder {
          color: #aab4d8;
        }

        .search-row button {
          background-color: #1a3a8f;
          color: #ffffff;
          border: none;
          border-radius: 4px;
          padding: 9px 18px;
          font-size: 0.9rem;
          cursor: pointer;
          font-family: Arial, sans-serif;
        }

        .search-row button:hover {
          background-color: #15307a;
        }

        .loading {
          text-align: center;
          padding: 24px;
          color: #1a3a8f;
          font-size: 0.95rem;
          border: 1px solid #c0ccee;
          border-radius: 6px;
          background: #f5f8ff;
        }

        .error {
          text-align: center;
          padding: 20px;
          color: #b00020;
          font-size: 0.95rem;
          border: 1px solid #f0b0bb;
          border-radius: 6px;
          background: #fff5f7;
        }

        .divider {
          border: none;
          border-top: 1px solid #dce4f5;
          margin: 20px 0;
        }

        .city-name {
          font-size: 1.6rem;
          font-weight: bold;
          color: #1a3a8f;
          margin-bottom: 2px;
        }

        .country {
          font-size: 0.82rem;
          color: #5a6fa8;
          margin-bottom: 16px;
        }

        .temp-row {
          display: flex;
          align-items: baseline;
          gap: 4px;
          margin-bottom: 4px;
        }

        .temp {
          font-size: 3.5rem;
          font-weight: bold;
          color: #1a3a8f;
          line-height: 1;
        }

        .temp-unit {
          font-size: 1.4rem;
          color: #1a3a8f;
        }

        .condition {
          font-size: 1rem;
          color: #2c5282;
          text-transform: capitalize;
          margin-bottom: 2px;
        }

        .feels {
          font-size: 0.82rem;
          color: #5a6fa8;
          margin-bottom: 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 0;
        }

        .stat {
          background-color: #f0f4ff;
          border: 1px solid #dce4f5;
          border-radius: 6px;
          padding: 12px 14px;
        }

        .stat-label {
          font-size: 0.7rem;
          color: #5a6fa8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 1.05rem;
          font-weight: bold;
          color: #1a3a8f;
        }

        .stat-sub {
          font-size: 0.7rem;
          color: #8a9cc8;
          margin-top: 2px;
        }

        .sun-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .sun-item {
          background-color: #f0f4ff;
          border: 1px solid #dce4f5;
          border-radius: 6px;
          padding: 12px 14px;
        }

        .sun-label {
          font-size: 0.7rem;
          color: #5a6fa8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }

        .sun-value {
          font-size: 1.05rem;
          font-weight: bold;
          color: #1a3a8f;
        }

        .footer {
          text-align: center;
          margin-top: 24px;
          font-size: 0.78rem;
          color: #8a9cc8;
        }

        .footer span {
          color: #1a3a8f;
          font-weight: bold;
        }
      `}</style>

      <div className="container">
        <h1>Weather Forecast</h1>
        <p className="subtitle">Enter a city to get current weather</p>

        <div className="search-row">
          <input
            type="text"
            placeholder="City name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKey}
          />
          <button onClick={fetchWeather} disabled={loading}>
            Search
          </button>
        </div>

        {loading && (
          <div className="loading">Loading...</div>
        )}

        {!loading && error && (
          <div className="error">{error}</div>
        )}

        {!loading && !error && weather && (
          <>
            <div className="city-name">{weather.name}</div>
            <div className="country">{weather.sys.country}</div>

            <div className="temp-row">
              <span className="temp">{Math.round(weather.main.temp)}</span>
              <span className="temp-unit">°C</span>
            </div>

            <div className="condition">{weather.weather[0].description}</div>
            <div className="feels">
              Feels like {Math.round(weather.main.feels_like)}°C &nbsp;|&nbsp;
              High: {Math.round(weather.main.temp_max)}° &nbsp; Low: {Math.round(weather.main.temp_min)}°
            </div>

            <hr className="divider" />

            <div className="stats-grid">
              <div className="stat">
                <div className="stat-label">Humidity</div>
                <div className="stat-value">{weather.main.humidity}%</div>
                <div className="stat-sub">Relative humidity</div>
              </div>
              <div className="stat">
                <div className="stat-label">Wind</div>
                <div className="stat-value">{weather.wind.speed} m/s</div>
                <div className="stat-sub">{getWindDir(weather.wind.deg)} direction</div>
              </div>
              <div className="stat">
                <div className="stat-label">Visibility</div>
                <div className="stat-value">
                  {weather.visibility ? (weather.visibility / 1000).toFixed(1) + " km" : "N/A"}
                </div>
                <div className="stat-sub">Clear sight range</div>
              </div>
              <div className="stat">
                <div className="stat-label">Pressure</div>
                <div className="stat-value">{weather.main.pressure} hPa</div>
                <div className="stat-sub">Atmospheric</div>
              </div>
            </div>

            <hr className="divider" />

            <div className="sun-row">
              <div className="sun-item">
                <div className="sun-label">Sunrise</div>
                <div className="sun-value">{formatTime(weather.sys.sunrise)}</div>
              </div>
              <div className="sun-item">
                <div className="sun-label">Sunset</div>
                <div className="sun-value">{formatTime(weather.sys.sunset)}</div>
              </div>
            </div>
          </>
        )}

        <div className="footer">
          Created by: <span>Franz Jowen Rances</span>
        </div>
      </div>
    </>
  );
}
