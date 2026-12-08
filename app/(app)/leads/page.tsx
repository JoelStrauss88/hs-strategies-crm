export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const STATUS_COLORS: Record<string, string> = {
  NEW: '#3b82f6',
  CONTACTED: '#8b5cf6',
  QUALIFIED: '#f59e0b',
  RFP_SUBMITTED: '#6366f1',
  SHORTLISTED: '#10b981',
  DISQUALIFIED: '#ef4444',
  CONVERTED: '#16a34a',
}

const SOURCE_LABELS: Record<string, string> = {
  SAM_GOV: 'SAM.gov',
  NJ_PORTAL: 'NJ Portal',
  NY_PORTAL: 'NY Portal',
  CT_PORTAL: 'CT Portal',
  LINKEDIN: 'LinkedIn',
  REFERRAL: 'Referral',
  DIRECT: 'Direct',
  OTHER: 'Other',
}

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({
    include: { assignedTo: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Leads & RFPs</h1>
        <Link
          href="/leads/new"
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
          + New Lead
        </Link>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f3f4f8', borderBottom: '1px solid #e5e7eb' }}>
              {['Title', 'Organization', 'Type', 'Source', 'RFP Deadline', 'Status', 'Value', 'Assigned'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--slate)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 && (
              <tr><td colSpan={8} style={{ padding: 32, textAlign: 'center', color: 'var(--slate)' }}>No leads yet — add your first one.</td></tr>
            )}
            {leads.map(lead => (
              <tr key={lead.id} style={{ borderBottom: '1px solid #f0f1f5' }}>
                <td style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--navy)' }}>
                  <Link href={`/leads/${lead.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>{lead.title}</Link>
                </td>
                <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>{lead.organization || '—'}</td>
                <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>{lead.clientType.replace(/_/g, ' ')}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ fontSize: 11, background: '#eef0f5', padding: '2px 8px', borderRadius: 20, color: 'var(--navy)', fontWeight: 500 }}>
                    {SOURCE_LABELS[lead.source] || lead.source}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: lead.rfpDeadline && lead.rfpDeadline < new Date() ? '#dc2626' : 'var(--slate)' }}>
                  {lead.rfpDeadline ? new Date(lead.rfpDeadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{ fontSize: 11, background: STATUS_COLORS[lead.status] + '1a', color: STATUS_COLORS[lead.status], padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>
                    {lead.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: 'var(--navy)', fontWeight: 500 }}>
                  {lead.estimatedValue ? `$${lead.estimatedValue.toLocaleString()}` : '—'}
                </td>
                <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>{lead.assignedTo?.name || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
