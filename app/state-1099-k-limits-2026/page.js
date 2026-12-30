import Link from 'next/link'
import OwnOffer from '@/components/OwnOffer'
import TrackedLink from '@/components/TrackedLink'
import { siteConfig } from '@/lib/data'

const PAGE_URL = `${siteConfig.url}/state-1099-k-limits-2026/`
const TITLE = 'Which States Have a Lower 1099-K Limit for 2026?'
const DESCRIPTION =
  'Some states set a 1099-K or 1099 limit below the federal $20,000 and 200 transactions. See what each official page says, and where the 2026 amount is unclear.'
const PUBLISHED = '2026-12-30'

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/state-1099-k-limits-2026/' },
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

const IRS_FORM = 'https://www.irs.gov/instructions/i1099k'
const IRS_UNDERSTAND = 'https://www.irs.gov/businesses/understanding-your-form-1099-k'
const IRS_GUIDE = 'https://www.irs.gov/businesses/small-businesses-self-employed/a-guide-to-information-returns'
const US_6041 = 'https://www.law.cornell.edu/uscode/text/26/6041'
const IL = 'https://tax.illinois.gov/research/publications/pubs/filing-and-storage-requirements-for-employers-and-payers.html'
const MA = 'https://www.mass.gov/info-details/form-1099-filing-requirements'
const MA_REG = 'https://www.mass.gov/regulations/830-CMR-62c81-massachusetts-reporting-requirements-for-third-party-settlement-organizations'
const MT = 'https://revenuefiles.mt.gov/files/Forms/Montana_Employer_and_Information_Agent_Guide_2027.pdf'
const VT = 'https://tax.vermont.gov/business-and-corp/withholding-tax/1099-k'
const VT_LAW = 'https://legislature.vermont.gov/statutes/section/32/151/05862d'
const MD_LAW = 'https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gtg&section=10-825&enactments=false'
const MD_GUIDE = 'https://www.marylandcomptroller.gov/content/dam/mdcomp/tax/instructions/2026/reporting-1099-instructions.pdf'
const VA_LAW = 'https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-356/'
const VA_FILING = 'https://www.tax.virginia.gov/withholding-tax'
const MO = 'https://dor.mo.gov/taxation/business/tax-types/withholding/documents/Missouri1099FilingGuidelines.pdf'
const VA_PAGE = 'https://www.tax.virginia.gov/news/did-you-receive-1099-k-what-you-need-know'
const NJ = 'https://www.nj.gov/treasury/taxation/'
const NJ_WT = 'https://www.nj.gov/treasury/taxation/pdf/current/njwt.pdf'
const AR = 'https://www.dfa.arkansas.gov/wp-content/uploads/Mag_Media.pdf'
const DC = 'https://otr.cfo.dc.gov/sites/default/files/dc/sites/otr/publication/attachments/2025%20MyTax%201099_W2G%20instructions%20v1.0_Final.pdf'
const AMAZON = 'https://sellercentral.amazon.com/help/hub/reference/external/GT86AHE3YMNCB4P4'
const EBAY = 'https://www.ebay.com/help/selling/fees-credits-invoices/ebay-form-1099k?id=4794'
const STRIPE = 'https://docs.stripe.com/connect/1099-K'

const NAMED = [
  ['Illinois', 'More than $1,000, and 4 or more transactions', IL],
  ['Massachusetts', '$600 or more, any number of transactions', MA],
  ['Montana', '$600', MT],
  ['Vermont', '$2,000 or more', VT],
]

const TIED = [
  ['Maryland', 'Law points to the federal limit that is now $2,000. The state’s 2026 guide gives no dollar amount.', MD_LAW],
  ['Virginia', 'Law points to the same federal limit. The state’s filing page still says $600.', VA_FILING],
]

const GENERAL = [
  ['Arkansas', '$2,500', AR],
  ['District of Columbia', '$600 (2025 guide)', DC],
  ['New Jersey', '$1,000 or more', NJ],
]

function StateTable({ caption, amountHead, rows }) {
  return (
    <div className="overflow-x-auto my-6 border border-navy/15 rounded-lg bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full text-sm text-left text-[#444]">
        <caption className="text-left text-xs text-gray-600 px-2 sm:px-4 pt-3 pb-2">{caption}</caption>
        <thead className="bg-navy text-white">
          <tr>{['State', amountHead, 'Source'].map(h => <th key={h} scope="col" className="px-2 sm:px-4 py-3 font-bold align-bottom">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([state, amount, url]) => (
            <tr key={state} className="border-t border-navy/10 align-top">
              <th scope="row" className="px-2 sm:px-4 py-3 font-bold text-navy">{state}</th>
              <td className="px-2 sm:px-4 py-3">{amount}</td>
              <td className="px-2 sm:px-4 py-3"><a href={url} target="_blank" rel="noopener" aria-label={`Official source for ${state}`} className="text-teal font-bold underline underline-offset-4 hover:text-navy">Official</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function State1099KLimits2026() {
  return (
    <article className="max-w-3xl mx-auto px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <h1 className="font-display font-bold text-4xl text-navy leading-tight mb-6">Which states have a lower 1099-K limit than the IRS for 2026?</h1>

      <div className="blog-content">
        <p><strong>Illinois, Massachusetts, Montana and Vermont each publish their own, lower Form 1099-K amount. Maryland and Virginia have laws that set a lower limit, but the 2026 dollar amount is not clear from their own pages. Arkansas, New Jersey and the District of Columbia have lower limits for 1099 forms in general.</strong></p>
        <p>The federal rule is higher. A marketplace or payment app must file Form 1099-K only when your payments are <a href={IRS_FORM} target="_blank" rel="noopener">more than $20,000 and you have more than 200 transactions</a>. (Card payments through your own card processor <a href={IRS_GUIDE} target="_blank" rel="noopener">have no minimum</a>.) So a seller in one of these places can get a form, or have one filed with the state, at a much smaller amount.</p>
        <p>We read each state&rsquo;s own page or law on December 30, 2026. This is not a promise that no other state has a rule. If yours is not here, check with its tax agency.</p>

        <h2>Which states name a 1099-K amount?</h2>
      </div>
      <StateTable caption="States that publish their own Form 1099-K amount" amountHead="State amount" rows={NAMED} />
      <div className="blog-content">
        <ul>
          <li><strong>Illinois</strong> needs both parts: a total over $1,000 and at least four separate transactions. It applies to forms issued to someone with an Illinois address.</li>
          <li><strong>Massachusetts</strong> applies to anyone with a Massachusetts address. The company must <a href={MA_REG} target="_blank" rel="noopener">send you a copy too</a>, even when no federal form is due.</li>
          <li><strong>Montana</strong> lists $600 for Form 1099-K in its guide for employers and information agents, dated November 2026. It covers payments to a Montana resident or business.</li>
          <li><strong>Vermont</strong> had a $600 limit before 2026. Its page now says $2,000, and <a href={VT_LAW} target="_blank" rel="noopener">its law follows a federal limit</a> that went up for 2026. Older lists may still show $600.</li>
        </ul>
        <p>The Illinois and Montana pages are about filing with the state. They do not say you must be sent a copy.</p>

        <h2>Why are Maryland and Virginia unclear?</h2>
      </div>
      <StateTable caption="States whose law borrows another federal limit" amountHead="What we found" rows={TIED} />
      <div className="blog-content">
        <p><a href={MD_LAW} target="_blank" rel="noopener">Maryland&rsquo;s law</a> and <a href={VA_LAW} target="_blank" rel="noopener">Virginia&rsquo;s law</a> replace the federal 1099-K limit with the one in <a href={US_6041} target="_blank" rel="noopener">section 6041(a) of the tax code</a>. That is the limit behind Form 1099-MISC. It was $600, and it is <a href={IRS_GUIDE} target="_blank" rel="noopener">$2,000 for payments made in 2026</a>. Read that way, both states moved to $2,000. Vermont&rsquo;s law points to the same section, and its page now shows $2,000.</p>
        <p>But neither state&rsquo;s page confirms it. <a href={VA_FILING} target="_blank" rel="noopener">Virginia&rsquo;s filing page</a> still tells companies to use $600, and so does <a href={VA_PAGE} target="_blank" rel="noopener">its 2021 article</a> for people who get the form. <a href={MD_GUIDE} target="_blank" rel="noopener">Maryland&rsquo;s 2026 guide</a> repeats that the form is required without giving an amount. Stripe, a payment company, <a href={STRIPE} target="_blank" rel="noopener">still lists $600 for both</a>. If you live in either state, do not be surprised by a form for as little as $600.</p>

        <h2>What about Arkansas, New Jersey and Washington, DC?</h2>
      </div>
      <StateTable caption="Places with a lower limit for 1099 forms in general" amountHead="General 1099 amount" rows={GENERAL} />
      <div className="blog-content">
        <p>These pages set one amount for 1099 forms as a group. They do not say how it applies when the IRS does not require the 1099-K at all.</p>
        <ul>
          <li><strong>Arkansas</strong> uses $2,500 when no Arkansas income tax was withheld. The document was last revised in December 2023.</li>
          <li><strong>The District of Columbia</strong> uses $600 for residents. We found its guide for 2025 forms but not one for 2026, so check for a newer one.</li>
          <li><strong>New Jersey</strong> says on its tax homepage that it has not raised its $1,000 limit for 2026. <a href={NJ_WT} target="_blank" rel="noopener">Its withholding guide</a> applies that amount to anyone required to file a federal 1099 of any type.</li>
        </ul>
        <p>Missouri also has a lower amount, <a href={MO} target="_blank" rel="noopener">$1,200 from a Missouri source</a>, but only when the same form must go to the IRS too. So it does not lower the 1099-K limit for a seller.</p>

        <h2>Will Amazon or eBay send me one because of my state?</h2>
        <p>eBay may. It says it issues forms to sellers who meet <a href={EBAY} target="_blank" rel="noopener">the IRS or state minimum</a>. Amazon is less clear. <a href={AMAZON} target="_blank" rel="noopener">Its help page</a> says you will not receive a form if you did not meet the IRS limits, but it also notes that certain states have a different threshold. Neither page lists the states.</p>
        <p>Both say they provide the form by January 31. A form sent only because of a state rule can come later. Virginia, for example, tells companies to send your copy <a href={VA_FILING} target="_blank" rel="noopener">by February 28</a>.</p>

        <h2>I am under the limit in my state. Do I still report the sales?</h2>
        <p>Yes, if you sell goods or services. The limit decides who must send a form, not what you owe. The IRS says you <a href={IRS_UNDERSTAND} target="_blank" rel="noopener">must report all income</a> from selling goods or services, with or without a form. Personal items count when you sell them at a gain.</p>

        <h2>What should I do if a form arrives?</h2>
        <ul>
          <li><strong>Check the name, tax ID number and address.</strong> Several of these state rules depend on your address.</li>
          <li><strong>Expect a gross number.</strong> Box 1a is the total before fees and refunds, so it will usually be higher than the money you received.</li>
          <li><strong>Tie it to your records.</strong> If you sell on Amazon, see <Link href="/amazon-1099-k-reconciliation/">why an Amazon 1099-K differs from your reports</Link>.</li>
          <li><strong>Look for more than one.</strong> Each marketplace or payment app can send its own form.</li>
        </ul>
        <p>Paying contractors yourself? That is a different form with its own limit. See <Link href="/1099-nec-threshold-2026/">the 2026 1099-NEC limit</Link>.</p>
      </div>

      <OwnOffer name="Reseller Spreadsheet 2026" placement="state_1099_k_limits_2026" text="a Google Sheets and Excel tracker with profit per item, so you can see what is left after fees and cost." />

      <section className="bg-navy rounded-xl p-6 sm:p-8 mt-10">
        <h2 className="font-display font-bold text-2xl text-white mb-3">Can&rsquo;t match the form to your QuickBooks?</h2>
        <p className="text-white/80 leading-relaxed mb-6">The Foundation Diagnosis is a $495 fixed-fee, read-only review of your QuickBooks file. You get a written verdict and a fixed cleanup quote before you pay anyone to change anything.</p>
        <div className="flex flex-wrap items-center gap-5">
          <TrackedLink href="/foundation-diagnosis" event="diagnosis_cta_click" data={{ placement: 'state_1099_k_limits_2026' }} className="inline-block px-7 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-colors text-sm text-center">See the Foundation Diagnosis</TrackedLink>
          <TrackedLink href="/books-health-check" event="health_check_click" data={{ placement: 'state_1099_k_limits_2026' }} className="text-white font-bold text-sm underline underline-offset-4 hover:text-gold">Or take the free Books Health Check</TrackedLink>
        </div>
      </section>

      <p className="text-xs text-gray-600 leading-relaxed mt-8">
        By Arnold Dizon, a QuickBooks Online ProAdvisor and founder of ARJE Bookkeeping and Tax Services in Henderson, Nevada. Sources read December 30, 2026. States can change these amounts, so check the linked page. General information only, not tax or accounting advice for your situation. The IRS, the states, Amazon, eBay and Stripe do not sponsor or endorse this page. More official links: <Link href="/seller-bookkeeping-resources/" className="underline">seller bookkeeping resources</Link>.
      </p>
    </article>
  )
}
