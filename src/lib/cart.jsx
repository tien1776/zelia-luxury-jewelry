import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [toast, setToast] = useState('')
  const timer = useRef(null)

  const add = useCallback((name) => {
    setItems((current) => [...current, name])
    setToast(`${name} đã được thêm vào giỏ`)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(''), 3200)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const value = useMemo(
    () => ({ count: items.length, items, add, toast, clearToast: () => setToast('') }),
    [items, add, toast],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
