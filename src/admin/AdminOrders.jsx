import { useState } from 'react'
import { money } from '../lib/data'
import { getOrders } from './adminStore'

const formatDate = (iso) =>
  new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })

export default function AdminOrders() {
  const [orders, setOrders] = useState(() => getOrders())
  const [expanded, setExpanded] = useState(null)

  const revenue = orders.reduce((total, order) => total + (Number(order.total) || 0), 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="max-w-xl text-[12px] leading-relaxed text-muted">
            Đơn demo được tạo khi khách bấm Thanh toán trong giỏ hàng. Không có thanh toán thật và
            dữ liệu chỉ nằm trên trình duyệt này.
          </p>
          <p className="mt-2 text-[12px] tabular-nums text-cream/80">
            {orders.length.toLocaleString('vi-VN')} đơn · doanh thu ước tính{' '}
            <span className="text-gold-2">{money(revenue)}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOrders(getOrders())
            setExpanded(null)
          }}
          className="btn btn-ghost px-4 py-2"
        >
          Làm mới
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-4 border border-line bg-ink-2 px-6 py-16 text-center">
          <span className="diamond" aria-hidden="true" />
          <p className="display text-[1.4rem] text-cream">Chưa có đơn hàng nào.</p>
          <p className="max-w-sm text-[13px] leading-relaxed text-muted">
            Mở cửa hàng, thêm một món vào giỏ rồi bấm Thanh toán — đơn demo sẽ xuất hiện ở đây.
          </p>
          <a href="/" className="btn btn-ghost mt-1">
            Mở cửa hàng
          </a>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => {
            const isOpen = expanded === order.id
            const itemCount = order.items.reduce((count, item) => count + (Number(item.qty) || 0), 0)
            const panelId = `order-${order.id}`

            return (
              <li key={order.id} className="border border-line bg-ink-2">
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : order.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="grid w-full gap-2 px-5 py-4 text-left sm:grid-cols-[1fr_auto_auto_auto] sm:items-center sm:gap-6"
                >
                  <span>
                    <span className="block text-[13px] tabular-nums text-cream">{order.id}</span>
                    <span className="mt-1 block text-[11px] text-muted">
                      {formatDate(order.createdAt)}
                    </span>
                  </span>
                  <span className="text-[12px] tabular-nums text-cream/80">
                    {itemCount.toLocaleString('vi-VN')} món
                  </span>
                  <span className="text-[13px] tabular-nums text-gold-2">{money(order.total)}</span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {isOpen ? 'Thu gọn' : 'Chi tiết'}
                  </span>
                </button>

                {isOpen && (
                  <div id={panelId} className="border-t border-line px-5 py-4">
                    <ul className="space-y-3">
                      {order.items.map((item, index) => (
                        <li key={`${item.id}-${index}`} className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt=""
                            width="40"
                            height="48"
                            loading="lazy"
                            className="h-12 w-10 shrink-0 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12px] text-cream">{item.name}</p>
                            <p className="text-[11px] tabular-nums text-muted">
                              {money(item.price)} × {item.qty}
                            </p>
                          </div>
                          <span className="shrink-0 text-[12px] tabular-nums text-cream/90">
                            {money(item.price * item.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-4 space-y-1.5 border-t border-line/80 pt-3 text-[12px]">
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Tạm tính</dt>
                        <dd className="tabular-nums text-cream/85">{money(order.subtotal)}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">VAT ước tính</dt>
                        <dd className="tabular-nums text-cream/85">{money(order.tax)}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Vận chuyển</dt>
                        <dd className="tabular-nums text-cream/85">
                          {order.shipping === 0 ? 'Miễn phí' : money(order.shipping)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-t border-line/80 pt-2">
                        <dt className="text-cream">Tổng cộng</dt>
                        <dd className="tabular-nums text-gold-2">{money(order.total)}</dd>
                      </div>
                    </dl>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
