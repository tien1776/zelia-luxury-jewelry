import { useEffect, useState } from 'react'
import { navLinks } from '../lib/data'
import { useCart } from '../lib/cart'
import Icon from './Icon'

function Wordmark({ className = '' }) {
  return (
    <a
      href="#top"
      aria-label="ZÉLIA — về đầu trang"
      className={`display text-[1.45rem] leading-none tracking-[0.38em] text-cream transition-colors duration-300 hover:text-gold-2 sm:text-[1.6rem] ${className}`}
      style={{ paddingLeft: '0.38em' }}
    >
      ZÉLIA
    </a>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count, open, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const iconButton =
    'grid h-10 w-10 place-items-center rounded-full text-cream/85 transition-colors duration-300 hover:bg-cream/5 hover:text-gold-2'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          scrolled
            ? 'border-line/80 bg-ink/88 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-luxe">
          <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center lg:h-24">
            <nav aria-label="Điều hướng chính" className="hidden lg:block">
              <ul className="flex items-center gap-4 xl:gap-9">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[11px] uppercase tracking-[0.16em] text-cream/80 transition-colors duration-300 hover:text-gold-2 xl:tracking-[0.2em]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className={`${iconButton} lg:hidden`}
              aria-label="Mở menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={20} />
            </button>

            <div className="flex justify-center">
              <Wordmark />
            </div>

            <div className="flex items-center justify-end gap-1 sm:gap-2">
              <button type="button" className={`${iconButton} hidden sm:grid`} aria-label="Tìm kiếm">
                <Icon name="search" size={18} />
              </button>
              <button type="button" className={`${iconButton} hidden sm:grid`} aria-label="Tài khoản của bạn">
                <Icon name="user" size={18} />
              </button>
              <button
                type="button"
                onClick={(event) => openCart(event.currentTarget)}
                className={`${iconButton} relative`}
                aria-label={`Giỏ hàng, ${count} món`}
                aria-expanded={open}
                aria-controls="cart-drawer"
              >
                <Icon name="bag" size={19} />
                {count > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-medium leading-none text-ink tabular-nums"
                  >
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-[60] bg-ink lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="container-luxe flex h-20 items-center justify-between">
          <Wordmark />
          <button
            type="button"
            className={iconButton}
            aria-label="Đóng menu"
            onClick={() => setMenuOpen(false)}
            autoFocus
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav aria-label="Menu di động" className="container-luxe mt-6">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-line/70">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between gap-4 py-6"
                >
                  <span className="display text-[2rem] leading-none text-cream">{link.label}</span>
                  <span className="text-[11px] tracking-[0.24em] text-muted tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-luxe mt-12 space-y-4">
          <p className="eyebrow">Nhà Zélia</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Trang sức cao cấp hoàn thiện thủ công trong một xưởng duy nhất tại Antwerp, từ 1998.
          </p>
          <a href="mailto:hello@zeliajewelry.com" className="link-quiet">
            hello@zeliajewelry.com
          </a>
        </div>
      </div>
    </>
  )
}
