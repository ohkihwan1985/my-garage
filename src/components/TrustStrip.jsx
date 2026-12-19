import { cn } from '../lib/format.js'

// MY GARAGE SUBSCRIPTION STANDARD — 개인·개인사업자·법인 모두에게 동일한 기준을 숫자로 먼저 보여주는 지표 밴드.
const ITEMS = [
  { stat: '6', unit: '대', title: '100% 전기차 라인업', desc: '테슬라 5종 · 메르세데스-EQB 1종, 전 차종 순수 전기차' },
  { stat: '0', unit: '원', title: '주행거리 초과 요금', desc: '월 주행거리 무제한 · 초과 요금 없음' },
  { stat: '100', unit: '%', title: '세금계산서 발행', desc: '사업자·법인 발행 가능 · 비용처리 상담 포함' },
  { stat: '3', unit: '개월', title: '이후 자유 반납 · 교체', desc: '위약금 없이 다른 전기차로 교체' },
]

export default function TrustStrip() {
  return (
    <section aria-label="서비스 핵심 혜택" data-testid="fleet-standard" className="border-b border-line bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-9">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">Subscription standard</p>
          <p className="text-[11px] font-medium text-ink-mute">개인·개인사업자·법인 모두 동일한 조건 · 100% 전기차</p>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-x-0">
          {ITEMS.map(({ stat, unit, title, desc }, i) => (
            <div
              key={title}
              className={cn(
                'flex flex-col border-l-2 border-line pl-4',
                i === 0 ? 'lg:border-l-0 lg:pl-0' : 'lg:pl-6',
                i === 0 && 'border-l-0 pl-0',
              )}
            >
              <dt className="order-2 mt-1 text-xs font-semibold text-ink-soft">{title}</dt>
              <dd className="order-1 flex items-baseline gap-1">
                <span className="text-[30px] font-extrabold leading-none tracking-tight text-ink tabular sm:text-[34px]">
                  {stat}
                </span>
                <span className="text-sm font-bold text-brand">{unit}</span>
              </dd>
              <dd className="order-3 mt-1 text-[11px] leading-relaxed text-ink-mute sm:text-xs">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
