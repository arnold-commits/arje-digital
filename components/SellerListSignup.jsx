import Link from 'next/link'
import TrackedLink from '@/components/TrackedLink'
import { SELLER_LIST_URL } from '@/lib/sellerList'

// Links to the hosted sign-up page instead of posting a form, so the site's security
// header (form-action 'self') stays as it is. Renders nothing until the address is set.
export default function SellerListSignup({ placement }) {
  if (!SELLER_LIST_URL) return null
  return (
    <section className="bg-white border border-navy/15 rounded-xl p-6 sm:p-8 mt-10">
      <h2 className="font-display font-bold text-2xl text-navy mb-3">One bookkeeping note a month for sellers</h2>
      <p className="text-[#444] leading-[1.8] mb-6">
        Each email explains one thing that trips up Amazon and eBay sellers, such as the 1099-K, fees or inventory. Some also mention our own products and services. It is free, and you can unsubscribe from any email.
      </p>
      <TrackedLink href={SELLER_LIST_URL} event="seller_list_click" data={{ placement }} target="_blank" rel="noopener" className="inline-block px-8 py-4 bg-teal-dark text-white font-bold rounded-lg hover:bg-navy transition-all text-sm tracking-wide text-center">
        Get the monthly note
      </TrackedLink>
      <p className="text-xs text-gray-600 leading-relaxed mt-4">
        Opens our sign-up page on Kit, the service that sends the emails. See our <Link href="/privacy/" className="underline">privacy policy</Link>.
      </p>
    </section>
  )
}
