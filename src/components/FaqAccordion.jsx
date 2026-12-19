import { useState } from 'react'
import { cn } from '../lib/format.js'
import { IconChevronDown } from './Icons.jsx'

export default function FaqAccordion({ items, idPrefix = 'faq', defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${idPrefix}-panel-${i}`
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              data-testid={`${idPrefix}-item-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-bold tracking-tight transition hover:bg-mist/60 sm:px-6 sm:text-base"
            >
              <span className="flex items-start gap-3">
                <span className="mt-0.5 text-sm font-extrabold text-brand" aria-hidden="true">
                  Q
                </span>
                {item.q}
              </span>
              <IconChevronDown
                className={cn('h-5 w-5 shrink-0 text-ink-mute transition-transform duration-300', isOpen && 'rotate-180 text-brand')}
              />
            </button>
            <div
              id={panelId}
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-[46px] text-sm leading-relaxed text-ink-soft sm:px-6 sm:pb-6 sm:pl-[50px]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
