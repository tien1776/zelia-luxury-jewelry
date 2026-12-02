const nav = [
  { id: 'dashboard', label: 'Tổng quan' },
  { id: 'products', label: 'Sản phẩm' },
  { id: 'categories', label: 'Danh mục' },
  { id: 'orders', label: 'Đơn hàng' },
]

export default function AdminLayout({ section, title, onNavigate, onSignOut, children }) {
  return (
    <div className="min-h-screen bg-ink text-cream lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-line bg-ink-2 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-4 px-6 py-5 lg:block lg:py-7">
          <a
            href="/"
            className="display text-[1.2rem] leading-none tracking-[0.34em] text-cream transition-colors duration-300 hover:text-gold-2"
            style={{ paddingLeft: '0.34em' }}
            aria-label="ZÉLIA — về cửa hàng"
          >
            ZÉLIA
          </a>
          <p className="text-[10px] uppercase tracking-[0.24em] text-muted lg:mt-3">
            Quản trị · Demo
          </p>
        </div>

        <nav aria-label="Điều hướng quản trị" className="px-3 pb-4 lg:px-3">
          <ul className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((item) => {
              const active = section === item.id

              return (
                <li key={item.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full whitespace-nowrap rounded-sm px-4 py-2.5 text-left text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 lg:px-4 ${
                      active
                        ? 'bg-cream/[0.06] text-gold-2'
                        : 'text-cream/70 hover:bg-cream/[0.04] hover:text-cream'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden border-t border-line px-6 py-5 lg:block">
          <p className="text-[11px] leading-relaxed text-muted">
            Dữ liệu demo lưu trong <code className="text-cream/80">localStorage</code> của trình
            duyệt này. Không có máy chủ, không có xác thực thật.
          </p>
          <a href="/" className="link-quiet mt-4">
            Xem cửa hàng
          </a>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-6 py-5 lg:px-10">
          <div>
            <p className="eyebrow">Bảng điều khiển</p>
            <h1 className="display mt-2 text-[clamp(1.6rem,2.6vw,2.1rem)] text-cream">{title}</h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-gold/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-2 sm:inline-flex">
              Chế độ demo
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-full border border-line px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-cream/75 transition-colors duration-300 hover:border-gold/60 hover:text-gold-2"
            >
              Đăng xuất
            </button>
          </div>
        </header>

        <main className="px-6 py-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  )
}
