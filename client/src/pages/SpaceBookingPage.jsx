import { useState } from 'react'

export default function SpaceBookingPage() {
  const [space, setSpace] = useState('')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    if (endTime <= startTime) {
      setError('End time must be after start time')
      return
    }
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${import.meta.env.VITE_API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ space, date, startTime, endTime }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Booking failed')
      setMessage('Booking submitted successfully!')
      setSpace(''); setDate(''); setStartTime(''); setEndTime('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div style={{ maxWidth: 500 }}>
      <h2>Book a Space</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <label>Space
          <select value={space} onChange={e => setSpace(e.target.value)} required style={{ padding: 10, width: '100%', marginTop: 4 }}>
            <option value="">Select a space</option>
            <option value="study-room-1">Study Room 1</option>
            <option value="study-room-2">Study Room 2</option>
            <option value="reading-hall">Reading Hall</option>
            <option value="computer-lab">Computer Lab</option>
            <option value="meeting-room">Meeting Room</option>
          </select>
        </label>
        <label>Date
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required style={{ padding: 10, width: '100%', marginTop: 4 }} />
        </label>
        <label>Start Time
          <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required style={{ padding: 10, width: '100%', marginTop: 4 }} />
        </label>
        <label>End Time
          <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required style={{ padding: 10, width: '100%', marginTop: 4 }} />
        </label>
        <button type="submit" style={{ padding: 10, cursor: 'pointer' }}>Book Space</button>
      </form>
    </div>
  )
}
