import Reveal from './Reveal'
import Icon from './Icon'

export default function Statement() {
  return (
    <section id="maison" className="relative overflow-hidden py-24 lg:py-36">
      <div className="container-luxe">
        <Reveal className="grid items-start gap-6 sm:grid-cols-2">
          <p className="max-w-[24rem] text-[15px] leading-relaxed text-cream/70">
            Every piece begins as a drawing, then a wax model, then a week on the bench in Antwerp.
          </p>
          <p className="eyebrow sm:text-right">(The maison)</p>
        </Reveal>

        <div className="relative mt-14 lg:mt-20">
          <figure className="absolute left-0 top-4 hidden w-[160px] xl:block">
            <img
              src="/images/statement-ear.jpg"
              alt="Close-up of a gold earring resting against the jaw"
              loading="lazy"
              width="160"
              height="160"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">
              Detail 01 — the ear
            </figcaption>
          </figure>

          <figure className="absolute bottom-0 right-0 hidden w-[176px] xl:block">
            <img
              src="/images/statement-neck.jpg"
              alt="Layered gold necklaces worn over a black neckline"
              loading="lazy"
              width="176"
              height="176"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">
              Detail 02 — the neckline
            </figcaption>
          </figure>

          <Reveal
            as="h2"
            className="display mx-auto max-w-[46rem] text-center text-[clamp(2.3rem,5.2vw,4.6rem)] text-cream"
          >
            Timeless beauty
            <span className="mx-3 inline-block h-[0.7em] w-[0.7em] overflow-hidden rounded-full align-middle ring-1 ring-gold/40 sm:mx-5">
              <img
                src="/images/product-cuff.jpg"
                alt=""
                loading="lazy"
                width="120"
                height="120"
                className="h-full w-full object-cover"
              />
            </span>
            for every one
            <br className="hidden sm:block" /> of your special moments.
          </Reveal>

          <Reveal className="mt-14 flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-end">
            <p className="max-w-xs text-[14px] leading-relaxed text-muted">
              Find the piece that feels uniquely yours — designed to shine long after the moment
              has passed.
            </p>
            <a href="#collection" className="link-quiet shrink-0">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Our collection
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
