import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (query) => {
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      return
    }

    setLoading(true)
    setHasSearched(true)
    setError('')

    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(trimmedQuery)}&json=1&page_size=10`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Unable to fetch products right now.')
      }

      const data = await response.json()

      const filtered = (data.products || []).filter(
        (p) => p.product_name && p.product_name.trim() !== ''
      )

      setResults(filtered)
    } catch (error) {
      console.error('Something went wrong:', error)
      setResults([])
      setError('We could not load products. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="hero">
        <p className="eyebrow">Open Food Facts Explorer</p>
        <h1>🥗 FoodFacts</h1>
        <p className="subtitle">
          Search foods, compare nutrition, and quickly inspect products from the Open Food Facts database.
        </p>
      </header>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {loading && <p className="status status-loading">Loading products...</p>}

      {!loading && error && <p className="status status-error">{error}</p>}

      {!loading && !error && !hasSearched && (
        <p className="status status-empty">Search for a food above to see its nutrition info.</p>
      )}

      {!loading && hasSearched && !error && results.length === 0 ? (
        <p className="status status-empty">No results found. Try a different search.</p>
      ) : (
        <FoodList products={results} />
      )}
    </div>
  )
}

export default App
