import { useMemo } from 'react'
import { getCategories, getProducts } from '../admin/adminStore'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Categories({ active = 'all', onSelect }) {
  const categories = useMemo(
    () => getCategories().filter((category) => category.visible !== false),
    [],
  )
  const products = useMemo(
    () => getProducts().filter((product) => product.visible !== false),
    [],
  )

  const countFor = (name) => products.filter((product) => product.category === name).length

  const select = (name) => {
    onSelect?.(name)
    const target = document.getElementById('collection')
    if (!target) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  if (!categories.length) return null

  return (
    <section id="categories" className="border-t border-line/70 py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="diamond" aria-hidden="true" />
              Danh mục
            </p>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)] text-cream">
              Tìm món của riêng bạn
            </h2>
          </div>
          <button
            type="button"
            onClick={() => select('all')}
            className="link-quiet border-b border-cream/20 pb-1"
          >
            Xem tất cả
            <Icon name="arrowUpRight" size={14} />
          </button>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:mt-14 lg:grid-cols-5 lg:gap-6">
          {categories.map((category, index) => {
            const isActive = active === category.name
            const count = countFor(category.name)

            return (
              <Reveal key={category.id} delay={index * 70}>
                <button
                  type="button"
                  onClick={() => select(category.name)}
                  aria-pressed={isActive}
                  className="group block w-full text-left"
                >
                  <span
                    className={`relative block aspect-[4/5] overflow-hidden bg-ink-3 transition-shadow duration-300 ${
                      isActive ? 'ring-1 ring-gold' : ''
                    }`}
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      width="500"
                      height="625"
                      className="h-full w-full object-cover opacity-90 transition duration-700 ease-luxe group-hover:scale-[1.04] group-hover:opacity-100"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent px-3 pb-3 pt-12">
                      <span className="display text-[1.1rem] leading-tight text-cream">
                        {category.name}
                      </span>
                      <span className="text-[10px] tabular-nums text-cream/70">{count}</span>
                    </span>
                  </span>

                  <span className="mt-3 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-muted">
                    {isActive ? 'Đang lọc' : 'Xem danh mục'}
                    <Icon name="arrowUpRight" size={12} />
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
