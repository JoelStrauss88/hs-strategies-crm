'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const nav = [
  { label: 'Dashboard',  href: '/dashboard',   icon: '▦' },
  { label: 'Leads / RFPs', href: '/leads',     icon: '⬡' },
  { label: 'Clients',    href: '/clients',      icon: '◈' },
  { label: 'Pipeline',   href: '/pipeline',     icon: '◫' },
  { label: 'Activities', href: '/activities',   icon: '◷' },
  { label: 'Services',   href: '/services',     icon: '◉' },
  { label: 'Proposals',  href: '/proposals',    icon: '◻' },
  { label: 'Invoices',   href: '/invoices',     icon: '◼' },
  { label: 'Settings',   href: '/settings',     icon: '◎' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <aside
      style={{ background: 'var(--navy)', width: 220, minHeight: '100vh' }}
      className="flex flex-col py-6 px-4 shrink-0"
    >
      {/* Brand */}
      <div className="mb-8 px-2">
        <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>
          H/S STRATEGIES
        </div>
        <div style={{ color: '#8899bb', fontSize: 11, marginTop: 2 }}>
          Political &amp; Public Affairs
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {nav.map(item => {
          const active = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 12px',
                borderRadius: 6,
                fontSize: 14,
                fontWeight: active ? 600 : 400,
                color: active ? 'var(--gold)' : '#aab4cc',
                background: active ? 'rgba(201,168,76,0.12)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={logout}
        style={{
          marginTop: 'auto',
          padding: '8px 12px',
          borderRadius: 6,
          fontSize: 13,
          color: '#8899bb',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span>⎋</span> Sign out
      </button>
    </aside>
  )
}
