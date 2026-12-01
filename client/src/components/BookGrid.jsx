import { useState, useEffect } from 'react'
import BookCard from './BookCard.jsx'

export default function BookGrid({ search, genreId, sort }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    const params = new URLSearchParams()
    if (genreId) params.append('genreId', genreId)
    if (search) params.append('search', search)
    const query = params.toString() ? `?${params.toString()}` : ''

    fetch(`${import.meta.env.VITE_API_URL}/books${query}`)
      .then(r => { if (!r.ok) throw new Error('Failed to fetch books'); return r.json() })
      .then(data => {
        const sorted = [...data].sort((a, b) =>
          sort === 'author' ? a.author.localeCompare(b.author) : a.title.localeCompare(b.title)
        )
        setBooks(sorted)
        setLoading(false)
      })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [search, genreId, sort])

  if (loading) return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
      {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 140, background: '#eee', borderRadius: 8 }}>Loading...</div>)}
    </div>
  )
  if (error) return <p style={{ color: 'red' }}>Error: {error}. Is backend running on port 3000?</p>
  if (books.length === 0) return <p>No books found. Try a different search or genre.</p>

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
      {books.map(book => <BookCard key={book.id} book={book} />)}
    </div>
  )
}
