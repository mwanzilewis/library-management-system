import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext.jsx'

export default function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList()
  const inList = readingList.some(b => b.id === book.id)

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <Link to={`/books/${book.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
        <p>{book.genre?.name || (book.genreId ? `Genre ID: ${book.genreId}` : '')}</p>
        <p>{book.description?.slice(0, 80)}...</p>
        <strong>View Details →</strong>
      </Link>
      {inList ? (
        <button onClick={() => removeBook(book.id)} style={{ marginTop: 12, padding: '8px 12px', cursor: 'pointer' }}>Remove from Reading List</button>
      ) : (
        <button onClick={() => addBook(book)} style={{ marginTop: 12, padding: '8px 12px', cursor: 'pointer' }}>+ Add to Reading List</button>
      )}
    </div>
  )
}
