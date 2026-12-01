import { Link } from 'react-router-dom'

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} style={{ textDecoration: 'none', color: 'inherit', border: '1px solid #ddd', borderRadius: 8, padding: 16, display: 'block' }}>
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <p>{book.genre?.name || book.genreId ? `Genre ID: ${book.genreId}` : ''}</p>
      <p>{book.description?.slice(0, 80)}...</p>
      <strong>View Details →</strong>
    </Link>
  )
}
