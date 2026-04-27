import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const MODULES = [
  { label: 'Image Upload', desc: 'Upload & watermark product images', path: '/admin/images', active: true },
  { label: 'Gold Prices',  desc: 'Update live gold base rates',       path: null,            active: false },
  { label: 'Products',     desc: 'Manage store products',             path: null,            active: false },
]

export default function AdminDashboard() {
  const { admin, token, logout } = useAuth()
  const navigate = useNavigate()

  const [visits,       setVisits]       = useState(null)
  const [visitsError,  setVisitsError]  = useState(false)

  useEffect(() => {
    fetch('/api/visit', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setVisits(data))
      .catch(() => setVisitsError(true))
  }, [token])

  function handleLogout() {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Top bar */}
      <header className="flex items-center justify-between mb-8 pb-4 border-b border-gold/20">
        <div className="flex items-center gap-3">
          <span className="text-2xl gold-text">◆</span>
          <span className="font-display text-xl gold-text tracking-wider">AL-EZZ GOLD</span>
          <span className="text-text-muted text-sm">/ Admin</span>
        </div>
        <button onClick={handleLogout} className="btn-gold-outline text-sm px-4 py-1.5">
          Logout
        </button>
      </header>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* Welcome */}
        <div className="card p-5 sm:col-span-1">
          <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Logged in as</p>
          <p className="gold-text font-semibold truncate">{admin?.email}</p>
          <span className="badge-gold mt-2 inline-block text-xs">{admin?.role}</span>
        </div>

        {/* Today's visits */}
        <div className="card p-5">
          <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Visits Today</p>
          {visitsError ? (
            <p className="text-text-muted text-sm">—</p>
          ) : visits ? (
            <p className="gold-text text-3xl font-semibold">{visits.today.toLocaleString()}</p>
          ) : (
            <div className="h-8 w-16 bg-gold/10 rounded animate-pulse mt-1" />
          )}
        </div>

        {/* All-time visits */}
        <div className="card p-5">
          <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Total Visits</p>
          {visitsError ? (
            <p className="text-text-muted text-sm">—</p>
          ) : visits ? (
            <p className="gold-text text-3xl font-semibold">{visits.total.toLocaleString()}</p>
          ) : (
            <div className="h-8 w-20 bg-gold/10 rounded animate-pulse mt-1" />
          )}
        </div>
      </div>

      {/* Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MODULES.map(({ label, desc, path, active }) => (
          <div
            key={label}
            onClick={() => active && path && navigate(path)}
            className={`card p-5 transition-all duration-200 ${
              active ? 'cursor-pointer card-hover' : 'opacity-35 cursor-not-allowed'
            }`}
          >
            <p className="text-text font-medium">{label}</p>
            <p className="text-text-muted text-sm mt-1">{desc}</p>
            {active
              ? <p className="text-gold text-xs mt-3">Open →</p>
              : <p className="text-text-muted/40 text-xs mt-3">Coming soon</p>
            }
          </div>
        ))}
      </div>
    </div>
  )
}
