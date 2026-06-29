import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastChart from "./components/ForecastChart";
import ForecastCards from "./components/ForecastCards";
import axios from "axios";

const API_KEY = "94fe1fe1cd5be8587c21a4e491fd86ec";
export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast(null);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
        ),
        axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`,
        ),
      ]);
      setWeather(weatherRes.data);
      setForecast(forecastRes.data);
    } catch (err) {
      setError("City not found. Please try another name.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🌤 Weather Dashboard
          </h1>
          <p className="text-blue-200">
            Search any city to see current weather and forecast
          </p>
        </div>

        {/* Search */}
        <SearchBar onSearch={fetchWeather} loading={loading} />

        {/* Error */}
        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-400 text-red-200 rounded-xl p-4 mt-4 text-center">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center mt-12">
            <div className="text-6xl animate-spin inline-block">🌀</div>
            <p className="text-blue-200 mt-4">Fetching weather data...</p>
          </div>
        )}

        {/* Weather Content */}
        {weather && forecast && !loading && (
          <div className="mt-6 space-y-6">
            <WeatherCard weather={weather} />
            <ForecastChart forecast={forecast} />
            <ForecastCards forecast={forecast} />
          </div>
        )}

        {/* Default state */}
        {!weather && !loading && !error && (
          <div className="text-center mt-16">
            <div className="text-8xl mb-4">🌍</div>
            <p className="text-blue-200 text-lg">
              Enter a city name to get started
            </p>
            <div className="flex justify-center gap-4 mt-6 flex-wrap">
              {["Paris", "London", "Tokyo", "New York"].map((city) => (
                <button
                  key={city}
                  onClick={() => fetchWeather(city)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-500 transition text-sm font-medium"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
