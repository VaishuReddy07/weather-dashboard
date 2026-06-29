export default function WeatherCard({ weather }) {
  const { name, sys, main, weather: w, wind, visibility } = weather

  return (
    <div className="bg-blue-800 bg-opacity-60 backdrop-blur rounded-2xl p-6 border border-white border-opacity-20">

<div className="flex justify-between items-start flex-wrap gap-4">

        {/* Left — city and temp */}
        <div>
          <h2 className="text-3xl font-bold text-white">
            {name}, {sys.country}
          </h2>
          <p className="text-blue-200 text-lg capitalize mt-1">{w[0].description}</p>
          <div className="flex items-end gap-2 mt-4">
            <span className="text-8xl font-thin text-white">{Math.round(main.temp)}°</span>
            <span className="text-blue-200 text-2xl mb-4">C</span>
          </div>
          <p className="text-blue-300">
            Feels like {Math.round(main.feels_like)}°C
          </p>
        </div>

        {/* Right — icon and extra info */}
        <div className="text-right">
          <img
            src={`https://openweathermap.org/img/wn/${w[0].icon}@4x.png`}
            alt={w[0].description}
            className="w-32 h-32 ml-auto"
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white border-opacity-10">
        <div className="text-center">
          <p className="text-blue-300 text-sm">Humidity</p>
          <p className="text-white text-xl font-semibold">{main.humidity}%</p>
        </div>
        <div className="text-center">
          <p className="text-blue-300 text-sm">Wind Speed</p>
          <p className="text-white text-xl font-semibold">{wind.speed} m/s</p>
        </div>
        <div className="text-center">
          <p className="text-blue-300 text-sm">Min / Max</p>
          <p className="text-white text-xl font-semibold">
            {Math.round(main.temp_min)}° / {Math.round(main.temp_max)}°
          </p>
        </div>
        <div className="text-center">
          <p className="text-blue-300 text-sm">Visibility</p>
          <p className="text-white text-xl font-semibold">{(visibility / 1000).toFixed(1)} km</p>
        </div>
      </div>
    </div>
  )
}