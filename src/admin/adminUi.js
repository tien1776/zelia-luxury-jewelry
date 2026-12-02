import { useEffect, useState } from 'react'

export const field =
  'mt-2 w-full border border-line bg-ink px-3 py-2.5 text-[13px] text-cream outline-none transition-colors duration-300 focus:border-gold'
export const labelClass = 'eyebrow block'

export const formatDate = (iso) =>
  new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })

// Shows a short "saved" notice, then clears it. Shared by the admin screens
// so the feedback timing stays consistent.
export function useFlashNotice(timeout = 4000) {
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), timeout)
    return () => window.clearTimeout(timer)
  }, [notice, timeout])

  return [notice, setNotice]
}
