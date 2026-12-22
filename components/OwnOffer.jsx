import TrackedLink from '@/components/TrackedLink'
import { etsyProducts, books } from '@/lib/data'

// Links one of our own paid products, looked up by name so a renamed or removed product
// fails the build instead of leaving a dead link on the page.
export default function OwnOffer({ name, text, placement }) {
  const product = [...etsyProducts, ...books].find(p => p.name === name)
  if (!product) throw new Error(`OwnOffer: no product named "${name}" in lib/data.js`)
  const store = product.href.includes('etsy.com') ? 'our Etsy shop' : 'Amazon'
  return (
    <p className="text-sm text-[#444] leading-relaxed mt-4 bg-white border border-navy/15 rounded-lg px-5 py-4">
      <span className="font-bold text-navy">From us, paid:</span> {text}{' '}
      <TrackedLink href={product.href} event="own_offer_click" data={{ placement, name }} target="_blank" rel="noopener" className="text-teal font-bold underline underline-offset-4 hover:text-navy">
        {product.name}
      </TrackedLink>{' '}
      on {store}.
    </p>
  )
}
