import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext.jsx'

export default function Navbar() {
  const { readingList } = useReadingList()
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
      <Link to="/">📚 Library Catalog</Link>
      <Link to="/">Home</Link>
      <Link to="/space-booking">Book a Space</Link>
      <span style={{ background: '#222', color: '#fff', padding: '4px 10px', borderRadius: 20 }}>
        Reading List: {readingList.length}
      </span>
      <span style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
        {token ? (
          <button onClick={logout} style={{ cursor: 'pointer' }}>Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </span>
    </nav>
  )
}
