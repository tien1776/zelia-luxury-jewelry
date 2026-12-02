import { useState } from 'react'
import { addSubscriber } from '../admin/adminStore'
import Reveal from './Reveal'
import Icon from './Icon'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (event) => {
    event.preventDefault()

    if (!EMAIL.test(email.trim())) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.')
      setSent(false)
      return
    }

    setError('')
    addSubscriber(email.trim())
    setSent(true)
    setEmail('')
  }

  return (
    <section id="newsletter" className="border-y border-line/70 bg-ink-2 py-20 lg:py-24">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="eyebrow">(Danh sách riêng)</p>
          <h2 className="display mt-5 text-[clamp(2.1rem,4.2vw,3.2rem)] text-cream">
            Sưu tầm có ý nghĩa.
            <br />
            <span className="accent text-gold-2">Tỏa sáng tự tin.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-muted">
            Mẫu mới, ghi chép từ xưởng và những buổi xem riêng. Bốn lá thư một năm, không hơn.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-9">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Địa chỉ email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (error) setError('')
                  }}
                  placeholder="ban@vidu.com"
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'newsletter-error' : 'newsletter-note'}
                  className="h-[52px] w-full border border-cream/20 bg-transparent px-5 text-sm text-cream placeholder:text-muted/70 transition-colors duration-300 focus:border-gold focus:outline-none"
                />
              </div>
              <button type="submit" className="btn btn-primary h-[52px] px-8">
                Đăng ký
                <Icon name="arrowRight" size={14} />
              </button>
            </div>

            <p
              id="newsletter-error"
              role="alert"
              className={`mt-3 text-left text-[12px] text-gold-2 ${error ? '' : 'sr-only'}`}
            >
              {error}
            </p>

            <p id="newsletter-note" className="mt-3 text-[11px] text-muted">
              {sent ? (
                <span className="inline-flex items-center gap-2 text-cream/80">
                  <Icon name="check" size={13} className="text-gold" />
                  Cảm ơn bạn — lá thư đầu tiên sẽ đến cùng bộ sưu tập mùa đông.
                </span>
              ) : (
                'Không chuyển tiếp, không chia sẻ. Hủy đăng ký chỉ với một cú nhấp.'
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
