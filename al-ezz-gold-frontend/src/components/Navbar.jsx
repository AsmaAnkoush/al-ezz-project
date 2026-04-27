import { NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

// ── Icons ─────────────────────────────────────────────────────────────────

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function ProductsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function CalcIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <rect x="7" y="5" width="10" height="4" rx="1" />
      <circle cx="8"  cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="8"  cy="17" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="17" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function BranchesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PricesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}

function ContactIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14h0v2.92z" />
    </svg>
  )
}

function MoreIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5"  cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6"  x2="6"  y2="18" />
      <line x1="6"  y1="6"  x2="18" y2="18" />
    </svg>
  )
}

function DiamondLogo() {
  return (
    <span
      className="w-2 h-2 bg-gold rotate-45 inline-block shrink-0"
      style={{ boxShadow: '0 0 8px rgba(212,175,55,0.55)' }}
    />
  )
}

// ── Desktop nav link ───────────────────────────────────────────────────────

function DesktopLink({ to, label, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `relative text-sm font-medium pb-0.5 transition-colors duration-200 ${
          isActive ? 'text-gold' : 'text-text-muted hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          <span
            className="absolute -bottom-0.5 inset-x-0 h-[2px] rounded-full bg-gold origin-center"
            style={{
              transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 0.25s ease',
            }}
          />
        </>
      )}
    </NavLink>
  )
}

// ── Mobile bottom nav item ─────────────────────────────────────────────────

function MobileNavLink({ to, icon, label, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className="flex-1 relative flex flex-col items-center justify-center pt-2 pb-1.5"
    >
      {({ isActive }) => (
        <>
          {/* Active indicator bar at top */}
          <span
            className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-full"
            style={{
              width: '1.75rem',
              height: '2.5px',
              background: 'linear-gradient(90deg, #D4AF37, #F1D27A)',
              transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 0.25s ease',
              transformOrigin: 'center',
            }}
          />
          <span className={`transition-colors duration-200 ${isActive ? 'text-gold' : 'text-text-muted'}`}>
            {icon}
          </span>
          <span className={`text-[10px] font-semibold mt-0.5 tracking-wide transition-colors duration-200 ${isActive ? 'text-gold' : 'text-text-muted'}`}>
            {label}
          </span>
        </>
      )}
    </NavLink>
  )
}

// ── Navbar ─────────────────────────────────────────────────────────────────

const MORE_PATHS = ['/prices', '/contact']
const BOTTOM_NAV_H = 60

export default function Navbar() {
  const { t } = useTranslation()
  const location = useLocation()
  const [moreOpen, setMoreOpen] = useState(false)

  useEffect(() => { setMoreOpen(false) }, [location.pathname])

  const isMoreActive = MORE_PATHS.includes(location.pathname)

  const desktopLinks = [
    { to: '/',           label: t('nav.home'),       end: true },
    { to: '/prices',     label: t('nav.prices')                },
    { to: '/shop',       label: t('nav.products')              },
    { to: '/calculator', label: t('nav.calculator')            },
    { to: '/branches',   label: t('nav.branches')              },
    { to: '/contact',    label: t('nav.contact')               },
  ]

  const mobileLinks = [
    { to: '/',           label: t('nav.home'),       icon: <HomeIcon />,     end: true },
    { to: '/shop',       label: t('nav.products'),   icon: <ProductsIcon />            },
    { to: '/calculator', label: t('nav.calculator'), icon: <CalcIcon />                },
    { to: '/branches',   label: t('nav.branches'),   icon: <BranchesIcon />            },
  ]

  const moreLinks = [
    { to: '/prices',  label: t('nav.prices'),  icon: <PricesIcon />  },
    { to: '/contact', label: t('nav.contact'), icon: <ContactIcon /> },
  ]

  return (
    <>
      {/* ══ DESKTOP top navbar ══════════════════════════════════════════ */}
      <header className="hidden md:block sticky top-0 z-50 bg-background/92 backdrop-blur-md border-b border-gold/12">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

          {/* Brand */}
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0 group">
            <DiamondLogo />
            <span className="gold-text text-lg font-bold tracking-wide">{t('app.name')}</span>
          </NavLink>

          {/* Links */}
          <nav className="flex items-center gap-7 flex-1 justify-center">
            {desktopLinks.map(({ to, label, end }) => (
              <DesktopLink key={to} to={to} label={label} end={end} />
            ))}
          </nav>

          {/* Lang */}
          <LanguageSwitcher />
        </div>
      </header>

      {/* ══ MOBILE top brand bar ════════════════════════════════════════ */}
      <header className="md:hidden sticky top-0 z-50 bg-background/92 backdrop-blur-md border-b border-gold/12">
        <div className="h-14 flex items-center justify-between px-5">
          <NavLink to="/" className="flex items-center gap-2.5">
            <DiamondLogo />
            <span className="gold-text text-lg font-bold tracking-wide">{t('app.name')}</span>
          </NavLink>
          <LanguageSwitcher />
        </div>
      </header>

      {/* ══ MOBILE bottom nav ═══════════════════════════════════════════ */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-stretch"
        style={{
          height: `${BOTTOM_NAV_H}px`,
          background: '#0B0B0B',
          borderTop: '1px solid rgba(212,175,55,0.15)',
          boxShadow: '0 -4px 32px rgba(0,0,0,0.65)',
        }}
      >
        {mobileLinks.map(({ to, icon, label, end }) => (
          <MobileNavLink key={to} to={to} icon={icon} label={label} end={end} />
        ))}

        {/* More button */}
        <button
          onClick={() => setMoreOpen(v => !v)}
          className="flex-1 relative flex flex-col items-center justify-center pt-2 pb-1.5"
        >
          <span
            className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-full"
            style={{
              width: '1.75rem',
              height: '2.5px',
              background: 'linear-gradient(90deg, #D4AF37, #F1D27A)',
              transform: (isMoreActive || moreOpen) ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 0.25s ease',
              transformOrigin: 'center',
            }}
          />
          <span className={`transition-colors duration-200 ${isMoreActive || moreOpen ? 'text-gold' : 'text-text-muted'}`}>
            <MoreIcon />
          </span>
          <span className={`text-[10px] font-semibold mt-0.5 tracking-wide transition-colors duration-200 ${isMoreActive || moreOpen ? 'text-gold' : 'text-text-muted'}`}>
            {t('nav.more')}
          </span>
        </button>
      </nav>

      {/* ══ MOBILE More drawer ══════════════════════════════════════════ */}
      {/* Always rendered so CSS transitions play on both open and close */}
      <div
        className="md:hidden fixed inset-0 z-40"
        style={{
          pointerEvents: moreOpen ? 'auto' : 'none',
          opacity: moreOpen ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMoreOpen(false)}
        />

        {/* Sheet — slides up from above bottom nav */}
        <div
          className="absolute inset-x-0 rounded-t-2xl overflow-hidden"
          style={{
            bottom: `${BOTTOM_NAV_H}px`,
            background: '#0F0F0F',
            borderTop: '1px solid rgba(212,175,55,0.2)',
            transform: moreOpen ? 'translateY(0)' : 'translateY(100%)',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Pull handle */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full bg-white/10" />
          </div>

          {/* Sheet header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-gold/10">
            <span className="text-text font-semibold text-sm">{t('nav.more')}</span>
            <button
              onClick={() => setMoreOpen(false)}
              className="text-text-muted hover:text-gold transition-colors p-1 rounded-lg hover:bg-gold/8"
            >
              <CloseIcon />
            </button>
          </div>

          {/* More nav items */}
          <div className="p-3 space-y-1">
            {moreLinks.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMoreOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'text-gold bg-gold/8 border border-gold/15'
                      : 'text-text-muted hover:text-white hover:bg-white/5 border border-transparent'
                  }`
                }
              >
                {icon}
                <span className="font-medium text-sm">{label}</span>
              </NavLink>
            ))}
          </div>

          {/* Language switcher */}
          <div className="flex items-center justify-between px-5 py-4 border-t border-gold/10 mt-1">
            <span className="text-text-muted text-sm">{t('lang.ar')}</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </>
  )
}
