import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import BookGrid from '../components/BookGrid.jsx'

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [genres, setGenres] = useState([])
  const [sort, setSort] = useState('title')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/genres`)
      .then(r => r.json())
      .then(setGenres)
      .catch(() => setGenres([]))
  }, [])

  return (
    <div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <SearchBar onSearch={setSearch} />
        <select value={genreId} onChange={e => setGenreId(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="title">Sort by Title</option>
          <option value="author">Sort by Author</option>
        </select>
      </div>
      <BookGrid search={search} genreId={genreId} sort={sort} />
    </div>
  )
}
