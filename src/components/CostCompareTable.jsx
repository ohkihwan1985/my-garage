import { COST_ROWS } from '../data/cars.js'
import { IconCheck } from './Icons.jsx'

const COLS = 'grid grid-cols-[1.1fr_1fr_0.95fr] items-center gap-2 sm:grid-cols-[1.3fr_1fr_1fr] sm:gap-4'

export default function CostCompareTable() {
  return (
    <section aria-labelledby="cost-title">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Total cost matrix</p>
      <h2 id="cost-title" className="mt-2 text-[26px] font-extrabold leading-tight tracking-tight sm:text-[32px]">
        직접 보유 vs MY GARAGE 구독
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-[15px]">
        같은 전기차를 내 돈으로 샀을 때 직접 챙겨야 하는 비용들. MY GARAGE 구독은 보험료를 뺀 나머지 항목이 월 구독료에 포함됩니다.
        충전 비용은 직접 부담하지만 유류비보다 훨씬 적게 듭니다.
      </p>

      <div className="mt-7 overflow-hidden rounded-3xl border border-line bg-white shadow-card" data-testid="cost-table">
        <div className={`${COLS} bg-obsidian px-4 py-4 text-[11px] font-bold text-white sm:px-6 sm:text-sm`}>
          <span>비용 항목</span>
          <span className="text-white/55">직접 보유 시</span>
          <span className="flex items-center gap-1.5 text-brand-bright">
            <span className="hidden h-1.5 w-1.5 rounded-full bg-brand-bright sm:inline-block" />
            MY GARAGE 구독
          </span>
        </div>

        {COST_ROWS.map((row, i) => (
          <div
            key={row.item}
            data-testid={`cost-row-${i}`}
            className={`${COLS} border-t border-line px-4 py-3.5 text-[12px] sm:px-6 sm:py-4 sm:text-sm ${
              i % 2 === 1 ? 'bg-mist/70' : 'bg-white'
            }`}
          >
            <div>
              <p className="font-bold leading-snug">{row.item}</p>
              <p className="mt-0.5 text-[10px] leading-snug text-ink-mute sm:text-[11px]">{row.note}</p>
            </div>
            <p className="font-medium text-ink-soft">{row.direct}</p>
            <div>
              {row.included ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-1 text-[10px] font-bold text-brand ring-1 ring-brand/15 sm:px-2.5 sm:text-xs">
                  <IconCheck className="h-3 w-3" />
                  구독료 포함
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2 py-1 text-[10px] font-bold text-ink-soft ring-1 ring-line sm:px-2.5 sm:text-xs">
                  고객 직접 가입
                </span>
              )}
            </div>
          </div>
        ))}

        <div className="border-t border-line bg-mist px-4 py-4 text-xs leading-relaxed text-ink-soft sm:px-6 sm:text-[13px]">
          <strong className="font-bold text-ink">직접 보유하면 연 250만 원 이상</strong>의 추가 지출이 생길 수 있습니다.
          <br />
          <span className="text-ink-mute">
            * 위 금액은 프리미엄 전기차 기준 평균 추정치이며 차량·운전 이력·지역에 따라 달라집니다. 전기차는 엔진오일·배기 계통
            정비가 없어 소모품 비용이 더 적습니다.
          </span>
        </div>
      </div>
    </section>
  )
}
