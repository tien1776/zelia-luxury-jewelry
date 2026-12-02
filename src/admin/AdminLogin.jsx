import { useState } from 'react'
import { login } from './adminStore'
import Icon from '../components/Icon'

export default function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()

    if (login(password)) {
      setError('')
      onSuccess()
      return
    }

    setError('Mật khẩu không đúng. Vui lòng thử lại.')
  }

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-6 py-16">
      <div className="w-full max-w-sm">
        <p
          className="display text-center text-[1.65rem] leading-none tracking-[0.38em] text-cream"
          style={{ paddingLeft: '0.38em' }}
        >
          ZÉLIA
        </p>
        <p className="eyebrow mt-3 text-center">Bảng quản trị</p>

        <form onSubmit={onSubmit} className="mt-8 border border-line bg-ink-2 p-7" noValidate>
          <label htmlFor="admin-password" className="eyebrow block">
            Mật khẩu
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              if (error) setError('')
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'admin-error' : 'admin-hint'}
            className="mt-3 w-full border border-line bg-ink px-4 py-3 text-[14px] text-cream outline-none transition-colors duration-300 focus:border-gold"
          />

          <button type="submit" className="btn btn-primary mt-5 w-full">
            Đăng nhập
            <Icon name="arrowRight" size={14} />
          </button>

          <p id="admin-hint" className="mt-4 text-[11px] leading-relaxed text-muted">
            Bản demo client-side: mật khẩu mặc định là{' '}
            <code className="text-gold-2">123456</code>. Không dùng mật khẩu thật và không dùng
            cho dữ liệu thật.
          </p>

          <p
            id="admin-error"
            role="alert"
            className={`mt-2 text-[12px] text-[#e6a18c] ${error ? '' : 'sr-only'}`}
          >
            {error}
          </p>
        </form>

        <a href="/" className="link-quiet mt-6 w-full justify-center">
          <Icon name="arrowLeft" size={13} />
          Về cửa hàng
        </a>
      </div>
    </main>
  )
}
