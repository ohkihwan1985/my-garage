import { useState } from 'react'
import { cn } from '../lib/format.js'
import { IconChevronLeft, IconChevronRight } from './Icons.jsx'

export default function Gallery({ images, alt }) {
  const [index, setIndex] = useState(0)
  const total = images.length

  const go = (next) => setIndex(((next % total) + total) % total)

  const onKeyDown = (e) => {
    if (total < 2) return
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(index - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(index + 1)
    }
  }

  return (
    <div data-testid="gallery" role="region" aria-label={`${alt} 사진 갤러리`} onKeyDown={onKeyDown} tabIndex={0}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-mist">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt} 사진 ${i + 1}`}
            data-testid={`gallery-image-${i}`}
            aria-hidden={i !== index}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              i === index ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}

        <span
          className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur tabular"
          data-testid="gallery-counter"
        >
          {index + 1} / {total}
        </span>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="이전 사진"
              data-testid="gallery-prev"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition hover:bg-white"
            >
              <IconChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="다음 사진"
              data-testid="gallery-next"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition hover:bg-white"
            >
              <IconChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      {total > 1 ? (
        <div className="mt-3 flex gap-2.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}번째 사진 보기`}
              aria-current={i === index}
              data-testid={`gallery-thumb-${i}`}
              className={cn(
                'relative aspect-[16/10] w-24 overflow-hidden rounded-xl border transition sm:w-28',
                i === index ? 'border-brand ring-2 ring-brand/30' : 'border-line opacity-60 hover:opacity-100',
              )}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
