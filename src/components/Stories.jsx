import { useState } from 'react'
import { testimonials } from '../lib/data'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Stories() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  const move = (delta) => {
    setIndex((current) => (current + delta + testimonials.length) % testimonials.length)
  }

  return (
    <section id="reviews" className="border-t border-line/70 py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="text-center">
          <p className="eyebrow">(Reviews)</p>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)] text-cream">
            Stories of Elegance
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <img
              src="/images/testimonial.jpg"
              alt="A collector photographed in profile, wearing a layered diamond necklace"
              loading="lazy"
              width="700"
              height="933"
              className="aspect-[3/4] w-full object-cover"
            />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div aria-live="polite">
              <span
                aria-hidden="true"
                className="display block text-[4rem] leading-[0.6] text-gold/60"
              >
                &ldquo;
              </span>
              <blockquote className="accent mt-4 text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.45] text-cream/90">
                {active.quote}
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-[11px] tracking-[0.12em] text-gold-2"
                >
                  {active.initials}
                </span>
                <div>
                  <p className="text-sm text-cream">{active.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-muted">
                    {active.meta}
                  </p>
                </div>
                <div className="ml-auto text-right">
                  <div className="flex justify-end gap-1 text-gold" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" size={11} />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] tabular-nums text-muted">
                    {active.rating} / 5
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous review"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream transition-colors duration-300 hover:border-gold hover:text-gold-2"
              >
                <Icon name="arrowLeft" size={15} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next review"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream transition-colors duration-300 hover:border-gold hover:text-gold-2"
              >
                <Icon name="arrowRight" size={15} />
              </button>
              <span className="ml-2 text-[10px] uppercase tracking-[0.22em] text-muted tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </span>
            </div>

            <p className="mt-8 max-w-sm border-t border-line/80 pt-5 text-[12px] leading-relaxed text-muted">
              Complimentary shipping on orders over $300. Timeless elegance is one click away.
            </p>
          </Reveal>

          <Reveal delay={160} className="hidden lg:col-span-3 lg:block">
            <img
              src="/images/earring-detail.jpg"
              alt="Macro detail of a gold and diamond drop earring"
              loading="lazy"
              width="520"
              height="693"
              className="aspect-[3/4] w-full object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
