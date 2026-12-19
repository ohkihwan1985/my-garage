import { REVIEWS, REVIEW_SUMMARY } from '../data/cars.js'
import { cn } from '../lib/format.js'
import { IconStar, IconCheck } from './Icons.jsx'

// 별점 — 어두운 배경(옵시디언) 위에서도 비어 있는 별이 구분되도록 미채움 별은 titanium.
function Stars({ rating, className = 'h-4 w-4' }) {
  return (
    <span className="flex items-center gap-0.5 text-amber" aria-label={`별점 ${rating}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <IconStar key={n} className={cn(className, n > rating && 'text-titanium')} />
      ))}
    </span>
  )
}

// MY GARAGE FLEET CASE NOTES — 일반 B2C 후기 목록이 아닌 B2B '도입 사례 파일' 섹션.
// 상단 요약 바(평균 만족도 · 재계약/연장 비율 · 법인·사업자 비중 · 고주행 비중) + 케이스 카드(업종 배지 · 차종 태그 ·
// 도입 배경 / 운영 효과 · 핵심 포인트 태그 · 별점). 딥 옵시디언 배경 + 코발트 포인트로 앞뒤 흰색 섹션과 구분합니다.
export default function Reviews({ limit, heading = '현장에서 검증한 플릿 도입 사례', sub }) {
  const list = limit ? REVIEWS.slice(0, limit) : REVIEWS
  const isCaseThree = list.length === 3

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative scroll-mt-20 overflow-hidden bg-obsidian py-16 text-white sm:py-24"
    >
      {/* 도면(blueprint) 그리드 + 코발트 글로우 */}
      <div aria-hidden="true" className="case-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-[440px] w-[440px] rounded-full bg-brand/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-brand-dark/30 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* 섹션 헤더 */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-bright">Fleet case notes</p>
            <h2
              id="reviews-title"
              className="mt-2 text-balance text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55 sm:text-[15px]">
              {sub ||
                '법인·개인사업자·스타트업이 실제로 운영하며 남긴 도입 기록입니다. 업종과 역할, 이용 차종, 도입 배경과 운영 효과까지 케이스 파일로 정리했습니다.'}
            </p>
          </div>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-titanium/80 bg-white/[0.03] px-3.5 py-2 text-[11px] font-semibold text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" aria-hidden="true" />
            Case file 01 — 06 · 도입 사례 기준
          </p>
        </div>

        {/* 상단 요약 바 — 평균 만족도 + 플릿 운영 지표 3종 */}
        <div
          data-testid="review-summary"
          role="group"
          aria-label="도입 사례 요약 지표"
          className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-titanium/70 bg-titanium/70 lg:grid-cols-[1.15fr_1fr_1fr_1fr]"
        >
          <div className="col-span-2 flex items-center gap-4 bg-ink p-5 sm:p-6 lg:col-span-1">
            <div className="shrink-0">
              <p className="flex items-baseline gap-1">
                <span
                  className="text-[44px] font-extrabold leading-none tracking-tight text-white tabular"
                  data-testid="review-score"
                >
                  {REVIEW_SUMMARY.score}
                </span>
                <span className="text-sm font-bold text-white/40">/ 5.0</span>
              </p>
              <p className="mt-2">
                <Stars rating={5} className="h-3.5 w-3.5" />
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-white">평균 만족도</p>
              <p className="mt-1 text-xs leading-relaxed text-white/45">
                운영 사례 {REVIEW_SUMMARY.count.toLocaleString('ko-KR')}건 기준
              </p>
            </div>
          </div>

          {REVIEW_SUMMARY.stats.map((s, i) => (
            <div
              key={s.label}
              className={cn('bg-ink p-5 sm:p-6', i === 2 && 'col-span-2 lg:col-span-1')}
              data-testid={`review-stat-${i + 1}`}
            >
              <p className="flex items-baseline gap-0.5">
                <span className="text-[30px] font-extrabold leading-none tracking-tight text-white tabular sm:text-[34px]">
                  {s.value}
                </span>
                <span className="text-sm font-bold text-brand-bright">{s.unit}</span>
              </p>
              <p className="mt-2 text-[13px] font-bold text-white">{s.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-white/45 sm:text-xs">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* B2B 케이스 카드 */}
        <div
          className={cn(
            'mt-5 grid gap-4 sm:gap-5',
            isCaseThree ? 'md:grid-cols-2 xl:grid-cols-3' : 'md:grid-cols-2',
          )}
        >
          {list.map((r) => (
            <article
              key={r.id}
              data-testid={`review-${r.id}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-titanium/70 bg-ink/95 p-5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] transition-colors hover:border-brand-bright/50 sm:p-6"
            >
              {/* 케이스 번호 고스트 워터마크 */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 top-2 select-none text-[72px] font-extrabold leading-none tracking-tighter text-white/[0.035] tabular"
              >
                {r.caseNo}
              </span>

              <div className="relative flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 rounded-md bg-brand px-2 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white tabular">
                    CASE {r.caseNo}
                  </span>
                  <span className="truncate rounded-full border border-titanium bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-white/70">
                    {r.badge}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Stars rating={r.rating} className="h-3.5 w-3.5" />
                  <span className="text-xs font-bold text-white/65 tabular">{r.rating}.0</span>
                </div>
              </div>

              <h3 className="relative mt-4 text-pretty text-[17px] font-extrabold leading-[1.45] tracking-tight text-white sm:text-[19px]">
                {r.headline}
              </h3>

              <dl className="relative mt-4 space-y-3 text-[13px] leading-relaxed sm:text-sm">
                <div className="grid grid-cols-[46px_1fr] gap-x-3">
                  <dt className="pt-0.5 text-[11px] font-bold tracking-tight text-white/35">도입 배경</dt>
                  <dd className="text-white/60">{r.background}</dd>
                </div>
                <div className="grid grid-cols-[46px_1fr] gap-x-3 border-t border-dashed border-titanium/70 pt-3">
                  <dt className="pt-0.5 text-[11px] font-bold tracking-tight text-brand-bright">운영 효과</dt>
                  <dd className="font-medium text-white/90">{r.effect}</dd>
                </div>
              </dl>

              <div className="relative mt-5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 rounded-md bg-brand/25 px-2 py-1 text-brand-bright ring-1 ring-brand-bright/30">
                  <IconCheck className="h-3 w-3" aria-hidden="true" />
                  {r.car}
                </span>
                <span className="rounded-md bg-white/[0.06] px-2 py-1 text-white/70 ring-1 ring-titanium/70">
                  이용 {r.term}
                </span>
                <span className="rounded-md bg-white/[0.06] px-2 py-1 text-white/70 ring-1 ring-titanium/70">
                  {r.mileage}
                </span>
              </div>

              <ul className="relative mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-white/40" aria-label="핵심 포인트">
                {r.tags.map((t) => (
                  <li key={t}>#{t}</li>
                ))}
              </ul>

              <div className="relative mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 border-t border-titanium/70 pt-4">
                  <p className="min-w-0 text-[13px] font-bold leading-snug text-white">{r.author}</p>
                  <p className="shrink-0 text-[11px] text-white/35 tabular">{r.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-white/35">* 도입 사례와 지표는 1차 프로토타입을 위한 예시 데이터입니다.</p>
      </div>
    </section>
  )
}
