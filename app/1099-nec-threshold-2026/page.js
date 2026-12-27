import Link from 'next/link'
import OwnOffer from '@/components/OwnOffer'
import TrackedLink from '@/components/TrackedLink'
import { siteConfig } from '@/lib/data'

const PAGE_URL = `${siteConfig.url}/1099-nec-threshold-2026/`
const TITLE = 'Is the 1099-NEC Limit $2,000 for 2026? What Changed and What Didn’t'
const DESCRIPTION =
  'Yes. For payments made in 2026, Form 1099-NEC starts at $2,000, not $600. See which amounts stayed at $600 or $10, who gets a form, and the February 1, 2027 due date.'
const PUBLISHED = '2026-12-26'

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/1099-nec-threshold-2026/' },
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

const INSTRUCTIONS = 'https://www.irs.gov/instructions/i1099mec'
const PUB_1099 = 'https://www.irs.gov/publications/p1099'
const GUIDE = 'https://www.irs.gov/businesses/small-businesses-self-employed/a-guide-to-information-returns'
const REQUIRED = 'https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return'
const FORM_1099K = 'https://www.irs.gov/instructions/i1099k'
const PENALTIES = 'https://www.irs.gov/payments/information-return-penalties'
const EFILE = 'https://www.irs.gov/filing/e-file-information-returns'
const IRIS = 'https://www.irs.gov/filing/e-file-information-returns-with-iris'
const FIRE = 'https://www.irs.gov/e-file-providers/filing-information-returns-electronically-fire'
const SE_TAX = 'https://www.irs.gov/taxtopics/tc554'

const AMOUNTS = [
  ['Services by someone who is not your employee', '1099-NEC', '$2,000 or more'],
  ['Fees to an attorney for legal services', '1099-NEC', '$2,000 or more'],
  ['Rent, such as office space or equipment', '1099-MISC', '$2,000 or more'],
  ['Prizes, awards and most other income', '1099-MISC', '$2,000 or more'],
  ['Settlement money paid to an attorney', '1099-MISC', '$600 or more'],
  ['Royalties', '1099-MISC', '$10 or more'],
]

const PENALTY_ROWS = [
  ['Up to 30 days late', '$60'],
  ['31 days late through August 1', '$130'],
  ['After August 1, or never filed', '$340'],
  ['Intentional disregard', '$690'],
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

export default function Form1099NecThreshold2026() {
  return (
    <article className="max-w-3xl mx-auto px-5 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <h1 className="font-display font-bold text-4xl text-navy leading-tight mb-6">Is the 1099-NEC limit $2,000 for payments made in 2026?</h1>

      <div className="blog-content">
        <p><strong>Yes. For payments made in 2026, you generally file Form 1099-NEC when you paid someone who is not your employee $2,000 or more for services during the year. For payments made before 2026, the limit was $600. The 2026 Form 1099-NEC is due Monday, February 1, 2027.</strong></p>
        <p>Not every 1099 amount moved. A few stayed at $600 or $10, and Form 1099-K has its own rules. The figures here come from <a href={INSTRUCTIONS} target="_blank" rel="noopener">the IRS instructions for the 2026 forms</a>, read on December 26, 2026. This page covers federal rules only. Your state may have its own, so check with its tax agency.</p>

        <h2>What is $2,000 now, and what is still $600 or $10?</h2>
      </div>
      <Table caption="When a business files, by type of payment made in 2026" head={['What you paid for', 'Form', 'Total for the year']} rows={AMOUNTS} />
      <div className="blog-content">
        <p>One IRS summary page shows $2,000 for settlement money paid to an attorney, but the form instructions and Publication 1099 both say $600.</p>
        <p>The limit is a total for the year, not per payment. If you paid a product photographer $900 in March and $1,200 in October, the total is $2,100, so the $2,000 test is met.</p>
        <p>The $2,000 figure can change. The IRS says it <a href={PUB_1099} target="_blank" rel="noopener">will be adjusted for inflation beginning in calendar year 2027</a>, so check the amount again before you file for payments made in 2027.</p>

        <h2>Who gets a 1099-NEC from an online seller?</h2>
        <p>The IRS lists <a href={INSTRUCTIONS} target="_blank" rel="noopener">four conditions</a>. In general, you report a payment when all four are met:</p>
        <ul>
          <li>You paid someone who is not your employee.</li>
          <li>You paid for services in the course of your business, including parts and materials supplied as part of the service. Personal payments do not count.</li>
          <li>You paid an individual, partnership or estate, or in some cases a corporation.</li>
          <li>You paid them at least $2,000 during the year.</li>
        </ul>
        <p>For a seller, that could be a freelance photographer, a listing writer, a packing helper who is not on payroll, or a bookkeeper. Contractors outside the United States follow different rules that this page does not cover.</p>

        <h2>Which payments do I leave out?</h2>
        <ul>
          <li><strong>Inventory, freight and storage.</strong> The IRS says payments for merchandise, freight, storage and similar items do not need a form.</li>
          <li><strong>Payments by card or through a payment network.</strong> Payments by credit card or other payment card, and third-party network payments, are reported on Form 1099-K by the company that processes them. They do not go on your 1099-NEC or 1099-MISC.</li>
          <li><strong>Most corporations.</strong> Payments to a corporation, including an LLC taxed as a C or S corporation, generally do not need a form. Attorney fees are an exception: report those even if the law firm is a corporation.</li>
          <li><strong>Rent paid to a property manager.</strong> You do not report rent you pay to a real estate agent or property manager. They report what they pass on to the owner.</li>
        </ul>
        <p>So split each contractor&rsquo;s total by how you paid. If you paid a designer $3,000 by credit card and $500 by check, only the $500 counts toward your limit.</p>

        <h2>Did the 1099-K limit change to $2,000 too?</h2>
        <p>No. Payment apps and marketplaces must file Form 1099-K when a seller&rsquo;s payments are <a href={FORM_1099K} target="_blank" rel="noopener">more than $20,000 and there are more than 200 transactions</a>. The IRS lists <a href={GUIDE} target="_blank" rel="noopener">no minimum for payment card transactions</a>. The company that processes the payments files that form, not you. If yours does not match your records, see <Link href="/amazon-1099-k-reconciliation/">why an Amazon 1099-K differs from your reports</Link>.</p>

        <h2>When are the 2026 forms due?</h2>
        <p>January 31, 2027 is a Sunday, so the due date moves to the next business day, <strong>Monday, February 1, 2027</strong>. For Form 1099-NEC, that is the date for both the IRS copy and the contractor&rsquo;s copy. There is <a href={PUB_1099} target="_blank" rel="noopener">no automatic extension</a> of time to file Form 1099-NEC.</p>
        <p>Form 1099-MISC has two dates. The recipient&rsquo;s copy is generally due February 1, 2027 as well. The IRS copy is due later: Monday, March 1, 2027 on paper, because February 28 is a Sunday, or March 31, 2027 if you file electronically. If you report settlement money paid to an attorney, the recipient&rsquo;s copy has a later date.</p>

        <h2>Do I have to file electronically?</h2>
        <p>You must if you have <a href={EFILE} target="_blank" rel="noopener">10 or more information returns</a>. That is a combined count of all types, and it includes Forms W-2. Six 1099-NECs and four W-2s make ten.</p>
        <ul>
          <li><strong>The free IRS option is <a href={IRIS} target="_blank" rel="noopener">the IRIS Taxpayer Portal</a>.</strong> You need a code first, called a Transmitter Control Code. The IRS says <a href={EFILE} target="_blank" rel="noopener">an application may take up to 45 days</a>, so one sent in late December may not be ready by February 1. If you do not have a code yet, look at filing software or a preparer as well.</li>
          <li><strong>The older FIRE system is closed.</strong> From January 1, 2027, <a href={FIRE} target="_blank" rel="noopener">you must use IRIS instead</a>, and a code issued for FIRE does not work there.</li>
          <li><strong>Filing on paper?</strong> Order the official forms. The IRS says <a href={REQUIRED} target="_blank" rel="noopener">Copy A downloaded from its website cannot be scanned</a>, and a penalty may apply for filing it.</li>
        </ul>

        <h2>What does it cost to be late?</h2>
      </div>
      <Table caption="IRS penalty per form for forms due in 2027" head={['How late', 'Penalty per form']} rows={PENALTY_ROWS} />
      <div className="blog-content">
        <p>The IRS charges <a href={PENALTIES} target="_blank" rel="noopener">separate penalties</a> for the form you file and for the copy you give the contractor, so one missed contractor can count twice. The IRS may remove or reduce a penalty if you acted in good faith and can show reasonable cause.</p>

        <h2>What should I do before the end of January?</h2>
        <ul>
          <li><strong>List everyone you paid for services or rent in 2026,</strong> with totals for the year. Leave out card and payment network payments.</li>
          <li><strong>Mark who reached $2,000.</strong> Check attorneys separately, because being a corporation does not exempt them.</li>
          <li><strong>Get a Form W-9 from each one.</strong> It gives you the name, tax ID number and business type. If someone will not give you a tax ID number, <a href={PUB_1099} target="_blank" rel="noopener">backup withholding at 24%</a> may apply to payments that must be reported.</li>
          <li><strong>Check for backup withholding.</strong> If you withheld federal income tax from a contractor under those rules, you file the form whatever the amount.</li>
          <li><strong>Still owe forms for 2025 or earlier?</strong> The old $600 limit applies to those payments.</li>
        </ul>

        <h2>I was paid less than $2,000 and got no form. Is it still income?</h2>
        <p>Yes, it can be. The limit decides whether the payer must send a form, not whether you owe tax. The IRS says a payment that needs no form <a href={INSTRUCTIONS} target="_blank" rel="noopener">may still be taxable to the person who received it</a>. You usually must pay self-employment tax if your <a href={SE_TAX} target="_blank" rel="noopener">net earnings from self-employment were $400 or more</a>. Use your own invoices and bank records.</p>
      </div>

      <OwnOffer name="The 2026 1099 Compliance Guide for Small Business" placement="1099_nec_threshold_2026" text="a short guide to 1099 forms for small businesses, by Arnold Dizon." />

      <section className="bg-navy rounded-xl p-6 sm:p-8 mt-10">
        <h2 className="font-display font-bold text-2xl text-white mb-3">Can&rsquo;t get a clean contractor total from QuickBooks?</h2>
        <p className="text-white/80 leading-relaxed mb-6">The Foundation Diagnosis is a $495 fixed-fee, read-only review of your QuickBooks file. You get a written verdict and a fixed cleanup quote before you pay anyone to change anything.</p>
        <div className="flex flex-wrap items-center gap-5">
          <TrackedLink href="/foundation-diagnosis" event="diagnosis_cta_click" data={{ placement: '1099_nec_threshold_2026' }} className="inline-block px-7 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-colors text-sm text-center">See the Foundation Diagnosis</TrackedLink>
          <TrackedLink href="/books-health-check" event="health_check_click" data={{ placement: '1099_nec_threshold_2026' }} className="text-white font-bold text-sm underline underline-offset-4 hover:text-gold">Or take the free Books Health Check</TrackedLink>
        </div>
      </section>

      <p className="text-xs text-gray-600 leading-relaxed mt-8">
        By Arnold Dizon, a tax preparer who holds an IRS PTIN and founder of ARJE Bookkeeping &amp; Tax Services in Henderson, Nevada. Sources read December 26, 2026. General information only, not tax or accounting advice for your situation. The IRS does not sponsor or endorse this page. More official links: <Link href="/seller-bookkeeping-resources/" className="underline">seller bookkeeping resources</Link>.
      </p>
    </article>
  )
}
