import { useState } from 'react'
import { CartProvider, useCart } from './lib/cart'
import Header from './components/Header'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Categories from './components/Categories'
import Collection from './components/Collection'
import BestSellers from './components/BestSellers'
import Craft from './components/Craft'
import Stories from './components/Stories'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Icon from './components/Icon'

function Toast() {
  const { toast } = useCart()

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-6"
    >
      <div
        className={`flex items-center gap-3 border border-gold/30 bg-ink-2/95 px-5 py-3 text-[12px] text-cream shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-[opacity,transform] duration-500 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <Icon name="check" size={14} className="text-gold" />
        {toast || '\u00a0'}
      </div>
    </div>
  )
}

function Shell() {
  const { open } = useCart()
  const [category, setCategory] = useState('all')

  return (
    <>
      <div inert={open ? true : undefined}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-cream focus:px-4 focus:py-2 focus:text-[12px] focus:uppercase focus:tracking-[0.2em] focus:text-ink"
        >
          Chuyển đến nội dung
        </a>

        <Header />

        <main id="main">
          <Hero />
          <Statement />
          <Categories active={category} onSelect={setCategory} />
          <Collection category={category} onCategoryChange={setCategory} />
          <BestSellers />
          <Craft />
          <Stories />
          <Newsletter />
        </main>

        <Footer />
      </div>

      <CartDrawer />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Shell />
    </CartProvider>
  )
}
