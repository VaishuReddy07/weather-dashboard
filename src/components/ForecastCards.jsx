export default function ForecastCards({ forecast }) {
  const daily = forecast.list
    .filter(item => item.dt_txt.includes('12:00:00'))
    .slice(0, 5)

  const getDayName = (dtTxt) => {
    const date = new Date(dtTxt)
    return date.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  return (
    <div className="bg-blue-800 bg-opacity-60 rounded-xl p-4 text-center hover:bg-blue-700 transition">
      <h3 className="text-white font-semibold text-lg mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {daily.map((item, index) => (
          <div
            key={index}
            className="bg-white bg-opacity-10 rounded-xl p-4 text-center hover:bg-opacity-20 transition"
          >
            <p className="text-blue-200 text-xs font-medium mb-2">
              {getDayName(item.dt_txt)}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
              className="w-12 h-12 mx-auto"
            />
            <p className="text-white font-bold text-xl mt-1">
              {Math.round(item.main.temp)}°C
            </p>
            <p className="text-blue-300 text-xs capitalize mt-1">
              {item.weather[0].description}
            </p>
            <div className="flex justify-between mt-2 text-xs text-blue-300">
              <span>💧 {item.main.humidity}%</span>
              <span>💨 {item.wind.speed}m/s</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}