export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

async function getStats() {
  const [leads, clients, deals, invoices] = await Promise.all([
    prisma.lead.count({ where: { status: { not: 'CONVERTED' } } }),
    prisma.client.count({ where: { status: 'ACTIVE' } }),
    prisma.deal.findMany({ where: { stage: { notIn: ['WON', 'LOST'] } }, select: { value: true, stage: true } }),
    prisma.invoice.findMany({ where: { status: { in: ['SENT', 'PARTIAL', 'OVERDUE'] } }, select: { balanceAmount: true, status: true } }),
  ])
  return { leads, clients, deals, invoices }
}

export default async function DashboardPage() {
  const session = await getSession()
  const { leads, clients, deals, invoices } = await getStats()

  const pipelineValue = deals.reduce((s, d) => s + d.value, 0)
  const outstanding = invoices.reduce((s, i) => s + i.balanceAmount, 0)
  const overdue = invoices.filter(i => i.status === 'OVERDUE').length

  const stats = [
    { label: 'Open Leads / RFPs', value: leads, color: 'var(--navy)' },
    { label: 'Active Clients', value: clients, color: '#16a34a' },
    { label: 'Pipeline Value', value: `$${(pipelineValue / 1000).toFixed(0)}k`, color: 'var(--gold)' },
    { label: 'Outstanding AR', value: `$${(outstanding / 1000).toFixed(0)}k`, color: overdue > 0 ? '#dc2626' : 'var(--slate)' },
  ]

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>
          Welcome back, {session?.name?.split(' ')[0]}
        </h1>
        <p style={{ color: 'var(--slate)', marginTop: 4, fontSize: 14 }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {stats.map(s => (
          <div
            key={s.label}
            style={{
              background: '#fff',
              borderRadius: 10,
              padding: '20px 24px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              borderTop: `3px solid ${s.color}`,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--slate)', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Pipeline by stage */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Pipeline by Stage</h2>
        {(['PROSPECT', 'OUTREACH', 'PROPOSAL', 'NEGOTIATION'] as const).map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage)
          const stageValue = stageDeals.reduce((s, d) => s + d.value, 0)
          return (
            <div key={stage} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 100, fontSize: 12, color: 'var(--slate)', fontWeight: 500 }}>{stage}</div>
              <div style={{ flex: 1, background: '#eef0f5', borderRadius: 4, height: 8 }}>
                <div
                  style={{
                    width: pipelineValue > 0 ? `${(stageValue / pipelineValue) * 100}%` : '0%',
                    background: 'var(--navy)',
                    borderRadius: 4,
                    height: '100%',
                  }}
                />
              </div>
              <div style={{ width: 70, fontSize: 12, fontWeight: 600, textAlign: 'right', color: 'var(--navy)' }}>
                {stageDeals.length} deal{stageDeals.length !== 1 ? 's' : ''}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
