export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const STAGES = [
  { key: 'PROSPECT', label: 'Prospect', color: '#94a3b8' },
  { key: 'OUTREACH', label: 'Outreach', color: '#3b82f6' },
  { key: 'PROPOSAL', label: 'Proposal', color: '#f59e0b' },
  { key: 'NEGOTIATION', label: 'Negotiation', color: '#8b5cf6' },
  { key: 'WON', label: 'Won', color: '#10b981' },
  { key: 'LOST', label: 'Lost', color: '#ef4444' },
] as const

export default async function PipelinePage() {
  const deals = await prisma.deal.findMany({
    include: { client: true, assignedTo: true },
    orderBy: { value: 'desc' },
  })

  const byStage = STAGES.map(s => ({
    ...s,
    deals: deals.filter(d => d.stage === s.key),
  }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Pipeline</h1>
        <Link
          href="/pipeline/new"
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
          + New Deal
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, overflowX: 'auto' }}>
        {byStage.map(stage => (
          <div key={stage.key} style={{ minWidth: 180 }}>
            <div style={{
              padding: '8px 12px',
              borderRadius: 6,
              marginBottom: 10,
              background: stage.color + '1a',
              borderLeft: `3px solid ${stage.color}`,
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: stage.color, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {stage.label}
              </div>
              <div style={{ fontSize: 12, color: 'var(--slate)', marginTop: 2 }}>
                {stage.deals.length} · ${(stage.deals.reduce((s, d) => s + d.value, 0) / 1000).toFixed(0)}k
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {stage.deals.map(deal => (
                <Link
                  key={deal.id}
                  href={`/pipeline/${deal.id}`}
                  style={{
                    background: '#fff',
                    borderRadius: 8,
                    padding: '12px 14px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                    textDecoration: 'none',
                    display: 'block',
                    borderTop: `2px solid ${stage.color}`,
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)', marginBottom: 4 }}>{deal.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--slate)', marginBottom: 6 }}>{deal.client.name}</div>
                  {deal.raceType && (
                    <div style={{ fontSize: 10, background: '#eef0f5', padding: '2px 6px', borderRadius: 4, color: 'var(--navy)', display: 'inline-block', marginBottom: 6 }}>
                      {deal.raceType.replace(/_/g, ' ')}
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)' }}>
                      ${deal.value.toLocaleString()}
                    </span>
                    <span style={{ fontSize: 10, color: 'var(--slate)' }}>{deal.probability}%</span>
                  </div>
                  {deal.electionDate && (
                    <div style={{ fontSize: 10, color: '#dc2626', marginTop: 4 }}>
                      🗓 {new Date(deal.electionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
