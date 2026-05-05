import { useState, useEffect } from 'react'

const Home = () => {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,currencies')
        const data = await res.json()
        setCountries(data.sort((a, b) => a.name.common.localeCompare(b.name.common)))
      } catch (error) {
        console.error('Failed to fetch countries:', error)
      }
      setLoading(false)
    }
    fetchCountries()
  }, [])

  const getCurrency = (currencies) => {
    if (!currencies) return 'N/A'
    const keys = Object.keys(currencies)
    return keys.length ? `${currencies[keys[0]].name} (${currencies[keys[0]].symbol || keys[0]})` : 'N/A'
  }

  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center p-20">
        <p className="text-gray-600 text-lg">Loading countries...</p>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-2xl font-bold text-gray-800">🌍 Countries of the World</h1>
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
        />
      </div>

      <p className="text-sm text-gray-500 mb-4">{filtered.length} countries found</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((country, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
            <img
              src={country.flags.svg}
              alt={`${country.name.common} flag`}
              className="w-full h-36 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-gray-800 text-lg mb-2">{country.name.common}</h3>
              <div className="text-sm text-gray-600 flex flex-col gap-1">
                <p>🏙️ <span className="font-medium">Capital:</span> {country.capital?.[0] || 'N/A'}</p>
                <p>🌐 <span className="font-medium">Region:</span> {country.region || 'N/A'}</p>
                <p>👥 <span className="font-medium">Population:</span> {country.population.toLocaleString()}</p>
                <p>💰 <span className="font-medium">Currency:</span> {getCurrency(country.currencies)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
