import { useState } from 'react'

export default function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim()) onSearch(city.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search city... e.g. Paris, London, Tokyo"
        className="flex-1 bg-white bg-opacity-10 text-white placeholder-blue-300 border border-blue-400 border-opacity-40 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
      />
      <button
        type="submit"
        disabled={loading || !city.trim()}
        className="bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-semibold transition text-lg"
      >
        Search
      </button>
    </form>
  )
}