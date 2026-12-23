'use client'

import { useState } from 'react'
import { FORM_FIELDS, reconcile, money } from '@/lib/amazon1099k'

export default function Amazon1099KCheck() {
  const [values, setValues] = useState({})
  const ready = Boolean(values.form && values.sales)
  const result = ready ? reconcile(values) : null

  return (
    <div className="not-prose bg-white border border-navy/15 rounded-xl p-5 sm:p-7 my-8">
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
        {FORM_FIELDS.map(f => (
          <div key={f.id}>
            <label htmlFor={`k-${f.id}`} className="block text-sm font-bold text-navy mb-1 leading-snug">{f.label}</label>
            {f.hint && <span id={`k-${f.id}-hint`} className="block text-xs text-gray-600 mb-1">{f.hint}</span>}
            <input
              id={`k-${f.id}`}
              inputMode="decimal"
              autoComplete="off"
              aria-describedby={f.hint ? `k-${f.id}-hint` : undefined}
              value={values[f.id] || ''}
              onChange={e => setValues(v => ({ ...v, [f.id]: e.target.value }))}
              placeholder="0.00"
              className="w-full px-3 py-2 rounded-lg border border-navy/30 bg-white text-navy text-base"
            />
          </div>
        ))}
      </div>
      <div aria-live="polite" className="mt-6 border-t border-navy/10 pt-5 text-[#444] leading-relaxed">
        {!ready && <span>Enter Box 1a and your product sales to see the difference.</span>}
        {result?.error && <span>Check &ldquo;{result.error}&rdquo;. Use a positive dollar amount, like 1250.00.</span>}
        {result && !result.error && (
          <>
            <span className="block">Your reports add up to <strong className="text-navy">{money(result.expected)}</strong>. The form says <strong className="text-navy">{money(result.form)}</strong>.</span>
            <span className="block font-display font-bold text-2xl text-navy my-2">Difference: {money(result.difference)}</span>
            {result.difference === 0 && <span>The form agrees with your reports. That does not check your fees, refunds or books.</span>}
            {result.difference !== 0 && result.tax > 0 && Math.abs(result.difference) === result.tax && <span>The gap equals your sales tax figure exactly, so start with how tax was counted.</span>}
            {result.difference !== 0 && Math.abs(result.difference) !== result.tax && <span>Work through the checks below, starting with report and shipment dates around the new year.</span>}
          </>
        )}
      </div>
    </div>
  )
}
