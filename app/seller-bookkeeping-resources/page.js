import SellerListSignup from '@/components/SellerListSignup'
import SellerResources from '@/components/SellerResources'
import TrackedLink from '@/components/TrackedLink'
import { siteConfig } from '@/lib/data'
import { categories, resources, LAST_CHECKED } from '@/lib/sellerResources'

const PAGE_URL = `${siteConfig.url}/seller-bookkeeping-resources/`
const TITLE = 'Amazon and eBay Seller Bookkeeping Resources (Free)'
const DESCRIPTION =
  'Free, checked links to the IRS, Amazon, eBay, QuickBooks and state pages that answer common seller bookkeeping and tax questions, in plain English.'

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/seller-bookkeeping-resources/' },
  openGraph: { type: 'website', url: PAGE_URL, title: TITLE, description: DESCRIPTION, images: ['/og/default.png'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og/default.png'] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: TITLE,
  url: PAGE_URL,
  description: DESCRIPTION,
  dateModified: LAST_CHECKED,
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: resources.length,
    itemListElement: resources.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, url: r.url })),
  },
}

const checked = new Date(`${LAST_CHECKED}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export default function SellerResourcesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className="bg-navy">
        <div className="max-w-3xl mx-auto px-5 py-14 sm:py-20">
          <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl leading-[1.1] mb-6">
            Bookkeeping answers for Amazon and eBay sellers
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">
            {resources.length} free pages, mostly from the IRS, Amazon, eBay and QuickBooks, sorted by the question they answer. Links last checked {checked}.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-5 py-12 sm:py-16">
        <SellerResources categories={categories} resources={resources} />

        <section className="bg-white border border-navy/15 rounded-xl p-6 sm:p-8">
          <h2 className="font-display font-bold text-2xl text-navy mb-3">Not sure your own books are right?</h2>
          <p className="text-[#444] leading-[1.8] mb-6">
            The Books Health Check asks you a few questions with QuickBooks Online open and shows which warning signs turn up. It is free, with no login and no email.
          </p>
          <TrackedLink href="/books-health-check" event="health_check_click" data={{ placement: 'seller_resources_end' }} className="inline-block px-8 py-4 bg-teal-dark text-white font-bold rounded-lg hover:bg-navy transition-all text-sm tracking-wide text-center">
            Take the Books Health Check
          </TrackedLink>
        </section>

        <SellerListSignup placement="seller_resources" />

        <p className="text-xs text-gray-600 leading-relaxed mt-8">
          Kept by Arnold Dizon, a tax preparer who holds an IRS PTIN and founder of ARJE Bookkeeping &amp; Tax Services in Henderson, Nevada. This page is general information, not tax or accounting advice for your situation. The summaries are ours; the linked page is the authority, and it can change after we check it. Amazon, eBay, Shopify and Intuit do not sponsor or endorse this page.
        </p>
      </div>
    </>
  )
}
