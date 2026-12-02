import { useEffect, useState } from 'react'
import { isAuthenticated, logout } from './adminStore'
import AdminLogin from './AdminLogin'
import AdminLayout from './AdminLayout'
import AdminDashboard from './AdminDashboard'
import AdminProducts from './AdminProducts'
import AdminCategories from './AdminCategories'
import AdminOrders from './AdminOrders'

const sections = {
  dashboard: { title: 'Tổng quan', Page: AdminDashboard },
  products: { title: 'Sản phẩm', Page: AdminProducts },
  categories: { title: 'Danh mục', Page: AdminCategories },
  orders: { title: 'Đơn hàng', Page: AdminOrders },
}

export default function AdminApp() {
  const [authed, setAuthed] = useState(isAuthenticated)
  const [section, setSection] = useState('dashboard')

  useEffect(() => {
    const previous = document.title
    document.title = 'Quản trị — ZÉLIA'
    return () => {
      document.title = previous
    }
  }, [])

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />
  }

  const Active = sections[section]?.Page ?? AdminDashboard
  const title = sections[section]?.title ?? 'Tổng quan'

  const signOut = () => {
    logout()
    setAuthed(false)
    setSection('dashboard')
  }

  return (
    <AdminLayout
      section={section}
      title={title}
      onNavigate={setSection}
      onSignOut={signOut}
    >
      <Active onNavigate={setSection} />
    </AdminLayout>
  )
}
