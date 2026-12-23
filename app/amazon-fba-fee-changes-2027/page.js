import Link from 'next/link'
import OwnOffer from '@/components/OwnOffer'
import TrackedLink from '@/components/TrackedLink'
import { siteConfig } from '@/lib/data'

const PAGE_URL = `${siteConfig.url}/amazon-fba-fee-changes-2027/`
const TITLE = 'Amazon FBA Fee Changes for 2027: Dates, Rates and What to Update'
const DESCRIPTION =
  'Amazon’s US FBA fees change January 15, February 1 and February 17, 2027. See the old and new rates, the oversize correction, and what to update in your books.'
const PUBLISHED = '2026-12-23'

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/amazon-fba-fee-changes-2027/' },
  openGraph: { type: 'article', url: PAGE_URL, title: TITLE, description: DESCRIPTION, images: ['/og/default.png'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og/default.png'] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  author: { '@type': 'Person', name: 'Arnold Dizon', url: `${siteConfig.url}/about/` },
  publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
}

const HELP = 'https://sellercentral.amazon.com/help/hub/reference/external/'
const OVERVIEW = `${HELP}G201411300`
const RATES = `${HELP}GABBX6GZPA8MSZGW`
const LOW_PRICE = `${HELP}GMUTB89XM7AATPR3`
const STORAGE = `${HELP}GVZX6EAEL2KZ3SGA`
const LOW_INVENTORY = `${HELP}GFU8NTVGHP2JQLCR`
const PROMOTIONS = `${HELP}GWEBSGYZT6XGYNYL`

const DATES = [
  ['January 15, 2027', 'New fulfillment rates and size tiers. Fewer categories get the under-$10 rates. Buy X, Get Y promotions start to carry a fee. Returns processing fee moves to the new size tiers for apparel and shoes.'],
  ['February 1, 2027', 'One storage fee based on age replaces three charges. New low-inventory-level test. Returns processing fee moves to the new size tiers for other categories with a high return rate. New Amazon Warehousing and Distribution (AWD) processing and transportation fees.'],
  ['February 2027', 'All promotion fees move to monthly billing.'],
  ['February 17, 2027', 'Small and medium oversize items move to corrected rates, higher than the January 15 to February 16 rates.'],
  ['March 1, 2027', 'AWD storage fees start to vary with the age of the inventory.'],
]

// Amazon rate card, standard-size, not apparel, before the 3.5% surcharge.
const FULFILLMENT = [
  ['Small, 2+ to 4 oz', 'Under $10', '$2.49', '$2.68', '$2.72'],
  ['Small, 2+ to 4 oz', '$10 to $50', '$3.42', '$3.61', '$3.78'],
  ['Large, 8+ to 12 oz', '$10 to $50', '$4.20', '$4.48', '$4.26'],
  ['Large, 1+ to 1.25 lb', '$10 to $50', '$5.04', '$5.34', '$5.19'],
  ['Large, 2.75+ to 3 lb', '$10 to $50', '$6.67', '$7.08', '$6.85'],
  ['Large, 8+ to 12 oz', 'Over $50', '$4.46', '$4.74', '$4.83'],
]

// Standard-size, January to September. Before = $0.78 base storage + aged inventory surcharge.
const STORAGE_ROWS = [
  ['0 to 180 days', '$0.78', '$0.78'],
  ['181 to 210 days', '$1.28', '$2.78'],
  ['211 to 240 days', '$1.78', '$2.78'],
  ['241 to 270 days', '$2.28', '$2.78'],
  ['271 to 300 days', '$6.23', '$6.68'],
  ['301 to 330 days', '$6.48', '$6.68'],
  ['331 to 365 days', '$6.68', '$6.68'],
]

function Table({ caption, head, rows }) {
  return (
    <div className="overflow-x-auto my-6 border border-navy/15 rounded-lg bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full text-sm text-left text-[#444]">
        <caption className="text-left text-xs text-gray-600 px-2 sm:px-4 pt-3 pb-2">{caption}</caption>
        <thead className="bg-navy text-white">
          <tr>{head.map(h => <th key={h} scope="col" className="px-2 sm:px-4 py-3 font-bold align-bottom">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.join('|')} className="border-t border-navy/10 align-top">
              {r.map((c, i) => i === 0
                ? <th key={i} scope="row" className="px-2 sm:px-4 py-3 font-bold text-navy">{c}</th>
                : <td key={i} className="px-2 sm:px-4 py-3">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function AmazonFbaFeeChanges2027() {
  return (
    <article className="max-w-3xl mx-auto px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <h1 className="font-display font-bold text-4xl text-navy leading-tight mb-6">What changes in Amazon&rsquo;s US FBA fees for 2027?</h1>

      <div className="blog-content">
        <p><strong>Most new fulfillment fees start January 15, 2027. Storage changes on February 1. Amazon says fulfillment fees rise by $0.19 per unit sold on average, but some products go down. Stock that sits between six and eleven months usually costs more to store.</strong></p>
        <p>Amazon also corrected its oversize rates after the November 5 announcement, so an early summary may show the wrong numbers. The figures here come from <a href={OVERVIEW} target="_blank" rel="noopener">Amazon&rsquo;s own fee pages</a>, read on December 23, 2026.</p>

        <h2>When does each change start?</h2>
      </div>
      <Table caption="Main US changes by start date" head={['Date', 'What changes']} rows={DATES} />

      <div className="blog-content">
        <h2>How much do fulfillment fees change?</h2>
        <p>It depends on size, weight and price. These are examples from <a href={RATES} target="_blank" rel="noopener">Amazon&rsquo;s rate card</a>.</p>
      </div>
      <Table
        caption="Fulfillment fee per unit, standard-size, not apparel or dangerous goods. The 3.5% fuel and logistics surcharge is extra."
        head={['Size and weight', 'Item price', '2026 regular', 'Holiday, to Jan 14', 'From Jan 15, 2027']}
        rows={FULFILLMENT}
      />
      <div className="blog-content">
        <p>Compare the new rate with the 2026 regular rate, not with what you pay now. Holiday rates run through January 14, 2027, so some fees will drop in mid-January and still be higher than they were last summer.</p>
        <p>Two groups should look closely:</p>
        <ul>
          <li><strong>Items under $10 in five categories.</strong> Books and other media, computers, compact appliances, automotive and powersports, and musical instruments and AV production <a href={LOW_PRICE} target="_blank" rel="noopener">lose the under-$10 rates</a>. They pay the $10 to $50 rates instead. A 12+ to 16 oz book in the large standard tier goes from a 2026 regular rate of $3.78 to $4.67, before the surcharge.</li>
          <li><strong>Small and medium oversize items.</strong> Lower rates apply from January 15 through February 16. The corrected, higher rates start February 17. Amazon&rsquo;s example is a monitor that weighs 41 lb but is billed at 47 lb because of its size. Priced from $10 to $50, it goes from a 2026 regular rate of $43.81 to $27.10, then to $33.05, before the surcharge.</li>
        </ul>

        <h2>What happens to storage fees?</h2>
        <p>On February 1, 2027 Amazon drops the storage utilization surcharge and folds the aged inventory surcharge into <a href={STORAGE} target="_blank" rel="noopener">one monthly rate based on age</a>. Stock under 181 days keeps the same base rate. Compared with the old charges in the table, the biggest increase is for stock aged 181 to 210 days. Under the new rates the cost steps up at 181 days, and again, by more, at 271 days.</p>
      </div>
      <Table
        caption="Monthly storage per cubic foot, standard-size, January to September. Not dangerous goods, and not clothing, shoes, bags, jewelry or watches. The earlier column is our sum of Amazon’s base rate and aged inventory surcharge."
        head={['Age of stock', 'Before Feb 1, 2027', 'From Feb 1, 2027']}
        rows={STORAGE_ROWS}
      />
      <div className="blog-content">
        <p>The earlier column leaves out the storage utilization surcharge, which only some sellers paid. If you paid it, that charge ends on February 1. Dangerous goods, oversize items and stock older than 365 days have their own rates. Clothing, shoes, bags, jewelry and watches get lower rates from 181 to 270 days, but they were exempt from the aged surcharge at those ages before, so their standard-size rate still goes from $0.78 to $1.78. As now, storage costs more from October to December: Amazon adds $1.62 per cubic foot for standard-size items and $0.84 for bulky and oversize.</p>

        <h2>What else is new?</h2>
        <ul>
          <li><strong>Low-inventory-level fee.</strong> From February 1 it applies only when stock is <a href={LOW_INVENTORY} target="_blank" rel="noopener">below 28 days of supply</a> measured against both the four weeks before and the four weeks after the check. It also starts to cover all oversize tiers. Some products and new sellers are exempt, so check Amazon&rsquo;s list.</li>
          <li><strong>Buy X, Get Y promotions.</strong> From January 15 each one costs <a href={PROMOTIONS} target="_blank" rel="noopener">$5 plus 2% of promotion sales</a>, with the 2% part capped at $2,000. Amazon does not refund the fee when a customer returns the item.</li>
          <li><strong>What stays the same.</strong> The inbound placement service fee rate card does not change, and the 3.5% fuel and logistics surcharge on FBA fulfillment fees continues. That surcharge also spreads to AWD transportation fees on February 1.</li>
        </ul>

        <h2>What should I update in my numbers?</h2>
        <ul>
          <li><strong>Profit per product.</strong> Amazon&rsquo;s Fee Change Comparison dashboard, in Profit Analytics, shows the effect by account and product. Put the new fee, plus the surcharge, into your own margin sheet. A $4.26 fee is about $4.41 with 3.5% added.</li>
          <li><strong>The cut-off date.</strong> Amazon charges the fulfillment fee when the shipment leaves the fulfillment center, not when the customer orders. Orders placed just before January 15 can ship at the new rate.</li>
          <li><strong>A line for the low-inventory fee.</strong> It is inside the fulfillment fee today. From February 1 it shows as its own fee in the Payment view report. If your books or spreadsheet sort Amazon fees by name, give it a place before it lands in &ldquo;other.&rdquo; Amazon charges it four weeks after the inventory check.</li>
          <li><strong>Storage timing.</strong> Amazon charges each month&rsquo;s storage between the 7th and 15th of the next month. February is the first month at the new rates, so look for them in the March charge.</li>
          <li><strong>Promotion timing.</strong> Promotion fees that would have been charged in January wait for the first monthly bill in February. A quiet January does not mean the fees went away.</li>
          <li><strong>Old stock.</strong> List stock that is already over 180 days old on February 1, or soon will be, and decide whether to discount it, remove it or keep it.</li>
        </ul>
        <p>Fees come out of your payout before the money reaches your bank. If you record only the deposit, a fee increase looks like a drop in sales. Record gross sales and each fee separately, and you can see which one moved. Our <Link href="/fba-bookkeeping-system/">Amazon FBA bookkeeping guide</Link> shows how.</p>
      </div>

      <OwnOffer name="Amazon Seller Bookkeeping Spreadsheet 2026" placement="amazon_fba_fees_2027" text="a Google Sheets and Excel template with separate columns for FBA, storage and advertising fees, filled in from your monthly totals. This edition is for the 2026 tax year, so use it to close 2026 and set your starting point." />

      <section className="bg-navy rounded-xl p-6 sm:p-8 mt-10">
        <h2 className="font-display font-bold text-2xl text-white mb-3">Can&rsquo;t see your fees in QuickBooks?</h2>
        <p className="text-white/80 leading-relaxed mb-6">The Foundation Diagnosis is a $495 fixed-fee, read-only review of your QuickBooks file. You get a written verdict and a fixed cleanup quote before you pay anyone to change anything.</p>
        <div className="flex flex-wrap items-center gap-5">
          <TrackedLink href="/foundation-diagnosis" event="diagnosis_cta_click" data={{ placement: 'amazon_fba_fees_2027' }} className="inline-block px-7 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-colors text-sm text-center">See the Foundation Diagnosis</TrackedLink>
          <TrackedLink href="/books-health-check" event="health_check_click" data={{ placement: 'amazon_fba_fees_2027' }} className="text-white font-bold text-sm underline underline-offset-4 hover:text-gold">Or take the free Books Health Check</TrackedLink>
        </div>
      </section>

      <p className="text-xs text-gray-600 leading-relaxed mt-8">
        By Arnold Dizon, a tax preparer who holds an IRS PTIN and founder of ARJE Bookkeeping &amp; Tax Services in Henderson, Nevada. Sources read December 23, 2026. Amazon can change its fees, so check the linked page before you set a price. General information only, not tax or accounting advice for your situation. Amazon does not sponsor or endorse this page. More official links: <Link href="/seller-bookkeeping-resources/" className="underline">seller bookkeeping resources</Link>.
      </p>
    </article>
  )
}
