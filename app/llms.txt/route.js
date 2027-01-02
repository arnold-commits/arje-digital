// app/llms.txt/route.js — generates /llms.txt at build time.
//
// Replaces the hand-maintained public/llms.txt, which went stale (one blog post listed while
// five newer ones existed). Sources of truth: siteConfig, products, etsyProducts and books in lib/data.js, the static
// guide/service list below, and the Ghost RSS feed. Regenerates on every deploy.

import { siteConfig, products, etsyProducts, books } from '@/lib/data'
import { getBlogPosts, BLOG_URL } from '@/lib/ghost'

export const dynamic = 'force-static'

const SERVICES = [
  {
    name: 'Foundation Diagnosis',
    url: `${siteConfig.url}/foundation-diagnosis/`,
    text: '$495 fixed-fee, read-only forensic review of an Amazon or e-commerce seller’s QuickBooks file — finds forced reconciliations, settlement mis-attribution, concealment structures, and corrections that balance but don’t tie, then delivers a written verdict (clean / neglected / poisoned foundation) and a fixed cleanup quote. Credited 100% toward the cleanup or monthly bookkeeping if engaged within 30 days of your report. Nothing in the file is changed during the diagnosis.',
  },
  {
    name: 'Get Help With Your Books',
    url: `${siteConfig.url}/get-help/`,
    text: 'Intake for cleanup quotes, monthly bookkeeping, and diagnosis-first engagements for Amazon and eBay sellers. One-business-day response.',
  },
  {
    name: 'Bookkeeping Services (Henderson, NV)',
    url: `${siteConfig.url}/bookkeeping/`,
    text: 'Monthly bookkeeping for small businesses in Henderson and Las Vegas; founding-client offer with initial cleanup included, capped at $2,500 of cleanup scope.',
  },
]

const GUIDES = [
  { name: 'Amazon FBA Bookkeeping: The Complete Guide', url: `${siteConfig.url}/fba-bookkeeping-system/`, text: 'How FBA sellers should handle settlements, COGS, fees, reimbursements, and taxes.' },
  { name: 'How Much Should I Pay in Quarterly Estimated Taxes?', url: `${siteConfig.url}/quarterly-estimated-taxes/`, text: 'Quarterly estimated tax calculation, safe harbor rules, and 2026 deadlines for self-employed filers and Amazon sellers.' },
  { name: 'What Should I Charge as a Bookkeeper? 2026 Rate Guide', url: `${siteConfig.url}/bookkeeper-hourly-rate-calculator/`, text: 'Hourly vs fixed-fee pricing, 2026 rate benchmarks, and how to back into a monthly fee.' },
  { name: 'How Many Clients Can a Solo CPA Handle?', url: `${siteConfig.url}/solo-cpa-client-capacity-calculator/`, text: 'Capacity math by service tier, the cognitive ceiling, and when to hire vs raise rates.' },
  { name: 'Free Books Health Check for Amazon and eBay Sellers', url: `${siteConfig.url}/books-health-check/`, text: 'Free self-check for sellers on QuickBooks Online: answer questions with QuickBooks open and see which warning signs show up in books that balance but may still be wrong. No login, no email; answers stay in the browser.' },
  { name: 'Amazon and eBay Seller Bookkeeping Resources', url: `${siteConfig.url}/seller-bookkeeping-resources/`, text: 'Free directory of checked links to IRS, Amazon, eBay, QuickBooks and state pages, sorted by the seller bookkeeping or tax question each one answers.' },
  { name: 'Why Your Amazon 1099-K Doesn’t Match Your Reports or Payouts', url: `${siteConfig.url}/amazon-1099-k-reconciliation/`, text: 'Why the form differs from Seller Central reports and bank deposits (gross sales, shipment date versus report date), how to tie them, and a free in-browser calculator.' },
  { name: 'Amazon FBA Fee Changes for 2027', url: `${siteConfig.url}/amazon-fba-fee-changes-2027/`, text: 'US FBA fee changes by start date (January 15, February 1 and February 17, 2027), old and new fulfillment and storage rates, and what to update in the books.' },
  { name: 'Is the 1099-NEC Limit $2,000 for 2026?', url: `${siteConfig.url}/1099-nec-threshold-2026/`, text: 'Federal 1099-NEC and 1099-MISC amounts for payments made in 2026, what stayed at $600 or $10, which payments to leave out, the February 1, 2027 due date, e-filing and late penalties.' },
  { name: 'Which States Have a Lower 1099-K Limit for 2026?', url: `${siteConfig.url}/state-1099-k-limits-2026/`, text: 'State 1099-K and 1099 reporting amounts below the federal $20,000 and 200 transactions, with the official source for each state and a note where the 2026 amount is unclear (Maryland, Virginia).' },
]

function productLine(p) {
  const url = p.slug ? `${siteConfig.url}/products/${p.slug}/` : p.href
  return `- [${p.name}](${url}): ${p.price}. ${p.description}`
}

export async function GET() {
  const posts = await getBlogPosts(20)

  const lines = [
    `# ${siteConfig.name} / ARJE Bookkeeping and Tax Services`,
    '',
    '> Forensic Amazon FBA and eBay bookkeeping and cleanup for',
    '> e-commerce sellers, plus digital templates and SaaS tools for bookkeepers',
    '> and tax preparers. Founder: Arnold Dizon,',
    '> QuickBooks Online ProAdvisor. Henderson, Nevada.',
    '',
    '## Services',
    ...SERVICES.map(s => `- [${s.name}](${s.url}): ${s.text}`),
    '',
    '## Guides',
    ...GUIDES.map(g => `- [${g.name}](${g.url}): ${g.text}`),
    '',
    '## Products',
    ...products.map(productLine),
    '',
    '## Etsy Shop',
    `- [ARJEDigitalTools on Etsy](${siteConfig.social.etsy}): Instant-download spreadsheets and offline HTML tools from ARJE Digital.`,
    ...etsyProducts.map(productLine),
    '',
    '## Books',
    ...books.map(productLine),
    '',
    '## Blog',
    `- [ARJE Blog](${BLOG_URL}): Practical tax and bookkeeping operations for e-commerce sellers and accounting professionals.`,
    ...posts.map(p => `- [${p.title}](${p.url})${p.isoDate ? ` (${p.isoDate})` : ''}: ${p.excerpt}`),
    '',
    '## Contact',
    `- Email: ${siteConfig.email}`,
    `- Site: ${siteConfig.url}`,
    `- Sitemap: ${siteConfig.url}/sitemap.xml`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
