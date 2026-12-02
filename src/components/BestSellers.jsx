import { useMemo, useState } from 'react'
import { money } from '../lib/data'
import { getSlotProducts } from '../admin/adminStore'
import { useCart } from '../lib/cart'
import Reveal from './Reveal'
import Icon from './Icon'

export default function BestSellers() {
  const [index, setIndex] = useState(0)
  const { add } = useCart()
  const pieces = useMemo(() => getSlotProducts('bestseller'), [])
  const piece = pieces[index] ?? pieces[0]

  const move = (delta) => {
    if (pieces.length < 2) return
    setIndex((current) => (current + delta + pieces.length) % pieces.length)
  }

  if (!piece) return null

  return (
    <section className="border-t border-line/70 py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-cream">Được yêu thích nhất</h2>
          <a href="#collection" className="link-quiet border-b border-cream/20 pb-1">
            Xem tất cả
            <Icon name="arrowUpRight" size={14} />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <figure className="relative overflow-hidden bg-ink-3">
              <img
                src="/images/bestseller.jpg"
                alt="Người mẫu trong khăn voan, ánh sáng chiếu ngang, đeo trang sức vàng xếp lớp"
                loading="lazy"
                width="1400"
                height="1750"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[5/6]"
              />
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-cream/70">
                <span className="diamond" aria-hidden="true" />
                Chiến dịch — Đông 2026
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100} className="flex flex-col justify-center lg:col-span-5 lg:pl-6">
            <p className="eyebrow flex items-center gap-3">
              <span className="diamond" aria-hidden="true" />
              Mẫu {String(index + 1).padStart(2, '0')}
            </p>

            <h3 className="display mt-5 text-[clamp(2rem,3.4vw,2.9rem)] text-cream">{piece.name}</h3>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-muted">{piece.material}</p>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/70">{piece.description}</p>

            <p className="mt-8 text-[1.6rem] tabular-nums text-cream">{money(piece.price)}</p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button type="button" onClick={() => add(piece)} className="btn btn-primary">
                <Icon name="plus" size={14} />
                Thêm vào giỏ
              </button>
              <a href="#collection" className="link-quiet">
                Đặt lịch xem
              </a>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Mẫu bán chạy trước"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream transition-colors duration-300 hover:border-gold hover:text-gold-2"
              >
                <Icon name="arrowLeft" size={15} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Mẫu bán chạy tiếp theo"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream transition-colors duration-300 hover:border-gold hover:text-gold-2"
              >
                <Icon name="arrowRight" size={15} />
              </button>
              <span className="ml-2 text-[10px] uppercase tracking-[0.22em] text-muted tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(pieces.length).padStart(2, '0')}
              </span>
            </div>

            <img
              key={piece.image}
              src={piece.image}
              alt={`${piece.name} chụp trên nền tối`}
              loading="lazy"
              width="420"
              height="280"
              className="mt-10 hidden h-32 w-full max-w-xs object-cover lg:block"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
