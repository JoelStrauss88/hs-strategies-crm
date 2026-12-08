import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Admin user
  const password = await bcrypt.hash('hsstrategies2027', 10)
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      name: 'Joel Strauss',
      email: 'joel@hsstrategies.com',
      password,
      role: 'ADMIN',
    },
  })

  await prisma.user.upsert({
    where: { username: 'denise' },
    update: {},
    create: {
      username: 'denise',
      name: 'Denise Horn',
      email: 'denise@hsstrategies.com',
      password,
      role: 'PARTNER',
    },
  })

  // Firm settings
  await prisma.firmSetting.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'H/S Strategies',
      legalName: 'H/S Strategies LLC',
      website: 'hsstrategies.com',
      state: 'NJ',
      currency: 'USD',
      defaultTaxRate: 0,
      termsQuotation: 'This proposal is valid for 30 days. A signed retainer agreement and 50% deposit are required to begin work.',
      termsInvoice: 'Payment due within 30 days of invoice date. ACH and wire transfer accepted.',
    },
  })

  // Pre-seed services
  const services = [
    { code: 'CAMP-COMMS', name: 'Campaign Communications', type: 'RETAINER' as const, price: 15000, unit: 'month', description: 'Full-service campaign communications including messaging, media relations, and rapid response' },
    { code: 'MUNI-RETAINER', name: 'Municipal Communications Retainer', type: 'RETAINER' as const, price: 8000, unit: 'month', description: 'Ongoing communications support for city agencies and municipal governments' },
    { code: 'CRISIS-RETAINER', name: 'Crisis Communications Retainer', type: 'RETAINER' as const, price: 10000, unit: 'month', description: 'On-call crisis communications and reputation management' },
    { code: 'TECH-POLICY', name: 'Tech Policy Messaging', type: 'RETAINER' as const, price: 12000, unit: 'month', description: 'Strategic communications for tech companies engaging on AI, data, and regulatory issues' },
    { code: 'RFP-RESPONSE', name: 'RFP Response', type: 'SERVICE' as const, price: 5000, unit: 'project', description: 'Full RFP response preparation and submission' },
    { code: 'MESSAGING-PLATFORM', name: 'Messaging Platform Development', type: 'SERVICE' as const, price: 7500, unit: 'project', description: 'Comprehensive message development, testing, and rollout' },
    { code: 'MEDIA-TRAIN', name: 'Media Training', type: 'SERVICE' as const, price: 3500, unit: 'session', description: 'Executive media training and spokesperson preparation' },
    { code: 'SPEECH', name: 'Speechwriting', type: 'SERVICE' as const, price: 2500, unit: 'speech', description: 'Campaign and policy speechwriting' },
    { code: 'BALLOT-MEASURE', name: 'Ballot Measure Campaign', type: 'RETAINER' as const, price: 20000, unit: 'month', description: 'Full campaign communications for ballot measure campaigns' },
    { code: 'OPPOSITION-RESEARCH', name: 'Opposition Research Brief', type: 'SERVICE' as const, price: 4000, unit: 'project', description: 'Opposition research analysis and briefing documents' },
  ]

  for (const s of services) {
    await prisma.service.upsert({
      where: { code: s.code },
      update: {},
      create: s,
    })
  }

  console.log('✓ Seed complete — users, firm settings, and services created')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
