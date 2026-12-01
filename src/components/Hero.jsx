import { heroLabels } from '../lib/data'
import Icon from './Icon'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Bàn tay đeo ba chiếc nhẫn vàng 18k hoàn thiện thủ công, nổi bật trên nền tối"
          className="h-full w-full object-cover object-[64%_center]"
          fetchPriority="high"
          width="1400"
          height="2100"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,4,3,0.94)_0%,rgba(5,4,3,0.82)_32%,rgba(5,4,3,0.32)_68%,rgba(5,4,3,0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,var(--color-ink)_0%,transparent_100%)]" />
      </div>

      <div className="container-luxe relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32 lg:pt-40">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-cream/60">Trang sức cao cấp · Antwerp</p>
            <h1 className="mt-6">
              <span className="display block text-[clamp(3.6rem,9vw,7.6rem)] text-cream">
                Thanh lịch
              </span>
              <span className="accent mt-2 block text-[clamp(3.2rem,7.4vw,6.2rem)] leading-[0.95] text-gold-2">
                kiêu sa
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-cream/75">
              Chế tác thủ công tỉ mỉ, chất liệu tuyển chọn — cho một vẻ thanh lịch bền lâu cùng
              năm tháng.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#collection" className="btn btn-primary">
                Mua ngay
                <Icon name="arrowRight" size={15} />
              </a>
              <a href="#maison" className="btn btn-ghost">
                Xem chi tiết
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <ul className="grid grid-cols-2 gap-y-4 border-t border-cream/12 pt-5 sm:grid-cols-4">
            {heroLabels.map((label) => (
              <li key={label} className="flex items-center gap-3">
                <span className="diamond" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-cream/50">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
