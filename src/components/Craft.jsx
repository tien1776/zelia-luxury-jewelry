import { craftPoints } from '../lib/data'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Craft() {
  return (
    <section id="craft" className="border-t border-line/70 py-20 lg:py-28">
      <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <figure>
            <div className="overflow-hidden bg-ink-3">
              <img
                src="/images/atelier.jpg"
                alt="A jeweller setting a stone into a gold ring at a worn wooden bench"
                loading="lazy"
                width="1400"
                height="1750"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-muted">
              <span className="diamond" aria-hidden="true" />
              The bench, Antwerp — 07:40
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={100} className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">(The atelier)</p>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)] text-cream">
            Made by hand, in one room.
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/70">
            Six people, one bench each, no production line. A ring passes through the same four
            hands from cast to final polish, which is why no two pieces leave identical.
          </p>

          <dl className="mt-10 divide-y divide-line/80 border-y border-line/80">
            {craftPoints.map((point) => (
              <div key={point.n} className="flex items-start gap-6 py-5">
                <dt className="w-8 shrink-0 pt-0.5 text-[11px] tracking-[0.18em] text-gold-2 tabular-nums">
                  {point.n}
                </dt>
                <div>
                  <p className="text-[15px] text-cream">{point.title}</p>
                  <dd className="mt-1 text-[13px] leading-relaxed text-muted">{point.text}</dd>
                </div>
              </div>
            ))}
          </dl>

          <a href="#collection" className="link-quiet mt-8">
            Read the craft notes
            <Icon name="arrowRight" size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
