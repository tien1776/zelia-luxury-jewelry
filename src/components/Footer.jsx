import { footerMaison, footerShop } from '../lib/data'
import Icon from './Icon'

const socials = [
  { name: 'Instagram', icon: 'instagram' },
  { name: 'Facebook', icon: 'facebook' },
  { name: 'X', icon: 'x' },
  { name: 'YouTube', icon: 'youtube' },
]

const legal = ['Quyền riêng tư', 'Điều khoản', 'Vận chuyển & đổi trả']

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-20">
      <div className="container-luxe">
        <div className="grid gap-12 border-b border-line pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p
              className="display text-[1.5rem] leading-none tracking-[0.36em] text-cream"
              style={{ paddingLeft: '0.36em' }}
            >
              ZÉLIA
            </p>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted">
              Trang sức cao cấp, hoàn thiện thủ công trong một xưởng duy nhất tại Antwerp. Đeo mỗi
              ngày, giữ qua nhiều thế hệ.
            </p>
            <address className="mt-5 text-[13px] not-italic leading-relaxed text-muted">
              Kammenstraat 18
              <br />
              2000 Antwerp, Bỉ
            </address>
          </div>

          <nav aria-label="Mua sắm" className="lg:col-span-2">
            <h2 className="eyebrow">Mua sắm</h2>
            <ul className="mt-5 space-y-3">
              {footerShop.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-cream/75 transition-colors duration-300 hover:text-gold-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Nhà Zélia" className="lg:col-span-2">
            <h2 className="eyebrow">Nhà Zélia</h2>
            <ul className="mt-5 space-y-3">
              {footerMaison.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-cream/75 transition-colors duration-300 hover:text-gold-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="eyebrow">Liên hệ</h2>
            <ul className="mt-5 space-y-3 text-[13px] text-cream/75">
              <li>
                <a
                  href="mailto:hello@zeliajewelry.com"
                  className="transition-colors duration-300 hover:text-gold-2"
                >
                  hello@zeliajewelry.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+3234567890"
                  className="tabular-nums transition-colors duration-300 hover:text-gold-2"
                >
                  +32 3 456 78 90
                </a>
              </li>
              <li className="pt-1 text-[12px] leading-relaxed text-muted">
                Thứ Ba – Thứ Bảy, 10:00–18:00
                <br />
                Xem riêng theo hẹn
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow">Theo dõi</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href="#top"
                    className="group flex items-center gap-2 text-[12px] text-cream/75 transition-colors duration-300 hover:text-gold-2"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-cream/15 transition-colors duration-300 group-hover:border-gold/60">
                      <Icon name={social.icon} size={12} />
                    </span>
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-muted">© 2026 Zélia Maison BV. Bảo lưu mọi quyền.</p>
          <ul className="flex flex-wrap gap-6">
            {legal.map((item) => (
              <li key={item}>
                <a
                  href="#top"
                  className="text-[11px] text-muted transition-colors duration-300 hover:text-gold-2"
                >
                  {item}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/admin"
                className="text-[11px] text-muted transition-colors duration-300 hover:text-gold-2"
              >
                Quản trị
              </a>
            </li>
          </ul>
        </div>

        <p
          aria-hidden="true"
          className="display select-none pt-6 text-center text-[clamp(3.6rem,15vw,12rem)] leading-[0.78] tracking-[0.02em] text-cream/[0.055]"
        >
          ZÉLIA
        </p>
      </div>
    </footer>
  )
}
