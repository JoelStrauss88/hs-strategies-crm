export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ orderBy: { type: 'asc' } })

  const retainers = services.filter(s => s.type === 'RETAINER')
  const oneTime = services.filter(s => s.type === 'SERVICE')

  function ServiceTable({ items }: { items: typeof services }) {
    return (
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden', marginBottom: 24 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f3f4f8', borderBottom: '1px solid #e5e7eb' }}>
              {['Code', 'Service Name', 'Description', 'Price', 'Unit', 'Status'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--slate)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: 'var(--slate)' }}>None added yet.</td></tr>
            )}
            {items.map(s => (
              <tr key={s.id} style={{ borderBottom: '1px solid #f0f1f5', opacity: s.isActive ? 1 : 0.5 }}>
                <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: 12, color: 'var(--slate)' }}>{s.code}</td>
                <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--navy)' }}>
                  <Link href={`/services/${s.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>{s.name}</Link>
                </td>
                <td style={{ padding: '12px 16px', color: 'var(--slate)', maxWidth: 300 }}>{s.description || '—'}</td>
                <td style={{ padding: '12px 16px', fontWeight: 700, color: 'var(--navy)' }}>${s.price.toLocaleString()}</td>
                <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>per {s.unit}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: s.isActive ? '#f0fdf4' : '#f9fafb', color: s.isActive ? '#16a34a' : '#9ca3af', fontWeight: 600 }}>
                    {s.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Services</h1>
        <Link
          href="/services/new"
          style={{
            background: 'var(--navy)',
            color: '#fff',
            padding: '8px 18px',
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          + New Service
        </Link>
      </div>

      <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>Retainers</h2>
      <ServiceTable items={retainers} />

      <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>Project Services</h2>
      <ServiceTable items={oneTime} />
    </div>
  )
}
