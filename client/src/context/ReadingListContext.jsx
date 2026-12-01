import { createContext, useContext, useReducer, useEffect } from 'react'

const ReadingListContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      if (state.find(b => b.id === action.payload.id)) return state
      return [...state, action.payload]
    }
    case 'REMOVE_BOOK':
      return state.filter(b => b.id !== action.payload)
    case 'CLEAR_LIST':
      return []
    case 'LOAD_LIST':
      return action.payload || []
    default:
      return state
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(reducer, [])

  // Restore from localStorage on first load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('readingList')
      if (saved) dispatch({ type: 'LOAD_LIST', payload: JSON.parse(saved) })
    } catch {}
  }, [])

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList))
  }, [readingList])

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book })
  const removeBook = (id) => dispatch({ type: 'REMOVE_BOOK', payload: id })
  const clearList = () => dispatch({ type: 'CLEAR_LIST' })

  return (
    <ReadingListContext.Provider value={{ readingList, addBook, removeBook, clearList }}>
      {children}
    </ReadingListContext.Provider>
  )
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext)
  if (!ctx) throw new Error('useReadingList must be used inside ReadingListProvider')
  return ctx
}
