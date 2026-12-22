'use client'

import { useState } from 'react'
import TrackedLink from '@/components/TrackedLink'
import OwnOffer from '@/components/OwnOffer'

// Every entry is in the static HTML; search and category buttons only hide entries.
export default function SellerResources({ categories, resources }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('all')

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const matches = r => {
    if (active !== 'all' && r.category !== active) return false
    const text = `${r.title} ${r.question} ${r.summary} ${r.source}`.toLowerCase()
    return words.every(w => text.includes(w))
  }
  const shown = resources.filter(matches)

  const pill = on =>
    `px-4 py-2 rounded-full text-sm font-medium border transition-colors ${on ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-navy/20 hover:border-navy/50'}`

  return (
    <>
      <div className="mb-10">
        <label htmlFor="resource-search" className="block font-bold text-navy text-sm mb-2">Search the directory</label>
        <input
          id="resource-search"
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Try 1099-K, inventory or settlement"
          className="w-full px-4 py-3 rounded-lg border border-navy/30 bg-white text-navy text-base mb-4"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={active === 'all'} onClick={() => setActive('all')} className={pill(active === 'all')}>All topics</button>
          {categories.map(c => (
            <button key={c.id} type="button" aria-pressed={active === c.id} onClick={() => setActive(c.id)} className={pill(active === c.id)}>{c.name}</button>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-4" aria-live="polite">Showing {shown.length} of {resources.length}</p>
      </div>

      {shown.length === 0 && (
        <p className="text-[#444] leading-[1.8]">Nothing matches that yet. Try a shorter word, or choose All topics.</p>
      )}

      {categories.map(c => {
        const items = shown.filter(r => r.category === c.id)
        if (!items.length) return null
        return (
          <section key={c.id} id={c.id} className="mb-14 scroll-mt-24">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mb-2">{c.name}</h2>
            <p className="text-[#444] leading-relaxed mb-4">{c.intro}</p>
            <ul className="divide-y divide-navy/10 border-t border-navy/10">
              {items.map(r => (
                <li key={r.id} id={r.id} className="py-6 scroll-mt-24">
                  <h3 className="font-display font-bold text-lg text-navy leading-snug mb-2">{r.question}</h3>
                  <p className="text-[#444] leading-relaxed mb-3">{r.summary}</p>
                  <p className="text-sm">
                    <TrackedLink href={r.url} event="seller_resource_click" data={{ id: r.id }} target="_blank" rel="noopener" className="text-teal font-bold underline underline-offset-4 hover:text-navy">
                      {r.title}
                    </TrackedLink>
                    <span className="text-gray-600"> · {r.source}</span>
                  </p>
                </li>
              ))}
            </ul>
            {c.offer && <OwnOffer name={c.offer.name} text={c.offer.text} placement={`seller_resources_${c.id}`} />}
            {c.next && (
              <p className="text-sm text-[#444] leading-relaxed mt-2 border-t border-navy/10 pt-5">
                {c.next.text}{' '}
                <TrackedLink href={c.next.href} event={c.next.event} data={{ placement: `seller_resources_${c.id}` }} className="text-teal font-bold underline underline-offset-4 hover:text-navy">
                  {c.next.label}
                </TrackedLink>
              </p>
            )}
          </section>
        )
      })}
    </>
  )
}
