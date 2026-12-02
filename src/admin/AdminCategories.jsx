import { useEffect, useState } from 'react'
import { imageOptions } from '../lib/data'
import {
  getCategories,
  getProducts,
  resetCategories,
  saveCategories,
  saveProducts,
} from './adminStore'

const field =
  'mt-2 w-full border border-line bg-ink px-3 py-2.5 text-[13px] text-cream outline-none transition-colors duration-300 focus:border-gold'
const labelClass = 'eyebrow block'

function blankCategory() {
  return {
    id: `cat-${Date.now().toString(36)}`,
    name: '',
    description: '',
    image: imageOptions[0].value,
    visible: true,
  }
}

export default function AdminCategories() {
  const [categories, setCategories] = useState(() => getCategories())
  const [products, setProducts] = useState(() => getProducts())
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const countFor = (name) => products.filter((product) => product.category === name).length

  const commit = (next, message) => {
    saveCategories(next)
    setCategories(next)
    setError('')
    setNotice(message)
  }

  const openNew = () => {
    setError('')
    setDraft(blankCategory())
  }

  const openEdit = (category) => {
    setError('')
    setDraft({
      ...category,
      name: category.name ?? '',
      description: category.description ?? '',
    })
  }

  const closeForm = () => {
    setDraft(null)
    setError('')
  }

  const onSave = (event) => {
    event.preventDefault()

    const name = draft.name.trim()
    if (!name) {
      setError('Tên danh mục là bắt buộc.')
      return
    }

    const duplicate = categories.some(
      (category) => category.id !== draft.id && category.name.trim().toLowerCase() === name.toLowerCase(),
    )
    if (duplicate) {
      setError('Tên danh mục này đã tồn tại.')
      return
    }

    const existing = categories.find((category) => category.id === draft.id)
    const oldName = existing?.name
    const saved = {
      id: draft.id,
      name,
      description: draft.description.trim(),
      image: draft.image,
      visible: Boolean(draft.visible),
    }

    const nextCategories = existing
      ? categories.map((category) => (category.id === saved.id ? saved : category))
      : [...categories, saved]

    // Products store the category name, so a rename has to follow through or
    // the filter would silently lose them.
    if (oldName && oldName !== saved.name) {
      const nextProducts = products.map((product) =>
        product.category === oldName ? { ...product, category: saved.name } : product,
      )
      saveProducts(nextProducts)
      setProducts(nextProducts)
    }

    commit(nextCategories, existing ? `Đã cập nhật ${saved.name}.` : `Đã thêm ${saved.name}.`)
    closeForm()
  }

  const toggleVisible = (category) => {
    const nextVisible = category.visible === false
    const next = categories.map((entry) =>
      entry.id === category.id ? { ...entry, visible: nextVisible } : entry,
    )
    commit(next, `${nextVisible ? 'Đã hiện' : 'Đã ẩn'} ${category.name}.`)
  }

  const removeCategory = (category) => {
    const count = countFor(category.name)

    if (count > 0) {
      setError(
        `Không thể xóa "${category.name}": còn ${count} sản phẩm. Hãy chuyển các sản phẩm sang danh mục khác trước.`,
      )
      return
    }

    if (!window.confirm(`Xóa danh mục "${category.name}"?`)) return

    commit(
      categories.filter((entry) => entry.id !== category.id),
      `Đã xóa ${category.name}.`,
    )

    if (draft?.id === category.id) closeForm()
  }

  const restoreDefaults = () => {
    if (
      !window.confirm(
        'Khôi phục danh mục mặc định? Tên danh mục đang dùng trong sản phẩm sẽ không tự đổi theo.',
      )
    ) {
      return
    }

    resetCategories()
    setCategories(getCategories())
    setDraft(null)
    setError('')
    setNotice('Đã khôi phục danh mục mặc định.')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-[12px] leading-relaxed text-muted">
          Danh mục hiển thị trên trang chủ và dùng để lọc sản phẩm. Đổi tên danh mục sẽ cập nhật luôn
          sản phẩm đang thuộc danh mục đó.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={restoreDefaults} className="btn btn-ghost px-4 py-2">
            Khôi phục mặc định
          </button>
          <button type="button" onClick={openNew} className="btn btn-primary px-4 py-2">
            Thêm danh mục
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
          aria-labelledby="category-form-title"
          className="border border-line bg-ink-2 p-5 lg:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="category-form-title" className="display text-[1.35rem] text-cream">
              {categories.some((category) => category.id === draft.id)
                ? 'Sửa danh mục'
                : 'Danh mục mới'}
            </h2>
            <code className="text-[10px] uppercase tracking-[0.16em] text-muted">{draft.id}</code>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Tên danh mục
              <input
                type="text"
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                className={field}
                required
              />
            </label>

            <label className={labelClass}>
              Ảnh danh mục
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
              Mô tả ngắn
              <textarea
                rows="2"
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                className={field}
              />
            </label>

            <label className="flex items-center gap-3 text-[12px] text-cream/80 sm:col-span-2">
              <input
                type="checkbox"
                checked={draft.visible}
                onChange={(event) => setDraft({ ...draft, visible: event.target.checked })}
                className="h-4 w-4 accent-[#b8955b]"
              />
              Hiển thị danh mục trên cửa hàng
            </label>
          </div>

          <p role="alert" className={`mt-4 text-[12px] text-[#e6a18c] ${error ? '' : 'sr-only'}`}>
            {error}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="submit" className="btn btn-primary px-5 py-2.5">
              Lưu danh mục
            </button>
            <button type="button" onClick={closeForm} className="btn btn-ghost px-5 py-2.5">
              Hủy
            </button>
          </div>
        </form>
      )}

      {error && !draft && (
        <p role="alert" className="border border-[#e6a18c]/40 px-4 py-3 text-[12px] text-[#e6a18c]">
          {error}
        </p>
      )}

      <div className="overflow-x-auto border border-line bg-ink-2">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <caption className="sr-only">Danh sách danh mục sản phẩm</caption>
          <thead>
            <tr className="border-b border-line">
              {['Danh mục', 'Sản phẩm', 'Hiển thị', 'Thao tác'].map((heading) => (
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
            {categories.length === 0 && (
              <tr>
                <td colSpan="4" className="px-4 py-10 text-center text-[13px] text-muted">
                  Chưa có danh mục nào. Thêm danh mục mới hoặc khôi phục dữ liệu mặc định.
                </td>
              </tr>
            )}

            {categories.map((category) => {
              const count = countFor(category.name)

              return (
                <tr
                  key={category.id}
                  className="border-b border-line/70 align-middle transition-colors duration-300 hover:bg-cream/[0.02]"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={category.image}
                        alt=""
                        width="48"
                        height="56"
                        loading="lazy"
                        className="h-14 w-12 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] text-cream">{category.name}</p>
                        <p className="max-w-[24rem] truncate text-[11px] text-muted">
                          {category.description || '—'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[12px] tabular-nums text-cream/90">
                    {count}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleVisible(category)}
                      aria-label={`${category.visible === false ? 'Hiện' : 'Ẩn'} ${category.name}`}
                      className={`text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                        category.visible === false
                          ? 'text-muted hover:text-cream'
                          : 'text-gold-2'
                      }`}
                    >
                      {category.visible === false ? 'Đang ẩn' : 'Đang hiện'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openEdit(category)}
                        aria-label={`Sửa ${category.name}`}
                        className="text-[11px] uppercase tracking-[0.14em] text-cream/80 transition-colors duration-300 hover:text-gold-2"
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCategory(category)}
                        aria-label={`Xóa ${category.name}`}
                        className="text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-[#e6a18c]"
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
