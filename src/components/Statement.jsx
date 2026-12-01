import Reveal from './Reveal'
import Icon from './Icon'

export default function Statement() {
  return (
    <section id="maison" className="relative overflow-hidden py-24 lg:py-36">
      <div className="container-luxe">
        <Reveal className="grid items-start gap-6 sm:grid-cols-2">
          <p className="max-w-[26rem] text-[15px] leading-relaxed text-cream/70">
            Mỗi món trang sức bắt đầu từ một bản phác thảo, rồi khuôn sáp, rồi cả tuần bên bàn
            nguội ở Antwerp.
          </p>
          <p className="eyebrow sm:text-right">(Nhà Zélia)</p>
        </Reveal>

        <div className="relative mt-14 lg:mt-20">
          <figure className="absolute left-0 top-4 hidden w-[160px] xl:block">
            <img
              src="/images/statement-ear.jpg"
              alt="Cận cảnh bông tai vàng đặt sát đường viền hàm"
              loading="lazy"
              width="160"
              height="160"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">
              Chi tiết 01 — bông tai
            </figcaption>
          </figure>

          <figure className="absolute bottom-0 right-0 hidden w-[176px] xl:block">
            <img
              src="/images/statement-neck.jpg"
              alt="Những sợi dây chuyền vàng xếp lớp trên nền cổ áo đen"
              loading="lazy"
              width="176"
              height="176"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">
              Chi tiết 02 — vùng cổ
            </figcaption>
          </figure>

          <Reveal
            as="h2"
            className="display mx-auto max-w-[50rem] text-center text-[clamp(2.1rem,4.6vw,4.1rem)] text-cream"
          >
            Vẻ đẹp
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
            vượt thời gian
            <br className="hidden sm:block" /> cho mọi khoảnh khắc đáng nhớ.
          </Reveal>

          <Reveal className="mt-14 flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-end">
            <p className="max-w-xs text-[14px] leading-relaxed text-muted">
              Tìm món trang sức thuộc về riêng bạn — được thiết kế để tỏa sáng lâu sau khoảnh khắc
              ấy.
            </p>
            <a href="#collection" className="link-quiet shrink-0">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Bộ sưu tập
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
