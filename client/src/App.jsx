import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import BookDetail from './pages/BookDetail.jsx'

export default function App() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 20, fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: 20 }}>
        <h1>📚 Library Catalog</h1>
        <a href="/">Home</a>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
      </Routes>
    </div>
  )
}
