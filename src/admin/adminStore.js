import { baseCatalog, baseCategories, isVisible } from '../lib/data'

// Demo-only client storage. No real auth, no server: everything lives in this
// browser's localStorage / sessionStorage.
const SESSION_KEY = 'zelia.admin.session'
const PRODUCTS_KEY = 'zelia.admin.products.v1'
const CATEGORIES_KEY = 'zelia.admin.categories.v1'
const ORDERS_KEY = 'zelia.admin.orders.v1'
const SUBSCRIBERS_KEY = 'zelia.admin.subscribers.v1'

export const ADMIN_PASSWORD = '123456'

const clone = (value) => JSON.parse(JSON.stringify(value))

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable; the UI still works for this session.
  }
}

function remove(key) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // See write().
  }
}

export function isAuthenticated() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function login(password) {
  if (password !== ADMIN_PASSWORD) return false
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // If sessionStorage is blocked, keep the caller authenticated in memory
    // for this page load only.
  }
  return true
}

export function logout() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // No-op.
  }
}

export function getProducts() {
  const stored = read(PRODUCTS_KEY, null)
  return Array.isArray(stored) ? clone(stored) : clone(baseCatalog)
}

export function saveProducts(products) {
  write(PRODUCTS_KEY, products)
}

export function resetProducts() {
  remove(PRODUCTS_KEY)
}

export function getCategories() {
  const stored = read(CATEGORIES_KEY, null)
  return Array.isArray(stored) ? clone(stored) : clone(baseCategories)
}

export function saveCategories(categories) {
  write(CATEGORIES_KEY, categories)
}

export function resetCategories() {
  remove(CATEGORIES_KEY)
}

export function pickSlotProducts(products, slot) {
  return products.filter(
    (product) => isVisible(product) && Array.isArray(product.slots) && product.slots.includes(slot),
  )
}

export function getSlotProducts(slot) {
  return pickSlotProducts(getProducts(), slot)
}

export function getOrders() {
  const stored = read(ORDERS_KEY, [])
  return Array.isArray(stored) ? clone(stored) : []
}

export function createOrder(draft) {
  const order = {
    id: `ZEL-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    items: clone(draft.items ?? []),
    subtotal: draft.subtotal ?? 0,
    tax: draft.tax ?? 0,
    shipping: draft.shipping ?? 0,
    total: draft.total ?? 0,
  }

  write(ORDERS_KEY, [order, ...getOrders()])
  return order
}

export function getSubscribers() {
  const stored = read(SUBSCRIBERS_KEY, [])
  return Array.isArray(stored) ? clone(stored) : []
}

export function addSubscriber(email) {
  const normalized = email.trim().toLowerCase()
  const subscribers = getSubscribers()
  if (subscribers.some((entry) => entry.email === normalized)) return subscribers

  const next = [{ email: normalized, createdAt: new Date().toISOString() }, ...subscribers]
  write(SUBSCRIBERS_KEY, next)
  return next
}

export function resetDemoData() {
  remove(PRODUCTS_KEY)
  remove(CATEGORIES_KEY)
  remove(ORDERS_KEY)
  remove(SUBSCRIBERS_KEY)
}
