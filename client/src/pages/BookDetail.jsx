import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then(r => { if (!r.ok) throw new Error('Book not found'); return r.json() })
      .then(data => { setBook(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [id])

  if (loading) return <p>Loading...</p>
  if (error) return <div><p style={{ color: 'red' }}>Error: {error}</p><Link to="/">← Back to Catalog</Link></div>
  if (!book) return <p>No book found.</p>

  return (
    <div>
      <Link to="/">← Back to Catalog</Link>
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre?.name || book.genreId}</p>
      <p><strong>Description:</strong> {book.description}</p>
      <p><strong>ID:</strong> {book.id}</p>
    </div>
  )
}
