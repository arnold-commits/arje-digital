'use client'

import { useEffect, useState } from 'react'
import TrackedLink from '@/components/TrackedLink'
import { siteConfig } from '@/lib/data'
import { CHECK_1099K_URL, CHECK_1099K_ENDS } from '@/lib/check1099kOffer'

// The $149 1099-K Check (R-104). Hidden while the payment link is blank and after the end date.
export default function Check1099KOffer({ placement }) {
  const [ended, setEnded] = useState(false)
  useEffect(() => setEnded(Date.now() >= Date.parse(CHECK_1099K_ENDS)), [])
  if (!CHECK_1099K_URL || ended) return null

  return (
    <section id="1099-k-check" aria-labelledby="check-1099k-title" className="scroll-mt-20 my-10 bg-white border-2 border-teal rounded-xl p-6 sm:p-8 text-[#444] leading-relaxed">
      <h2 id="check-1099k-title" className="font-display font-bold text-2xl text-navy mb-3">Want us to do the check for you?</h2>
      <p className="mb-4"><strong className="text-navy">The 1099-K Check: $149, one time.</strong> Send your 1099-K amounts and your Amazon reports. We do the math and trace the difference.</p>
      <p className="font-bold text-navy mb-2">You get a one-page report showing:</p>
      <ul className="list-disc pl-5 space-y-1 mb-4">
        <li>whether your 1099-K agrees with Amazon&rsquo;s own reports</li>
        <li>each difference we found, with the amount and the reason where the reports show one</li>
        <li>anything we could not explain, listed plainly</li>
        <li>the refunds, Amazon fees and advertising paid from your Amazon balance, which are common reasons your payouts are lower than the form</li>
      </ul>
      <div className="space-y-3">
        <p><strong className="text-navy">What it covers:</strong> one Amazon US seller account, one tax ID, one calendar year.</p>
        <p><strong className="text-navy">Not a fit if</strong> you have more than one Amazon seller account under the same tax ID, changed your tax ID during the year, or took payments through Amazon Pay. <a href={`mailto:${siteConfig.email}`} className="text-teal font-bold underline underline-offset-4 hover:text-navy">Email us first</a>.</p>
        <p><strong className="text-navy">What it does not cover:</strong> your QuickBooks file, your bank statements, your tax return, or other marketplaces. For a review of your books, see the $495 <TrackedLink href="/foundation-diagnosis" event="diagnosis_cta_click" data={{ placement: `${placement}_check_offer` }} className="text-teal font-bold underline underline-offset-4 hover:text-navy">Foundation Diagnosis</TrackedLink>.</p>
        <p><strong className="text-navy">When:</strong> order once you have your 1099-K. Amazon provides it by January 31. Your report comes within 3 business days after we have everything we need.</p>
        <p><strong className="text-navy">Refund:</strong> if the report does not help you, tell us within 14 days of getting it and we refund the full $149. If we cannot complete the check from your reports, we refund you too.</p>
        <p><strong className="text-navy">Your files:</strong> we use them only for this check. We use AI software to help with the math, and Arnold Dizon reviews every report. We delete your files 30 days after we send it. We never need your Social Security number, tax ID, bank details or Amazon password. <TrackedLink href="/privacy" event="privacy_click" data={{ placement }} className="text-teal font-bold underline underline-offset-4 hover:text-navy">Privacy policy</TrackedLink>.</p>
      </div>
      <TrackedLink href={CHECK_1099K_URL} event="check_1099k_click" data={{ placement }} target="_blank" rel="noopener" className="inline-block mt-6 bg-teal text-white font-bold px-6 py-3 rounded-lg hover:bg-navy transition-colors">
        Get the 1099-K Check: $149
      </TrackedLink>
      <p className="text-sm text-gray-600 mt-4">Limited to 10 orders, through February 28, 2027. Prepared for your records. Not tax advice, and not an audit.</p>
    </section>
  )
}
