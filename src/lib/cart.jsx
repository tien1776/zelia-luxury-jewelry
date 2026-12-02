import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createOrder } from '../admin/adminStore'
import { shippingOf, taxOf } from './data'

const CartContext = createContext(null)

const STORAGE_KEY = 'zelia.cart.v1'
const MAX_QTY = 9

function readStoredItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.price === 'number' &&
          typeof item.image === 'string' &&
          Number.isFinite(item.qty) &&
          item.qty > 0,
      )
      .map((item) => ({ ...item, qty: Math.min(MAX_QTY, Math.round(item.qty)) }))
  } catch {
    return []
  }
}

const clampQty = (qty) => Math.min(MAX_QTY, Math.max(1, Math.round(qty)))

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredItems)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [lastOrder, setLastOrder] = useState(null)
  const timer = useRef(null)
  const returnFocusRef = useRef(null)

  const announce = useCallback((message) => {
    setToast(message)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(''), 3200)
  }, [])

  const add = useCallback(
    (product) => {
      if (!product?.id || typeof product.price !== 'number') return

      setLastOrder(null)
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id)
        if (existing) {
          return current.map((item) =>
            item.id === product.id ? { ...item, qty: clampQty(item.qty + 1) } : item,
          )
        }
        return [
          ...current,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1,
          },
        ]
      })

      announce(`${product.name} đã được thêm vào giỏ`)
    },
    [announce],
  )

  const remove = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const setQty = useCallback((id, qty) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, qty: clampQty(qty) } : item)),
    )
  }, [])

  // The trigger is captured before the drawer opens: once the page behind is
  // inert the browser has already dropped focus, so we cannot read it later.
  const openCart = useCallback((trigger) => {
    returnFocusRef.current =
      trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setOpen(true)
  }, [])
  const closeCart = useCallback(() => setOpen(false), [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage can be unavailable (private mode, quota); the bag still works
      // for this session.
    }
  }, [items])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const count = useMemo(() => items.reduce((total, item) => total + item.qty, 0), [items])
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.qty, 0),
    [items],
  )
  const tax = useMemo(() => taxOf(subtotal), [subtotal])
  const shipping = useMemo(() => shippingOf(subtotal), [subtotal])
  const total = subtotal + tax + shipping

  const checkout = useCallback(() => {
    if (!items.length) return null

    const order = createOrder({ items, subtotal, tax, shipping, total })
    setItems([])
    setLastOrder(order)
    announce(`Đơn ${order.id} đã được ghi nhận`)
    return order
  }, [items, subtotal, tax, shipping, total, announce])

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      tax,
      shipping,
      total,
      lastOrder,
      checkout,
      add,
      remove,
      setQty,
      open,
      openCart,
      closeCart,
      returnFocusRef,
      toast,
      announce,
    }),
    [
      items,
      count,
      subtotal,
      tax,
      shipping,
      total,
      lastOrder,
      checkout,
      add,
      remove,
      setQty,
      open,
      openCart,
      closeCart,
      toast,
      announce,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
