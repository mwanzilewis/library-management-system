import { useState, useEffect } from 'react'

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(value)
    }, 500)
    return () => clearTimeout(timeout)
  }, [value, onSearch])

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={value}
      onChange={e => setValue(e.target.value)}
      style={{ padding: 10, flex: 1, minWidth: 220, borderRadius: 6, border: '1px solid #ccc' }}
    />
  )
}
