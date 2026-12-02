import { useMemo, useState } from 'react'
import { countByCategory, isVisible, money } from '../lib/data'
import { getCategories, getProducts, pickSlotProducts } from '../admin/adminStore'
import { useCart } from '../lib/cart'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import Icon from './Icon'

const chipClass = (active) =>
  `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
    active
      ? 'border-gold/70 text-gold-2'
      : 'border-line text-muted hover:border-cream/30 hover:text-cream'
  }`

export default function Collection({ category = 'all', onCategoryChange = () => {} }) {
  const [index, setIndex] = useState(0)
  const { add } = useCart()
  // One catalog read feeds the slots, the filter and the counts.
  const catalog = useMemo(() => getProducts(), [])
  const signatureSlides = useMemo(() => pickSlotProducts(catalog, 'signature'), [catalog])
  const collectionPieces = useMemo(() => pickSlotProducts(catalog, 'collection'), [catalog])
  const collectionShelf = useMemo(() => pickSlotProducts(catalog, 'shelf'), [catalog])
  const categories = useMemo(() => getCategories().filter(isVisible), [])
  const products = useMemo(() => catalog.filter(isVisible), [catalog])
  const counts = useMemo(() => countByCategory(products), [products])

  const active =
    signatureSlides[index] ?? signatureSlides[0] ?? collectionPieces[0] ?? collectionShelf[0]
  const slides = signatureSlides.length ? signatureSlides : active ? [active] : []
  const activeCategory = categories.find((entry) => entry.name === category)
  const filtering = Boolean(activeCategory)
  const filtered = filtering
    ? products.filter((entry) => entry.category === activeCategory.name)
    : []

  const countFor = (name) => counts[name] ?? 0

  const move = (delta) => {
    if (slides.length < 2) return
    setIndex((current) => (current + delta + slides.length) % slides.length)
  }

  const choose = (name) => {
    onCategoryChange(name)
    setIndex(0)
  }

  if (!active && !filtering) return null

  return (
    <section id="collection" className="border-t border-line/70 py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="diamond" aria-hidden="true" />
              Bộ sưu tập
            </p>
            <h2 className="display mt-5 text-[clamp(2.4rem,4.6vw,3.8rem)] text-cream">
              Tuyển chọn của Zélia
            </h2>
          </div>
          <button
            type="button"
            onClick={() => choose('all')}
            className="link-quiet border-b border-cream/20 pb-1"
          >
            Xem tất cả
            <Icon name="arrowUpRight" size={14} />
          </button>
        </Reveal>

        {categories.length > 0 && (
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Lọc sản phẩm theo danh mục"
          >
            <button
              type="button"
              onClick={() => choose('all')}
              aria-pressed={!filtering}
              className={chipClass(!filtering)}
            >
              Tất cả
              <span className="tabular-nums opacity-70">{products.length}</span>
            </button>

            {categories.map((entry) => {
              const isActive = category === entry.name

              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => choose(entry.name)}
                  aria-pressed={isActive}
                  className={chipClass(isActive)}
                >
                  {entry.name}
                  <span className="tabular-nums opacity-70">{countFor(entry.name)}</span>
                </button>
              )
            })}
          </div>
        )}

        {filtering ? (
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
              <p className="text-[12px] text-muted">
                Danh mục <span className="text-cream">{activeCategory.name}</span> ·{' '}
                <span className="tabular-nums">{filtered.length}</span> món
              </p>
              <button type="button" onClick={() => choose('all')} className="link-quiet">
                Xóa lọc
              </button>
            </div>

            {filtered.length > 0 ? (
              <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {filtered.map((piece, i) => (
                  <Reveal key={piece.id} delay={i * 70}>
                    <ProductCard item={piece} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mt-8 flex flex-col items-center gap-4 border border-line bg-ink-2 px-6 py-14 text-center">
                <span className="diamond" aria-hidden="true" />
                <p className="display text-[1.4rem] text-cream">Danh mục này chưa có sản phẩm.</p>
                <p className="max-w-sm text-[13px] leading-relaxed text-muted">
                  Chúng tôi đang hoàn thiện thêm mẫu mới. Trong lúc chờ, xem toàn bộ tuyển chọn.
                </p>
                <button type="button" onClick={() => choose('all')} className="btn btn-ghost mt-1">
                  Xem tất cả sản phẩm
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
              <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
                <div className="relative">
                  <div className="aspect-[3/4] overflow-hidden rounded-full bg-ink-3">
                    <img
                      key={active.image}
                      src={active.image}
                      alt={active.alt ?? `${active.name} — trang sức ZÉLIA`}
                      loading="lazy"
                      width="700"
                      height="933"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Món chủ đạo trước"
                    disabled={slides.length < 2}
                    className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/25 bg-ink/60 text-cream backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold-2 disabled:hidden"
                  >
                    <Icon name="arrowLeft" size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Món chủ đạo tiếp theo"
                    disabled={slides.length < 2}
                    className="absolute right-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/25 bg-ink/60 text-cream backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold-2 disabled:hidden"
                  >
                    <Icon name="arrowRight" size={16} />
                  </button>
                </div>

                <div className="mt-6 flex items-start justify-between gap-6" aria-live="polite">
                  <div>
                    <h3 className="display text-[1.6rem] text-cream">{active.name}</h3>
                    <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                      {active.description}
                    </p>
                    <button type="button" onClick={() => add(active)} className="link-quiet mt-4">
                      <Icon name="plus" size={13} />
                      Thêm vào giỏ
                    </button>
                  </div>
                  <span className="shrink-0 text-[13px] tabular-nums text-cream/90">
                    {money(active.price)}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-muted tabular-nums">
                  <span className="text-gold-2">{String(index + 1).padStart(2, '0')}</span>
                  <span className="h-px w-12 bg-line" aria-hidden="true" />
                  <span>{String(slides.length).padStart(2, '0')}</span>
                </div>
              </Reveal>

              <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
                {collectionPieces.map((piece, i) => (
                  <Reveal key={piece.id} delay={i * 90}>
                    <ProductCard item={piece} />
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
              {collectionShelf.map((item, i) => (
                <Reveal key={item.id} delay={i * 70}>
                  <ProductCard item={item} variant="compact" />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
