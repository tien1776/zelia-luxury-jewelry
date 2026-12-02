import { useMemo } from 'react'
import { money } from '../lib/data'
import { getCategories, getOrders, getProducts, getSubscribers } from './adminStore'

const formatDate = (iso) =>
  new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })

function Stat({ label, value, hint }) {
  return (
    <div className="border border-line bg-ink-2 p-5">
      <p className="eyebrow">{label}</p>
      <p className="display mt-3 text-[2rem] leading-none tabular-nums text-cream">{value}</p>
      {hint && <p className="mt-2 text-[11px] leading-relaxed text-muted">{hint}</p>}
    </div>
  )
}

export default function AdminDashboard({ onNavigate }) {
  const products = useMemo(() => getProducts(), [])
  const categories = useMemo(() => getCategories(), [])
  const orders = useMemo(() => getOrders(), [])
  const subscribers = useMemo(() => getSubscribers(), [])

  const stats = useMemo(() => {
    const stock = products.reduce((total, product) => total + (Number(product.stock) || 0), 0)
    const visible = products.filter((product) => product.visible !== false).length
    const categoriesVisible = categories.filter((category) => category.visible !== false).length
    const revenue = orders.reduce((total, order) => total + (Number(order.total) || 0), 0)
    return { stock, visible, categoriesVisible, revenue }
  }, [products, categories, orders])

  const lowStock = useMemo(
    () =>
      products
        .filter((product) => Number(product.stock) <= 5)
        .sort((a, b) => Number(a.stock) - Number(b.stock)),
    [products],
  )

  return (
    <div className="space-y-8">
      <section aria-label="Số liệu tổng quan" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Stat
          label="Sản phẩm"
          value={products.length.toLocaleString('vi-VN')}
          hint={`${stats.visible} đang hiển thị trên cửa hàng`}
        />
        <Stat
          label="Danh mục"
          value={categories.length.toLocaleString('vi-VN')}
          hint={`${stats.categoriesVisible} đang hiển thị trên cửa hàng`}
        />
        <Stat
          label="Tồn kho"
          value={stats.stock.toLocaleString('vi-VN')}
          hint="Tổng số món còn lại trong catalog"
        />
        <Stat
          label="Đơn hàng demo"
          value={orders.length.toLocaleString('vi-VN')}
          hint="Tạo khi khách bấm Thanh toán trong giỏ"
        />
        <Stat
          label="Doanh thu ước tính"
          value={money(stats.revenue)}
          hint="Tổng đã gồm VAT và vận chuyển"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="border border-line bg-ink-2" aria-labelledby="low-stock-title">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
            <h2 id="low-stock-title" className="display text-[1.2rem] text-cream">
              Sắp hết hàng
            </h2>
            <button type="button" onClick={() => onNavigate('products')} className="link-quiet">
              Quản lý
            </button>
          </div>

          {lowStock.length === 0 ? (
            <p className="px-5 py-8 text-[13px] text-muted">
              Mọi sản phẩm đều còn trên 5 món trong kho.
            </p>
          ) : (
            <ul className="divide-y divide-line/80">
              {lowStock.slice(0, 5).map((product) => (
                <li key={product.id} className="flex items-center gap-4 px-5 py-3">
                  <img
                    src={product.image}
                    alt=""
                    width="40"
                    height="48"
                    loading="lazy"
                    className="h-12 w-10 shrink-0 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] text-cream">{product.name}</p>
                    <p className="text-[11px] text-muted">{product.category}</p>
                  </div>
                  <span
                    className={`text-[12px] tabular-nums ${
                      Number(product.stock) <= 3 ? 'text-[#e6a18c]' : 'text-gold-2'
                    }`}
                  >
                    còn {Number(product.stock) || 0}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border border-line bg-ink-2" aria-labelledby="recent-orders-title">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
            <h2 id="recent-orders-title" className="display text-[1.2rem] text-cream">
              Đơn gần đây
            </h2>
            <button type="button" onClick={() => onNavigate('orders')} className="link-quiet">
              Xem tất cả
            </button>
          </div>

          {orders.length === 0 ? (
            <p className="px-5 py-8 text-[13px] leading-relaxed text-muted">
              Chưa có đơn nào. Thêm món vào giỏ ở cửa hàng rồi bấm Thanh toán để tạo đơn demo.
            </p>
          ) : (
            <ul className="divide-y divide-line/80">
              {orders.slice(0, 5).map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-4 px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] tabular-nums text-cream">{order.id}</p>
                    <p className="text-[11px] text-muted">{formatDate(order.createdAt)}</p>
                  </div>
                  <span className="shrink-0 text-[12px] tabular-nums text-gold-2">
                    {money(order.total)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="border border-line bg-ink-2" aria-labelledby="subscribers-title">
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <h2 id="subscribers-title" className="display text-[1.2rem] text-cream">
            Đăng ký nhận tin
          </h2>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted tabular-nums">
            {subscribers.length.toLocaleString('vi-VN')} email
          </span>
        </div>

        {subscribers.length === 0 ? (
          <p className="px-5 py-8 text-[13px] text-muted">
            Chưa có ai đăng ký. Form ở cuối trang chủ sẽ lưu email vào đây.
          </p>
        ) : (
          <ul className="divide-y divide-line/80">
            {subscribers.slice(0, 6).map((subscriber) => (
              <li
                key={subscriber.email}
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-3"
              >
                <span className="text-[12px] text-cream">{subscriber.email}</span>
                <span className="text-[11px] text-muted">{formatDate(subscriber.createdAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
