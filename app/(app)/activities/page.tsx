export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const TYPE_ICONS: Record<string, string> = {
  CALL: '📞',
  MEETING: '🤝',
  EMAIL: '✉️',
  NOTE: '📝',
  TASK: '✅',
  SITE_VISIT: '🏛',
  FUNDRAISER: '🎪',
  BRIEFING: '📋',
}

export default async function ActivitiesPage() {
  const activities = await prisma.activity.findMany({
    include: {
      user: true,
      client: true,
      lead: true,
      deal: true,
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
  })

  const upcoming = activities.filter(a => !a.isCompleted && a.dueDate && a.dueDate > new Date())
  const recent = activities.slice(0, 50)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Activities</h1>
        <Link
          href="/activities/new"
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
          + Log Activity
        </Link>
      </div>

      {upcoming.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Upcoming</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {upcoming.slice(0, 5).map(a => (
              <div
                key={a.id}
                style={{
                  background: '#fff',
                  borderRadius: 8,
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.07)',
                  borderLeft: '3px solid var(--gold)',
                }}
              >
                <span style={{ fontSize: 20 }}>{TYPE_ICONS[a.type] || '📌'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--navy)' }}>{a.subject}</div>
                  <div style={{ fontSize: 11, color: 'var(--slate)', marginTop: 2 }}>
                    {a.client?.name || a.lead?.title || a.deal?.title || '—'} · {a.user.name}
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--gold)', fontWeight: 600 }}>
                  {a.dueDate ? new Date(a.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <h2 style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Recent</h2>
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f3f4f8', borderBottom: '1px solid #e5e7eb' }}>
              {['Type', 'Subject', 'Related To', 'Team Member', 'Date', 'Status'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--slate)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 && (
              <tr><td colSpan={6} style={{ padding: 32, textAlign: 'center', color: 'var(--slate)' }}>No activities logged yet.</td></tr>
            )}
            {recent.map(a => (
              <tr key={a.id} style={{ borderBottom: '1px solid #f0f1f5' }}>
                <td style={{ padding: '10px 16px' }}>
                  <span title={a.type}>{TYPE_ICONS[a.type] || '📌'} {a.type}</span>
                </td>
                <td style={{ padding: '10px 16px', fontWeight: 500, color: 'var(--navy)' }}>{a.subject}</td>
                <td style={{ padding: '10px 16px', color: 'var(--slate)' }}>
                  {a.client?.name || a.lead?.title || a.deal?.title || '—'}
                </td>
                <td style={{ padding: '10px 16px', color: 'var(--slate)' }}>{a.user.name}</td>
                <td style={{ padding: '10px 16px', color: 'var(--slate)' }}>
                  {new Date(a.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </td>
                <td style={{ padding: '10px 16px' }}>
                  <span style={{
                    fontSize: 11,
                    padding: '2px 8px',
                    borderRadius: 20,
                    background: a.isCompleted ? '#dcfce7' : '#fef9c3',
                    color: a.isCompleted ? '#16a34a' : '#92400e',
                    fontWeight: 600,
                  }}>
                    {a.isCompleted ? 'Done' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
