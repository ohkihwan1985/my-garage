import { useState } from 'react'
import { cn } from '../lib/format.js'

const MIN = 500
const MAX = 4000
const STEP = 100
const OTHER_LIMIT = 1700
const OTHER_RATE = 200 // 원 / km
const PRESETS = [1000, 1700, 2500, 4000]

const fmt = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`

/**
 * 주행거리 계산기 — 타사 구독(월 1,700km 한도, 초과 1km당 200원 가정)과
 * MY GARAGE 구독(주행거리 무제한, 초과 요금 0원)의 연간 추가 비용을 비교합니다.
 */
export default function RangeCalculator() {
  const [value, setValue] = useState(2500)

  const excess = Math.max(0, value - OTHER_LIMIT)
  const otherMonthly = excess * OTHER_RATE
  const otherAnnual = otherMonthly * 12
  const progress = ((value - MIN) / (MAX - MIN)) * 100
  const limitPos = ((OTHER_LIMIT - MIN) / (MAX - MIN)) * 100

  return (
    <section aria-labelledby="calculator-title" className="scroll-mt-20">
      <div className="overflow-hidden rounded-3xl bg-ink px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 왼쪽: 슬라이더 */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">Mileage calculator</p>
            <h2 id="calculator-title" className="mt-2 text-[24px] font-extrabold leading-tight tracking-tight sm:text-3xl">
              주행거리, 얼마나 뛰어도
              <br className="sm:hidden" /> 추가 요금 0원
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              슬라이더를 움직여 월 주행거리에 따른 타사 구독의 초과 비용과 MY GARAGE 구독의 차이를 확인해 보세요.
            </p>

            <div className="mt-8">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-white/60">월 주행거리</p>
                  <p className="mt-1 text-4xl font-extrabold tracking-tight text-mint tabular" data-testid="range-value">
                    월 {value.toLocaleString('ko-KR')}km
                  </p>
                </div>
                <p className="pb-1 text-right text-xs leading-relaxed text-white/55">
                  연간 {((value * 12) / 10000).toFixed(1)}만 km
                </p>
              </div>

              <div className="relative mt-7 pb-9">
                <input
                  type="range"
                  min={MIN}
                  max={MAX}
                  step={STEP}
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  aria-label="월 주행거리 (km)"
                  aria-valuetext={`월 ${value.toLocaleString('ko-KR')}km`}
                  data-testid="range-slider"
                  className="range-slider"
                  style={{ '--range-progress': `${progress}%` }}
                />
                {/* 타사 한도 마커 */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18px] h-3 w-0.5 -translate-x-1/2 bg-white/50"
                  style={{ left: `${limitPos}%` }}
                />
                <div className="pointer-events-none absolute inset-x-0 top-9 text-[11px] text-white/50">
                  <span className="absolute left-0">500km</span>
                  <span
                    className="absolute -translate-x-1/2 whitespace-nowrap text-white/75"
                    style={{ left: `${limitPos}%` }}
                  >
                    타사 평균 한도 1,700km
                  </span>
                  <span className="absolute right-0">4,000km</span>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setValue(p)}
                    data-testid={`range-preset-${p}`}
                    aria-pressed={value === p}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 transition',
                      value === p
                        ? 'bg-mint text-ink ring-mint'
                        : 'bg-white/5 text-white/70 ring-white/15 hover:bg-white/15 hover:text-white',
                    )}
                  >
                    월 {p.toLocaleString('ko-KR')}km
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 오른쪽: 비교 카드 */}
          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10" data-testid="other-cost-card">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white/85">타사 구독</h3>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/60">
                    평균 기준
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/50">월 1,700km 한도 · 초과 1km당 200원</p>
                <p className="mt-5 text-xs font-medium text-white/60">연간 추가 비용</p>
                <p className="mt-1 text-[28px] font-extrabold leading-none tracking-tight tabular" data-testid="other-annual-cost">
                  {fmt(otherAnnual)}
                </p>
                <p className="mt-2 text-xs text-white/55" data-testid="other-detail">
                  {excess > 0
                    ? `월 초과 ${excess.toLocaleString('ko-KR')}km × 200원 = 월 ${fmt(otherMonthly)}`
                    : '한도 1,700km 이내 — 초과 0km'}
                </p>
              </div>

              <div className="rounded-2xl bg-mint p-5 text-ink" data-testid="our-cost-card">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold">MY GARAGE 구독</h3>
                  <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[10px] font-bold">무제한</span>
                </div>
                <p className="mt-1 text-[11px] text-ink/60">주행거리 제한 없음 · 초과 요금 0원</p>
                <p className="mt-5 text-xs font-medium text-ink/60">연간 추가 비용</p>
                <p className="mt-1 text-[28px] font-extrabold leading-none tracking-tight tabular" data-testid="our-annual-cost">
                  0원
                </p>
                <p className="mt-2 text-xs text-ink/60">월 {value.toLocaleString('ko-KR')}km를 타도 추가 비용이 없습니다.</p>
              </div>
            </div>

            <div
              className="mt-4 flex flex-col gap-1.5 rounded-2xl bg-white/5 p-5 ring-1 ring-mint/30 sm:flex-row sm:items-center sm:justify-between"
              data-testid="savings-card"
            >
              <div>
                <p className="text-xs font-medium text-white/60">MY GARAGE로 바꾸면 연간 절약</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight text-mint tabular" data-testid="savings-amount">
                  {fmt(otherAnnual)}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-white/60 sm:max-w-[190px] sm:text-right">
                {excess > 0
                  ? `월 ${fmt(otherMonthly)}씩, 1년이면 ${fmt(otherAnnual)}을 아낍니다.`
                  : '1,700km를 넘겨 타면 절약 효과가 시작됩니다.'}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[11px] leading-relaxed text-white/40">
          * 타사 평균 월 1,700km 한도, 초과 1km당 200원을 가정한 단순 비교입니다. 실제 한도·초과 요금은 타사 상품과
          계약 조건에 따라 다릅니다. MY GARAGE 구독은 월 주행거리 무제한으로 초과 요금이 없습니다.
        </p>
      </div>
    </section>
  )
}
