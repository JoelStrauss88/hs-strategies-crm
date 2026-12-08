export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const TYPE_COLORS: Record<string, string> = {
  CAMPAIGN: '#6366f1',
  MUNICIPALITY: '#0ea5e9',
  GOVERNMENT_AGENCY: '#8b5cf6',
  CORPORATE_TECH: '#f59e0b',
  NONPROFIT: '#10b981',
  PAC: '#ef4444',
}

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    include: {
      _count: { select: { deals: true, invoices: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Clients</h1>
        <Link
          href="/clients/new"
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
          + New Client
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {clients.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 48, color: 'var(--slate)' }}>
            No clients yet. Convert a lead or add one directly.
          </div>
        )}
        {clients.map(client => (
          <Link
            key={client.id}
            href={`/clients/${client.id}`}
            style={{
              background: '#fff',
              borderRadius: 10,
              padding: 20,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              textDecoration: 'none',
              borderLeft: `4px solid ${TYPE_COLORS[client.clientType] || 'var(--navy)'}`,
              display: 'block',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 15 }}>{client.name}</div>
                {client.organization && (
                  <div style={{ color: 'var(--slate)', fontSize: 12, marginTop: 2 }}>{client.organization}</div>
                )}
              </div>
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                background: TYPE_COLORS[client.clientType] + '1a',
                color: TYPE_COLORS[client.clientType],
                padding: '3px 8px',
                borderRadius: 20,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
                {client.clientType.replace(/_/g, ' ')}
              </span>
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 16 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy)' }}>{client._count.deals}</div>
                <div style={{ fontSize: 11, color: 'var(--slate)' }}>Deals</div>
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy)' }}>{client._count.invoices}</div>
                <div style={{ fontSize: 11, color: 'var(--slate)' }}>Invoices</div>
              </div>
              <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: client.status === 'ACTIVE' ? '#16a34a' : 'var(--slate)', fontWeight: 600 }}>
                  ● {client.status}
                </div>
                <div style={{ fontSize: 11, color: 'var(--slate)', marginTop: 2 }}>{client.city}{client.state ? `, ${client.state}` : ''}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
