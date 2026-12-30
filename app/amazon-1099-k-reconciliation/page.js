import Link from 'next/link'
import Amazon1099KCheck from '@/components/Amazon1099KCheck'
import Check1099KOffer from '@/components/Check1099KOffer'
import OwnOffer from '@/components/OwnOffer'
import SellerListSignup from '@/components/SellerListSignup'
import TrackedLink from '@/components/TrackedLink'
import { siteConfig } from '@/lib/data'

const PAGE_URL = `${siteConfig.url}/amazon-1099-k-reconciliation/`
const TITLE = 'Why Your Amazon 1099-K Doesn’t Match Your Reports or Payouts'
const DESCRIPTION =
  'Amazon’s 1099-K counts gross sales by shipment date. Your payouts are net, and your reports can use another date. See how to tie them, with a free calculator.'
const PUBLISHED = '2026-12-22'
const UPDATED = '2026-12-23'

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/amazon-1099-k-reconciliation/' },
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
  dateModified: UPDATED,
  author: { '@type': 'Person', name: 'Arnold Dizon', url: `${siteConfig.url}/about/` },
  publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
}

const AMAZON_DETAIL = 'https://sellercentral.amazon.com/help/hub/reference/external/G7FRLEU6KSM3CDEJ'
const AMAZON_NOTICE = 'https://sellercentral.amazon.com/seller-forums/discussions/t/0046a66f-915a-4aa1-b343-d8f47ffcc4aa'
const AMAZON_FAQ = 'https://sellercentral.amazon.com/help/hub/reference/external/GT86AHE3YMNCB4P4'
const IRS_WHAT = 'https://www.irs.gov/businesses/what-to-do-with-form-1099-k'
const IRS_UNDERSTAND = 'https://www.irs.gov/businesses/understanding-your-form-1099-k'
const EBAY = 'https://www.ebay.com/help/selling/fees-credits-invoices/ebay-form-1099k?id=4794'

export default function Amazon1099KReconciliation() {
  return (
    <article className="max-w-3xl mx-auto px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <h1 className="font-display font-bold text-4xl text-navy leading-tight mb-6">Why doesn&rsquo;t my Amazon 1099-K match my reports or my payouts?</h1>

      <div className="blog-content">
        <p><strong>Your Amazon 1099-K is not supposed to match your bank deposits. It shows what buyers paid, before fees and refunds. It can also differ from your Seller Central reports, because Amazon builds the form by shipment date and those reports can use a different date.</strong></p>
        <p>So there are two separate questions: does the form agree with Amazon&rsquo;s own reports, and how do you get from the form to the cash you received? Answer them in that order.</p>

        <h2>What does Box 1a include?</h2>
        <p>Amazon calls it <a href={AMAZON_FAQ} target="_blank" rel="noopener">unadjusted gross sales</a>: the amount the buyer paid for each order, including shipping, gift wrap and sales tax. Three details catch sellers out:</p>
        <ul>
          <li><strong>Refunded orders stay in.</strong> Amazon counts the full order total even if you later refund all of it.</li>
          <li><strong>Fees are not taken out.</strong> Referral, fulfillment and other fees come off after the gross figure is set.</li>
          <li><strong>Your own discounts are taken out.</strong> A seller promotion comes off before the gross figure is set.</li>
        </ul>
        <p>Amazon&rsquo;s example: a $100 item with a $10 promotion and $15 shipping counts as $105. It still counts as $105 after a full refund.</p>

        <h2>How do I check the form against my reports?</h2>
        <p>Amazon gives <a href={AMAZON_DETAIL} target="_blank" rel="noopener">the steps and the formula</a>. In short:</p>
        <ul>
          <li>In Seller Central, open Reports, then Payments, then Reports Repository.</li>
          <li>Request a Transaction report for the calendar year, for all account types. If you have invoiced orders, include those too.</li>
          <li>Filter the type column to Order. Refund rows stay out.</li>
          <li>Total product sales, shipping credits, gift wrap credits, the tax columns for each, promotional rebates and promotional rebates tax. The two rebate columns are normally negative.</li>
        </ul>
        <p>Then check the orders around the new year. The form goes by shipment date. Amazon&rsquo;s 1099-K help page says the reports go by order date, but Amazon announced in 2026 that reports starting January 1, 2025 or later <a href={AMAZON_NOTICE} target="_blank" rel="noopener">go by posted date</a>. That notice does not say how the posted date relates to the shipment date.</p>
        <p>So check before you adjust. Look up a few late December orders and compare the date in the report with the shipment date. Adjust only for an order that the report puts in one year and the shipment date puts in the other. Do the same for the December before.</p>

        <h3>Free 1099-K check</h3>
        <p>Enter your totals for the year on the form. Nothing you type leaves your browser.</p>
      </div>

      <Amazon1099KCheck />

      <Check1099KOffer placement="amazon_1099k" />

      <div className="blog-content">
        <h2>What if there is still a difference?</h2>
        <ul>
          <li><strong>Orders near January 1.</strong> Compare the report date with the shipment date for late December orders in both years.</li>
          <li><strong>Sales tax.</strong> Compare the gap with your tax columns. If they match, tax Amazon collected and sent to the states may be in your report total but not on the form. Amazon&rsquo;s help page treats this tax differently for 2018 and earlier forms.</li>
          <li><strong>Invoiced orders.</strong> Amazon counts these by the date you received the funds, and they come in a separate report.</li>
          <li><strong>Other Amazon services.</strong> The form can include Amazon Pay and other Amazon payment services, not only marketplace sales.</li>
          <li><strong>A changed tax ID.</strong> If you updated your tax details during the year, you may get a separate form for each tax ID that met the reporting limits.</li>
          <li><strong>More than one seller account.</strong> Amazon consolidates gross sales for all accounts that share a tax ID, so add up the reports from every account before you compare.</li>
          <li><strong>Sales outside the US.</strong> The form is in US dollars. The reports are in local currency.</li>
        </ul>
        <p>If the amount itself looks wrong, the IRS says to <a href={IRS_WHAT} target="_blank" rel="noopener">ask the company that issued the form for a correction</a>, keep the correspondence, and not hold up your return while you wait. If no correction comes, individuals enter the incorrect amount in the space at the top of Schedule 1 (Form 1040). Amazon&rsquo;s help page says it does not issue updated forms, so keep the report that supports your figure.</p>

        <h2>How do I get from the form to my deposits?</h2>
        <p>Start with Box 1a. Take out refunds before tax, Amazon fees, and advertising paid from your balance. Take out sales tax Amazon collected and sent to the states only if your check above shows it is in Box 1a. Do not take out your promotions again. Add reimbursements. Then add the balance Amazon held at the start of the year and subtract the balance at the end. The result should be close to your deposits. Trace anything left, such as loan repayments or other account charges.</p>
        <p>If your books record only the deposits as income, sales and fees are both understated, and nothing in QuickBooks will tie to the form. That is a bookkeeping problem, and it is much easier to fix before the return is filed.</p>

        <h2>Do I pay tax on the whole 1099-K amount?</h2>
        <p>The IRS says Box 1a is not adjusted for fees, credits, refunds, shipping or discounts, and that <a href={IRS_WHAT} target="_blank" rel="noopener">those items can be deducted from the gross amount</a> when your records support them. On Amazon, your own promotions are already out of the figure, so do not deduct them again. Sole proprietors report the activity on Schedule C.</p>

        <h2>What if I didn&rsquo;t get a 1099-K?</h2>
        <p>Marketplaces must send one when your payments are <a href={IRS_UNDERSTAND} target="_blank" rel="noopener">more than $20,000 and you have more than 200 transactions</a>. <Link href="/state-1099-k-limits-2026/">Some states set lower limits</Link>. Business income is reportable with or without the form. Amazon provides it by January 31, in the Tax Document Library, and only the primary account user can open it there.</p>
        <p>Did you pay contractors yourself? That is a different form with a different limit. See <Link href="/1099-nec-threshold-2026/">the 1099-NEC limit for 2026</Link>.</p>

        <h2>Is eBay&rsquo;s 1099-K the same?</h2>
        <p>Not quite. <a href={EBAY} target="_blank" rel="noopener">eBay leaves out sales tax and canceled transactions</a>, and goes by the date it processed the funds. It also offers a 1099-K detailed report that lists every transaction behind the total, so start there.</p>
      </div>

      <OwnOffer name="Amazon Seller Bookkeeping Spreadsheet 2026" placement="amazon_1099k" text="a Google Sheets and Excel template with an FBA profit and loss, Schedule C lines and a QuickBooks account map." />

      <section className="bg-navy rounded-xl p-6 sm:p-8 mt-10">
        <h2 className="font-display font-bold text-2xl text-white mb-3">The form ties but the books don&rsquo;t?</h2>
        <p className="text-white/80 leading-relaxed mb-6">The Foundation Diagnosis is a $495 fixed-fee, read-only review of your QuickBooks file. You get a written verdict and a fixed cleanup quote before you pay anyone to change anything.</p>
        <div className="flex flex-wrap items-center gap-5">
          <TrackedLink href="/foundation-diagnosis" event="diagnosis_cta_click" data={{ placement: 'amazon_1099k' }} className="inline-block px-7 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-colors text-sm text-center">See the Foundation Diagnosis</TrackedLink>
          <TrackedLink href="/books-health-check" event="health_check_click" data={{ placement: 'amazon_1099k' }} className="text-white font-bold text-sm underline underline-offset-4 hover:text-gold">Or take the free Books Health Check</TrackedLink>
        </div>
      </section>

      <SellerListSignup placement="amazon_1099k" />

      <p className="text-xs text-gray-600 leading-relaxed mt-8">
        By Arnold Dizon, a QuickBooks Online ProAdvisor and founder of ARJE Bookkeeping and Tax Services in Henderson, Nevada. Sources read December 22 and 23, 2026. General information only, not tax or accounting advice for your situation. Amazon and eBay do not sponsor or endorse this page. More official links: <Link href="/seller-bookkeeping-resources/" className="underline">seller bookkeeping resources</Link>.
      </p>
    </article>
  )
}
