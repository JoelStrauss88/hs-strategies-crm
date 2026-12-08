export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  DRAFT:    { bg: '#f3f4f8', text: '#64748b' },
  SENT:     { bg: '#eff6ff', text: '#3b82f6' },
  APPROVED: { bg: '#f0fdf4', text: '#16a34a' },
  REJECTED: { bg: '#fef2f2', text: '#dc2626' },
  EXPIRED:  { bg: '#fff7ed', text: '#ea580c' },
  REVISED:  { bg: '#faf5ff', text: '#9333ea' },
}

export default async function ProposalsPage() {
  const proposals = await prisma.quotation.findMany({
    include: { client: true, deal: true, createdBy: true },
    orderBy: { date: 'desc' },
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Proposals</h1>
        <Link
          href="/proposals/new"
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
          + New Proposal
        </Link>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f3f4f8', borderBottom: '1px solid #e5e7eb' }}>
              {['Proposal #', 'Client', 'Related Deal', 'Date', 'Valid Until', 'Total', 'Rev.', 'Status'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--slate)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {proposals.length === 0 && (
              <tr><td colSpan={8} style={{ padding: 32, textAlign: 'center', color: 'var(--slate)' }}>No proposals yet.</td></tr>
            )}
            {proposals.map(p => {
              const colors = STATUS_COLORS[p.status] || STATUS_COLORS.DRAFT
              const expired = p.validUntil < new Date() && p.status !== 'APPROVED'
              return (
                <tr key={p.id} style={{ borderBottom: '1px solid #f0f1f5' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--navy)' }}>
                    <Link href={`/proposals/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      {p.quotationNumber}
                    </Link>
                  </td>
                  <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>{p.client.name}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>{p.deal?.title || '—'}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>
                    {new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td style={{ padding: '12px 16px', color: expired ? '#dc2626' : 'var(--slate)', fontWeight: expired ? 600 : 400 }}>
                    {new Date(p.validUntil).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td style={{ padding: '12px 16px', fontWeight: 700 }}>${p.totalAmount.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--slate)' }}>v{p.revisionNumber}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: colors.bg, color: colors.text, fontWeight: 600 }}>
                      {p.status}
                    </span>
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
