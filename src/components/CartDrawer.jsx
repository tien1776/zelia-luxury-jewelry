import { useEffect, useRef } from 'react'
import { FREE_SHIPPING, TAX_RATE, money } from '../lib/data'
import { useCart } from '../lib/cart'
import Icon from './Icon'

export default function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    tax,
    shipping,
    total,
    lastOrder,
    checkout,
    open,
    closeCart,
    setQty,
    remove,
    returnFocusRef,
  } = useCart()
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const panel = panelRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const focusables = () =>
      panel
        ? [...panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(
            (el) => el.offsetParent !== null,
          )
        : []

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeCart()
        return
      }

      if (event.key !== 'Tab') return

      const list = focusables()
      if (!list.length) return

      const first = list[0]
      const last = list[list.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      const target = returnFocusRef.current
      if (target instanceof HTMLElement && document.contains(target)) target.focus()
    }
  }, [open, closeCart, returnFocusRef])

  const remaining = Math.max(0, FREE_SHIPPING - subtotal)

  return (
    <div className={`fixed inset-0 z-[65] ${open ? '' : 'pointer-events-none'}`}>
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        ref={panelRef}
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        inert={open ? undefined : true}
        className={`absolute inset-y-0 right-0 flex w-full max-w-[27rem] flex-col border-l border-line bg-ink-2 shadow-[-24px_0_60px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-luxe ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 id="cart-title" className="display text-[1.35rem] text-cream">
            Giỏ hàng
            <span className="ml-2 align-middle text-[12px] tracking-[0.1em] text-muted tabular-nums">
              {count} món
            </span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Đóng giỏ hàng"
            className="-mr-2 grid h-10 w-10 place-items-center rounded-full text-cream/85 transition-colors duration-300 hover:bg-cream/5 hover:text-gold-2"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-10 text-center">
            {lastOrder ? (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold-2">
                  <Icon name="check" size={20} />
                </span>
                <p className="display text-[1.5rem] leading-tight text-cream">Đơn đã được ghi nhận.</p>
                <p className="text-[12px] text-muted">
                  Mã đơn <span className="tabular-nums text-gold-2">{lastOrder.id}</span>
                </p>
                <p className="max-w-[17rem] text-[13px] leading-relaxed text-muted">
                  Tổng thanh toán {money(lastOrder.total)} — đã gồm VAT và vận chuyển.
                </p>
                <p className="max-w-[17rem] text-[11px] leading-relaxed text-muted">
                  Bản demo: đơn chỉ lưu trên trình duyệt này và hiển thị trong trang quản trị.
                </p>
                <button type="button" onClick={closeCart} className="btn btn-ghost mt-2">
                  Tiếp tục mua sắm
                </button>
              </>
            ) : (
              <>
                <span className="diamond" aria-hidden="true" />
                <p className="display text-[1.5rem] leading-tight text-cream">
                  Giỏ của bạn đang trống.
                </p>
                <p className="max-w-[16rem] text-[13px] leading-relaxed text-muted">
                  Mỗi món đều được chế tác thủ công và chỉ bắt đầu làm khi có người đặt.
                </p>
                <a href="#collection" onClick={closeCart} className="btn btn-ghost mt-2">
                  Xem bộ sưu tập
                </a>
              </>
            )}
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-line/80 overflow-y-auto overscroll-contain px-6">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 py-5">
                <img
                  src={item.image}
                  alt=""
                  width="80"
                  height="100"
                  loading="lazy"
                  className="h-[100px] w-20 shrink-0 object-cover"
                />

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <p className="display text-[1.05rem] leading-tight text-cream">{item.name}</p>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      aria-label={`Xóa ${item.name} khỏi giỏ`}
                      className="-mr-2 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-cream/5 hover:text-cream"
                    >
                      <Icon name="close" size={13} />
                    </button>
                  </div>

                  <p className="mt-1 text-[12px] tabular-nums text-muted">{money(item.price)}</p>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <div className="flex items-center border border-line">
                      <button
                        type="button"
                        onClick={() => setQty(item.id, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label={`Giảm số lượng ${item.name}`}
                        className="grid h-8 w-8 place-items-center text-cream transition-colors duration-300 hover:text-gold-2 disabled:pointer-events-none disabled:opacity-30"
                      >
                        <span aria-hidden="true">&minus;</span>
                      </button>
                      <span className="w-7 text-center text-[12px] tabular-nums text-cream">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(item.id, item.qty + 1)}
                        disabled={item.qty >= 9}
                        aria-label={`Tăng số lượng ${item.name}`}
                        className="grid h-8 w-8 place-items-center text-cream transition-colors duration-300 hover:text-gold-2 disabled:pointer-events-none disabled:opacity-30"
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>

                    <span className="text-[13px] tabular-nums text-cream/90">
                      {money(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-6">
            <dl className="space-y-2 text-[13px]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">Tạm tính</dt>
                <dd className="tabular-nums text-cream/90">{money(subtotal)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">VAT ước tính ({Math.round(TAX_RATE * 100)}%)</dt>
                <dd className="tabular-nums text-cream/90">{money(tax)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">Vận chuyển</dt>
                <dd
                  className={`tabular-nums ${shipping === 0 ? 'text-gold-2' : 'text-cream/90'}`}
                >
                  {shipping === 0 ? 'Miễn phí' : money(shipping)}
                </dd>
              </div>
            </dl>

            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              {remaining > 0
                ? `Thêm ${money(remaining)} để được miễn phí vận chuyển (đơn từ ${money(FREE_SHIPPING)}).`
                : `Miễn phí vận chuyển cho đơn từ ${money(FREE_SHIPPING)}.`}
            </p>

            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line/80 pt-4">
              <span className="text-[13px] text-cream">Tổng thanh toán</span>
              <span className="text-[1.2rem] tabular-nums text-cream">{money(total)}</span>
            </div>

            <button type="button" onClick={checkout} className="btn btn-primary mt-5 w-full">
              Thanh toán {money(total)}
              <Icon name="arrowRight" size={14} />
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
              Bản demo — chưa kết nối cổng thanh toán. Đơn sẽ được ghi vào trang quản trị.
            </p>

            <button
              type="button"
              onClick={closeCart}
              className="link-quiet mt-4 w-full justify-center"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
