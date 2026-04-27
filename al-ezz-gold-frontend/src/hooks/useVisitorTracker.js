import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Fires POST /api/visit once per page per browser session.
 * Admin routes are excluded — only public store pages are tracked.
 */
export function useVisitorTracker() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname.startsWith('/admin')) return

    const key = `alezz-visited${pathname}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')

    fetch(`/api/visit?page=${encodeURIComponent(pathname)}`, { method: 'POST' })
      .catch(() => {}) // fire-and-forget — never block the UI
  }, [pathname])
}
