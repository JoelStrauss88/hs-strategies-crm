export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  DRAFT:     { bg: '#f3f4f8', text: '#64748b' },
  SENT:      { bg: '#eff6ff', text: '#3b82f6' },
  PARTIAL:   { bg: '#fefce8', text: '#ca8a04' },
  PAID:      { bg: '#f0fdf4', text: '#16a34a' },
  OVERDUE:   { bg: '#fef2f2', text: '#dc2626' },
  CANCELLED: { bg: '#f9fafb', text: '#9ca3af' },
}

export default async function InvoicesPage() {
  const invoices = await prisma.invoice.findMany({
    include: { client: true, createdBy: true },
    orderBy: { issueDate: 'desc' },
  })

  const totalOutstanding = invoices
    .filter(i => ['SENT', 'PARTIAL', 'OVERDUE'].includes(i.status))
    .reduce((s, i) => s + i.balanceAmount, 0)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', margin: 0 }}>Invoices</h1>
          {totalOutstanding > 0 && (
            <p style={{ fontSize: 13, color: 'var(--slate)', marginTop: 4 }}>
              ${totalOutstanding.toLocaleString()} outstanding
            </p>
          )}
        </div>
        <Link
          href="/invoices/new"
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
          + New Invoice
        </Link>
      </div>

      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f3f4f8', borderBottom: '1px solid #e5e7eb' }}>
              {['Invoice #', 'Client', 'Issue Date', 'Due Date', 'Total', 'Paid', 'Balance', 'Status'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--slate)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 && (
              <tr><td colSpan={8} style={{ padding: 32, textAlign: 'center', color: 'var(--slate)' }}>No invoices yet.</td></tr>
            )}
            {invoices.map(inv => {
              const colors = STATUS_COLORS[inv.status] || STATUS_COLORS.DRAFT
              const isOverdue = inv.status === 'OVERDUE'
              return (
                <tr key={inv.id} style={{ borderBottom: '1px solid #f0f1f5' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--navy)' }}>
                    <Link href={`/invoices/${inv.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      {inv.invoiceNumber}
                    </Link>
                  </td>
                  <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>{inv.client.name}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--slate)' }}>
                    {new Date(inv.issueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td style={{ padding: '12px 16px', color: isOverdue ? '#dc2626' : 'var(--slate)', fontWeight: isOverdue ? 600 : 400 }}>
                    {new Date(inv.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>${inv.totalAmount.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', color: '#16a34a' }}>${inv.paidAmount.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', color: inv.balanceAmount > 0 ? '#dc2626' : 'var(--slate)', fontWeight: inv.balanceAmount > 0 ? 600 : 400 }}>
                    ${inv.balanceAmount.toLocaleString()}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: colors.bg, color: colors.text, fontWeight: 600 }}>
                      {inv.status}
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
