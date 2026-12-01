import { money } from '../lib/data'
import { useCart } from '../lib/cart'
import Icon from './Icon'

export default function ProductCard({ item, variant = 'detail' }) {
  const { add } = useCart()
  const detailed = variant === 'detail'

  return (
    <article className="group">
      <a href="#collection" className="block overflow-hidden bg-ink-3" aria-label={`Xem ${item.name}`}>
        <img
          src={item.image}
          alt={`${item.name} — ${item.description ?? 'trang sức cao cấp của ZÉLIA'}`}
          loading="lazy"
          width="700"
          height="700"
          className="aspect-square w-full object-cover opacity-95 transition-opacity duration-500 group-hover:opacity-80"
        />
      </a>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="display text-[1.35rem] leading-tight text-cream">{item.name}</h3>
        <span className="shrink-0 text-[13px] tabular-nums text-cream/90">{money(item.price)}</span>
      </div>

      {detailed && (
        <>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.description}</p>
          <button type="button" onClick={() => add(item)} className="link-quiet mt-4">
            <Icon name="plus" size={13} />
            Thêm vào giỏ
          </button>
        </>
      )}
    </article>
  )
}
