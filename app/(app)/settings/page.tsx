export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'

export default async function SettingsPage() {
  let settings = await prisma.firmSetting.findFirst()

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', marginBottom: 24 }}>Settings</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Firm Info */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Firm Information</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
            {[
              { label: 'Display Name', value: settings?.name || 'H/S Strategies' },
              { label: 'Legal Name', value: settings?.legalName || 'H/S Strategies LLC' },
              { label: 'Email', value: settings?.email || '—' },
              { label: 'Phone', value: settings?.phone || '—' },
              { label: 'Website', value: settings?.website || '—' },
              { label: 'Address', value: [settings?.address, settings?.city, settings?.state, settings?.postalCode].filter(Boolean).join(', ') || '—' },
              { label: 'EIN', value: settings?.ein || '—' },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 130, color: 'var(--slate)', fontWeight: 500, fontSize: 12 }}>{f.label}</div>
                <div style={{ color: 'var(--navy)' }}>{f.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Banking */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.07)' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Banking & Billing</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
            {[
              { label: 'Bank', value: settings?.bankName || '—' },
              { label: 'Account Name', value: settings?.bankAccountName || '—' },
              { label: 'Account #', value: settings?.bankAccountNumber || '—' },
              { label: 'Currency', value: settings?.currency || 'USD' },
              { label: 'Default Tax', value: settings?.defaultTaxRate ? `${settings.defaultTaxRate}%` : '0%' },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 130, color: 'var(--slate)', fontWeight: 500, fontSize: 12 }}>{f.label}</div>
                <div style={{ color: 'var(--navy)' }}>{f.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Default Terms */}
        <div style={{ background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Default Terms</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: 13 }}>
            <div>
              <div style={{ color: 'var(--slate)', fontWeight: 600, marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Proposal Terms</div>
              <div style={{ color: 'var(--navy)', background: '#f8f6f1', padding: '10px 14px', borderRadius: 6 }}>
                {settings?.termsQuotation || 'This proposal is valid for 30 days. A signed agreement and 50% retainer are required to begin work.'}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--slate)', fontWeight: 600, marginBottom: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Invoice Terms</div>
              <div style={{ color: 'var(--navy)', background: '#f8f6f1', padding: '10px 14px', borderRadius: 6 }}>
                {settings?.termsInvoice || 'Payment due within 30 days of invoice date. Thank you for your partnership.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, fontSize: 12, color: 'var(--slate)' }}>
        To update settings, contact your administrator or update directly via database.
      </div>
    </div>
  )
}
