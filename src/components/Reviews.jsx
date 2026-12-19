import { REVIEWS, REVIEW_SUMMARY } from '../data/cars.js'
import { cn } from '../lib/format.js'
import { IconStar, IconCheck } from './Icons.jsx'

const AVATAR_COLORS = ['bg-brand', 'bg-ink', 'bg-[#1e40af]', 'bg-titanium', 'bg-[#0e7490]', 'bg-[#475569]']

function Stars({ rating, className = 'h-4 w-4' }) {
  return (
    <span className="flex items-center gap-0.5 text-amber" aria-label={`별점 ${rating}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <IconStar key={n} className={cn(className, n > rating && 'text-line')} />
      ))}
    </span>
  )
}

export default function Reviews({ limit, heading = '플릿 운영 후기', sub }) {
  const list = limit ? REVIEWS.slice(0, limit) : REVIEWS
  return (
    <section id="reviews" className="scroll-mt-20 bg-mist py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Field notes</p>
            <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">{heading}</h2>
            <p className="mt-2 max-w-lg text-sm text-ink-soft sm:text-[15px]">
              {sub || '세금계산서·주행거리·탁송까지 — 법인 담당자와 개인사업자가 직접 운영해 본 기록입니다.'}
            </p>
          </div>

          <div className="flex items-center gap-5 rounded-2xl bg-obsidian px-5 py-4 text-white shadow-card ring-1 ring-titanium/60">
            <div className="text-center">
              <p className="text-4xl font-extrabold leading-none tracking-tight text-brand-bright" data-testid="review-score">
                {REVIEW_SUMMARY.score}
              </p>
              <div className="mt-1.5 flex justify-center">
                <Stars rating={5} className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="h-10 w-px bg-titanium/60" />
            <div className="text-sm">
              <p className="font-bold">{REVIEW_SUMMARY.label}</p>
              <p className="mt-0.5 text-white/50">{REVIEW_SUMMARY.count.toLocaleString('ko-KR')}개 후기 평균</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {list.map((r, i) => (
            <article
              key={r.id}
              data-testid={`review-${r.id}`}
              className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white',
                    AVATAR_COLORS[i % AVATAR_COLORS.length],
                  )}
                  aria-hidden="true"
                >
                  {r.name.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
                    {r.name}
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-brand ring-1 ring-brand/15">
                      <IconCheck className="h-2.5 w-2.5" />
                      실제 구독 고객
                    </span>
                  </p>
                  <p className="mt-0.5 truncate text-xs text-ink-mute">{r.car}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <Stars rating={r.rating} />
                <span className="text-xs text-ink-mute tabular">{r.date}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{r.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-ink-mute">* 후기는 1차 프로토타입을 위한 예시 데이터입니다.</p>
      </div>
    </section>
  )
}
