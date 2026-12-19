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
 * 주행거리 벤치마크 대시보드 — 왼쪽 컴팩트 컨트롤 타일에서 월 주행거리를 조정하면,
 * 오른쪽 사이드-바이-사이드 비교 매트릭스(타사 구독 vs MY GARAGE 구독)와
 * 연간 절약 요약 바가 실시간으로 갱신됩니다.
 */
export default function RangeCalculator() {
  const [value, setValue] = useState(2500)

  const excess = Math.max(0, value - OTHER_LIMIT)
  const otherMonthly = excess * OTHER_RATE
  const otherAnnual = otherMonthly * 12
  const progress = ((value - MIN) / (MAX - MIN)) * 100
  const limitPos = ((OTHER_LIMIT - MIN) / (MAX - MIN)) * 100

  const ourCell = 'bg-brand-soft/70'

  return (
    <section aria-labelledby="calculator-title" className="scroll-mt-20">
      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
        {/* 헤더 밴드 */}
        <div className="flex flex-col gap-2 border-b border-line bg-mist px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">Mileage benchmark</p>
            <h2 id="calculator-title" className="mt-1.5 text-[22px] font-extrabold leading-tight tracking-tight sm:text-[28px]">
              주행거리, 얼마나 뛰어도 <span className="text-brand">추가 요금 0원</span>
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-ink-soft sm:text-right sm:text-sm">
            월 주행거리를 조정하면 타사 구독 대비 연간 초과 비용 차이를 바로 계산해 드립니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* 왼쪽: 컴팩트 컨트롤 타일 (옵시디언) */}
          <div className="flex flex-col bg-obsidian px-5 py-7 text-white sm:px-7 lg:col-span-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-white/55">월 주행거리</p>
                <p
                  className="mt-1 text-[32px] font-extrabold leading-none tracking-tight text-brand-bright tabular sm:text-[36px]"
                  data-testid="range-value"
                >
                  월 {value.toLocaleString('ko-KR')}km
                </p>
              </div>
              <p className="pb-1 text-right text-[11px] leading-relaxed text-white/45">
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
              <div className="pointer-events-none absolute inset-x-0 top-9 text-[11px] text-white/45">
                <span className="absolute left-0">500km</span>
                <span
                  className="absolute -translate-x-1/2 whitespace-nowrap text-white/70"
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
                      ? 'bg-brand text-white ring-brand shadow-sm shadow-brand/30'
                      : 'bg-white/[0.05] text-white/70 ring-titanium/70 hover:bg-white/10 hover:text-white',
                  )}
                >
                  월 {p.toLocaleString('ko-KR')}km
                </button>
              ))}
            </div>

            <div className="mt-auto hidden rounded-xl bg-white/[0.04] p-4 ring-1 ring-titanium/70 lg:block">
              <p className="text-[11px] font-medium text-white/45">MY GARAGE 전 차량 공통</p>
              <p className="mt-1 text-[13px] font-semibold text-white/85">월 주행거리 무제한 · 초과 요금 0원 · 전 구간 동일</p>
            </div>
          </div>

          {/* 오른쪽: 사이드-바이-사이드 비교 매트릭스 */}
          <div className="px-5 py-7 sm:px-7 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line">
              <table className="w-full table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[27%]" />
                  <col className="w-[36.5%]" />
                  <col className="w-[36.5%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-line">
                    <th
                      scope="col"
                      className="bg-mist px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-ink-mute sm:px-4"
                    >
                      비교 항목
                    </th>
                    <th scope="col" className="bg-mist px-3 py-3 align-top sm:px-4" data-testid="other-cost-card">
                      <span className="block text-[12px] font-bold text-ink-soft sm:text-sm">타사 구독</span>
                      <span className="mt-1 inline-block rounded-full bg-white px-1.5 py-0.5 text-[9px] font-semibold text-ink-mute ring-1 ring-line sm:text-[10px]">
                        평균 기준
                      </span>
                    </th>
                    <th scope="col" className="bg-obsidian px-3 py-3 align-top text-white sm:px-4" data-testid="our-cost-card">
                      <span className="block text-[12px] font-bold sm:text-sm">MY GARAGE 구독</span>
                      <span className="mt-1 inline-block rounded-full bg-brand-bright/15 px-1.5 py-0.5 text-[9px] font-bold text-brand-bright ring-1 ring-brand-bright/40 sm:text-[10px]">
                        무제한
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[11px] sm:text-[13px]">
                  <tr className="border-b border-line">
                    <th scope="row" className="px-3 py-3 font-semibold text-ink-soft sm:px-4">
                      월 주행 한도
                    </th>
                    <td className="px-3 py-3 text-ink-soft sm:px-4">월 1,700km</td>
                    <td className={cn(ourCell, 'px-3 py-3 font-bold text-brand sm:px-4')}>무제한</td>
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-3 py-3 font-semibold text-ink-soft sm:px-4">
                      초과 단가
                    </th>
                    <td className="px-3 py-3 text-ink-soft sm:px-4">1km당 200원</td>
                    <td className={cn(ourCell, 'px-3 py-3 font-bold text-brand sm:px-4')}>0원</td>
                  </tr>
                  <tr className="border-b border-line">
                    <th scope="row" className="px-3 py-3 font-semibold text-ink-soft sm:px-4">
                      월 초과 비용
                    </th>
                    <td className="px-3 py-3 font-semibold text-ink tabular sm:px-4">{fmt(otherMonthly)}</td>
                    <td className={cn(ourCell, 'px-3 py-3 font-bold text-brand tabular sm:px-4')}>0원</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-3 py-3.5 font-semibold text-ink sm:px-4">
                      연간 추가 비용
                    </th>
                    <td className="px-3 py-3.5 sm:px-4" data-testid="other-annual-cost">
                      <span className="block text-[14px] font-extrabold leading-none tracking-tight text-ink tabular sm:text-[20px]">
                        {fmt(otherAnnual)}
                      </span>
                    </td>
                    <td className="bg-gradient-to-br from-[#172554] to-[#1e3a8a] px-3 py-3.5 sm:px-4" data-testid="our-annual-cost">
                      <span className="block text-[16px] font-extrabold leading-none tracking-tight text-white tabular sm:text-[22px]">
                        0원
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-ink-mute" data-testid="other-detail">
              {excess > 0
                ? `타사 구독 기준 · 월 초과 ${excess.toLocaleString('ko-KR')}km × 200원 = 월 ${fmt(otherMonthly)}`
                : '타사 구독 기준 · 한도 1,700km 이내 — 초과 0km'}
            </p>

            <div
              className="mt-4 flex flex-col gap-1.5 rounded-2xl border border-brand/15 bg-brand-soft px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              data-testid="savings-card"
            >
              <div>
                <p className="text-xs font-semibold text-brand/80">MY GARAGE로 바꾸면 연간 절약</p>
                <p
                  className="mt-1 text-[24px] font-extrabold leading-none tracking-tight text-brand tabular sm:text-[28px]"
                  data-testid="savings-amount"
                >
                  {fmt(otherAnnual)}
                </p>
              </div>
              <p className="text-[11px] leading-relaxed text-ink-soft sm:max-w-[200px] sm:text-right sm:text-xs">
                {excess > 0
                  ? `월 ${fmt(otherMonthly)}씩, 1년이면 ${fmt(otherAnnual)}을 아낍니다.`
                  : '1,700km를 넘겨 타면 절약 효과가 시작됩니다.'}
              </p>
            </div>
          </div>
        </div>

        <p className="border-t border-line bg-mist px-5 py-4 text-[11px] leading-relaxed text-ink-mute sm:px-8">
          * 타사 평균 월 1,700km 한도, 초과 1km당 200원을 가정한 단순 비교입니다. 실제 한도·초과 요금은 타사 상품과
          계약 조건에 따라 다릅니다. MY GARAGE 구독은 월 주행거리 무제한으로 초과 요금이 없습니다.
        </p>
      </div>
    </section>
  )
}
