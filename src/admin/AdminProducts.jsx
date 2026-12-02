import { useEffect, useState } from 'react'
import { PRODUCT_SLOTS, imageOptions, money } from '../lib/data'
import { getCategories, getProducts, resetProducts, saveProducts } from './adminStore'

const field =
  'mt-2 w-full border border-line bg-ink px-3 py-2.5 text-[13px] text-cream outline-none transition-colors duration-300 focus:border-gold'
const labelClass = 'eyebrow block'

const slotLabel = Object.fromEntries(PRODUCT_SLOTS.map((slot) => [slot.id, slot.label]))

function blankProduct() {
  return {
    id: `piece-${Date.now().toString(36)}`,
    name: '',
    price: '',
    category: 'Nhẫn',
    material: '',
    description: '',
    image: imageOptions[0].value,
    stock: '0',
    visible: true,
    slots: ['collection'],
  }
}

export default function AdminProducts() {
  const [products, setProducts] = useState(() => getProducts())
  const [categoryNames] = useState(() => {
    const names = getCategories().map((category) => category.name)
    return names.length ? names : ['Khác']
  })
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const commit = (next, message) => {
    saveProducts(next)
    setProducts(next)
    setNotice(message)
  }

  const openNew = () => {
    setError('')
    setDraft({ ...blankProduct(), category: categoryNames[0] ?? 'Khác' })
  }

  const openEdit = (product) => {
    setError('')
    setDraft({
      ...product,
      name: product.name ?? '',
      category: product.category ?? '',
      material: product.material ?? '',
      description: product.description ?? '',
      price: String(product.price ?? ''),
      stock: String(product.stock ?? 0),
      slots: [...(product.slots ?? [])],
    })
  }

  const closeForm = () => {
    setDraft(null)
    setError('')
  }

  const toggleSlot = (slot) => {
    setDraft((current) => ({
      ...current,
      slots: current.slots.includes(slot)
        ? current.slots.filter((entry) => entry !== slot)
        : [...current.slots, slot],
    }))
  }

  const onSave = (event) => {
    event.preventDefault()

    if (String(draft.price).trim() === '') {
      setError('Giá không được để trống.')
      return
    }

    const price = Number(draft.price)
    const stock = Number(draft.stock)

    if (!draft.name.trim()) {
      setError('Tên sản phẩm là bắt buộc.')
      return
    }

    if (!Number.isFinite(price) || price < 0) {
      setError('Giá phải là một số không âm.')
      return
    }

    if (!Number.isFinite(stock) || stock < 0) {
      setError('Tồn kho phải là một số không âm.')
      return
    }

    const saved = {
      id: draft.id,
      name: draft.name.trim(),
      price: Math.round(price),
      category: draft.category.trim() || 'Khác',
      material: draft.material.trim(),
      description: draft.description.trim(),
      image: draft.image,
      stock: Math.round(stock),
      visible: Boolean(draft.visible),
      slots: draft.slots,
    }

    const exists = products.some((product) => product.id === saved.id)
    const next = exists
      ? products.map((product) => (product.id === saved.id ? saved : product))
      : [saved, ...products]

    commit(next, exists ? `Đã cập nhật ${saved.name}.` : `Đã thêm ${saved.name}.`)
    closeForm()
  }

  const toggleVisible = (product) => {
    const nextVisible = product.visible === false
    const next = products.map((entry) =>
      entry.id === product.id ? { ...entry, visible: nextVisible } : entry,
    )
    commit(next, `${nextVisible ? 'Đã hiện' : 'Đã ẩn'} ${product.name}.`)
  }

  const removeProduct = (product) => {
    if (!window.confirm(`Xóa "${product.name}" khỏi catalog?`)) return

    commit(
      products.filter((entry) => entry.id !== product.id),
      `Đã xóa ${product.name}.`,
    )

    if (draft?.id === product.id) closeForm()
  }

  const restoreDefaults = () => {
    if (!window.confirm('Khôi phục toàn bộ sản phẩm về dữ liệu gốc?')) return

    resetProducts()
    setProducts(getProducts())
    setDraft(null)
    setError('')
    setNotice('Đã khôi phục catalog mặc định.')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-[12px] leading-relaxed text-muted">
          Sửa trực tiếp catalog dùng chung cho cửa hàng. Thay đổi lưu trên trình duyệt này và áp dụng
          ngay khi tải lại trang chủ.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={restoreDefaults} className="btn btn-ghost px-4 py-2">
            Khôi phục mặc định
          </button>
          <button type="button" onClick={openNew} className="btn btn-primary px-4 py-2">
            Thêm sản phẩm
          </button>
        </div>
      </div>

      <p role="status" aria-live="polite" className="text-[12px] text-gold-2">
        {notice}
      </p>

      {draft && (
        <form
          onSubmit={onSave}
          noValidate
          aria-labelledby="product-form-title"
          className="border border-line bg-ink-2 p-5 lg:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="product-form-title" className="display text-[1.35rem] text-cream">
              {products.some((product) => product.id === draft.id) ? 'Sửa sản phẩm' : 'Sản phẩm mới'}
            </h2>
            <code className="text-[10px] uppercase tracking-[0.16em] text-muted">{draft.id}</code>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Tên sản phẩm
              <input
                type="text"
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                className={field}
                required
              />
            </label>

            <label className={labelClass}>
              Giá (USD)
              <input
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={draft.price}
                onChange={(event) => setDraft({ ...draft, price: event.target.value })}
                className={field}
                required
              />
            </label>

            <label className={labelClass}>
              Danh mục
              <select
                value={draft.category}
                onChange={(event) => setDraft({ ...draft, category: event.target.value })}
                className={field}
              >
                {categoryNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
                {draft.category && !categoryNames.includes(draft.category) && (
                  <option value={draft.category}>{draft.category} (chưa có trong danh mục)</option>
                )}
              </select>
            </label>

            <label className={labelClass}>
              Tồn kho
              <input
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={draft.stock}
                onChange={(event) => setDraft({ ...draft, stock: event.target.value })}
                className={field}
              />
            </label>

            <label className={labelClass}>
              Chất liệu
              <input
                type="text"
                value={draft.material}
                onChange={(event) => setDraft({ ...draft, material: event.target.value })}
                className={field}
              />
            </label>

            <label className={labelClass}>
              Ảnh
              <select
                value={draft.image}
                onChange={(event) => setDraft({ ...draft, image: event.target.value })}
                className={field}
              >
                {imageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className={`${labelClass} sm:col-span-2`}>
              Mô tả
              <textarea
                rows="3"
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                className={field}
              />
            </label>

            <fieldset className="sm:col-span-2">
              <legend className="eyebrow">Vị trí hiển thị</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {PRODUCT_SLOTS.map((slot) => {
                  const checked = draft.slots.includes(slot.id)

                  return (
                    <label
                      key={slot.id}
                      className={`flex cursor-pointer items-center gap-2 border px-3 py-2 text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                        checked
                          ? 'border-gold/60 text-gold-2'
                          : 'border-line text-muted hover:text-cream'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSlot(slot.id)}
                        className="h-3.5 w-3.5 accent-[#b8955b]"
                      />
                      {slot.label}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <label className="flex items-center gap-3 text-[12px] text-cream/80 sm:col-span-2">
              <input
                type="checkbox"
                checked={draft.visible}
                onChange={(event) => setDraft({ ...draft, visible: event.target.checked })}
                className="h-4 w-4 accent-[#b8955b]"
              />
              Hiển thị trên cửa hàng
            </label>
          </div>

          <p role="alert" className={`mt-4 text-[12px] text-[#e6a18c] ${error ? '' : 'sr-only'}`}>
            {error}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="submit" className="btn btn-primary px-5 py-2.5">
              Lưu sản phẩm
            </button>
            <button type="button" onClick={closeForm} className="btn btn-ghost px-5 py-2.5">
              Hủy
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto border border-line bg-ink-2">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption className="sr-only">Danh sách sản phẩm trong catalog</caption>
          <thead>
            <tr className="border-b border-line">
              {['Sản phẩm', 'Giá', 'Tồn kho', 'Vị trí', 'Hiển thị', 'Thao tác'].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-3 text-[10px] font-normal uppercase tracking-[0.18em] text-muted"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="px-4 py-10 text-center text-[13px] text-muted">
                  Catalog đang trống. Thêm sản phẩm mới hoặc khôi phục dữ liệu mặc định.
                </td>
              </tr>
            )}

            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-line/70 align-middle transition-colors duration-300 hover:bg-cream/[0.02]"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt=""
                      width="48"
                      height="56"
                      loading="lazy"
                      className="h-14 w-12 shrink-0 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] text-cream">{product.name}</p>
                      <p className="text-[11px] text-muted">{product.category}</p>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-[12px] tabular-nums text-cream/90">
                  {money(product.price)}
                </td>
                <td
                  className={`px-4 py-3 text-[12px] tabular-nums ${
                    Number(product.stock) <= 3 ? 'text-[#e6a18c]' : 'text-cream/90'
                  }`}
                >
                  {Number(product.stock) || 0}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {(product.slots ?? []).map((slot) => (
                      <span
                        key={slot}
                        className="border border-line px-1.5 py-0.5 text-[10px] text-muted"
                      >
                        {slotLabel[slot] ?? slot}
                      </span>
                    ))}
                    {(product.slots ?? []).length === 0 && (
                      <span className="text-[11px] text-muted">—</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleVisible(product)}
                    aria-label={`${product.visible === false ? 'Hiện' : 'Ẩn'} ${product.name}`}
                    className={`text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                      product.visible === false ? 'text-muted hover:text-cream' : 'text-gold-2'
                    }`}
                  >
                    {product.visible === false ? 'Đang ẩn' : 'Đang hiện'}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openEdit(product)}
                      aria-label={`Sửa ${product.name}`}
                      className="text-[11px] uppercase tracking-[0.14em] text-cream/80 transition-colors duration-300 hover:text-gold-2"
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => removeProduct(product)}
                      aria-label={`Xóa ${product.name}`}
                      className="text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-[#e6a18c]"
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
