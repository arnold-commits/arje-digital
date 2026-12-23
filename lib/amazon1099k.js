// lib/amazon1099k.js
//
// Arithmetic for /amazon-1099-k-reconciliation/. Runs in the browser only; nothing is sent anywhere.
// Formula source: Amazon Seller Central, "IRS Form 1099-K - Understanding transactional details FAQ"
// (G7FRLEU6KSM3CDEJ), read 2026-12-22. The form goes by shipment date. That page says date range
// reports use order date; a 2026 Amazon notice says reports from 2025-01-01 use posted date. The two
// timing fields are only for orders the report and the shipment date put in different years.

export const FORM_FIELDS = [
  { id: 'form', label: 'Box 1a on your Amazon 1099-K', sign: 0 },
  { id: 'sales', label: 'Product sales', sign: 1 },
  { id: 'shipping', label: 'Shipping credits', sign: 1 },
  { id: 'gift', label: 'Gift wrap credits', sign: 1 },
  { id: 'tax', label: 'Sales tax on products, shipping and gift wrap, after rebate tax', sign: 1 },
  { id: 'promo', label: 'Promotional rebates', hint: 'Enter as a positive number. We subtract it.', sign: -1 },
  { id: 'shippedLater', label: 'In this year’s report, but shipped next January', hint: 'Leave blank if the report and shipment years match. Full order total: items, shipping, gift wrap and tax, less promotions.', sign: -1 },
  { id: 'shippedEarlier', label: 'In last year’s report, but shipped this January', hint: 'Leave blank if the report and shipment years match. Full order total: items, shipping, gift wrap and tax, less promotions.', sign: 1 },
]

// Whole cents, so sums never pick up floating-point dust.
export function toCents(value) {
  const text = String(value ?? '').replace(/[$,\s]/g, '')
  if (text === '') return 0
  if (!/^\d*\.?\d{0,2}$/.test(text) || text === '.') return null
  return Math.round(Number(text) * 100)
}

export function reconcile(values) {
  const cents = {}
  for (const f of FORM_FIELDS) {
    const c = toCents(values[f.id])
    if (c === null) return { error: f.label }
    cents[f.id] = c
  }
  const expected = FORM_FIELDS.reduce((sum, f) => sum + f.sign * cents[f.id], 0)
  return { form: cents.form, expected, difference: cents.form - expected, tax: cents.tax }
}

export function money(cents) {
  const abs = (Math.abs(cents) / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  return cents < 0 ? `-${abs}` : abs
}
