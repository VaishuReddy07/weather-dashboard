import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'

export default function ForecastChart({ forecast }) {
  const data = forecast.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en', {
      hour: '2-digit', minute: '2-digit', hour12: true
    }),
    temp: Math.round(item.main.temp),
    feels: Math.round(item.main.feels_like),
  }))

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-blue-900 border border-blue-500 rounded-lg p-3 text-sm">
          <p className="text-blue-200 mb-1">{label}</p>
          <p className="text-white font-semibold">Temp: {payload[0].value}°C</p>
          <p className="text-blue-300">Feels: {payload[1]?.value}°C</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-6 border border-white border-opacity-20">
      <h3 className="text-white font-semibold text-lg mb-4">24-Hour Temperature Trend</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="time" stroke="#93c5fd" tick={{ fontSize: 11 }} />
          <YAxis stroke="#93c5fd" tick={{ fontSize: 11 }} unit="°" />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="temp"
            stroke="#60a5fa"
            strokeWidth={2}
            fill="url(#tempGrad)"
          />
          <Area
            type="monotone"
            dataKey="feels"
            stroke="#a78bfa"
            strokeWidth={2}
            strokeDasharray="4 4"
            fill="none"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-3 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-blue-400"></div>
          <span className="text-blue-300 text-xs">Temperature</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-purple-400" style={{borderTop: '2px dashed #a78bfa'}}></div>
          <span className="text-blue-300 text-xs">Feels like</span>
        </div>
      </div>
    </div>
  )
}