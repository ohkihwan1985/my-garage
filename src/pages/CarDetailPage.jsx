import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CARS, DETAIL_FAQS, FAQS, BRAND_KO } from '../data/cars.js'
import { cn, man, km, dateKo, dateKoFull, toISODate, earliestDelivery } from '../lib/format.js'
import { toggleWishlist, useIsWished } from '../lib/store.js'
import Gallery from '../components/Gallery.jsx'
import BottomBar from '../components/BottomBar.jsx'
import ApplyModal from '../components/ApplyModal.jsx'
import RangeCalculator from '../components/RangeCalculator.jsx'
import CostCompareTable from '../components/CostCompareTable.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import Reviews from '../components/Reviews.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import {
  IconArrowRight,
  IconCalendar,
  IconTruck,
  IconGauge,
  IconShield,
  IconWallet,
  IconPin,
  IconHeart,
  IconInfo,
} from '../components/Icons.jsx'

const ICONS = {
  calendar: IconCalendar,
  truck: IconTruck,
  gauge: IconGauge,
  shield: IconShield,
  wallet: IconWallet,
  pin: IconPin,
}

export default function CarDetailPage() {
  const { id } = useParams()
  const car = CARS.find((c) => c.id === id)
  const [applyOpen, setApplyOpen] = useState(false)
  const wished = useIsWished(id)

  if (!car) return <NotFoundPage />

  const earliest = earliestDelivery(car.deliveryLeadDays)
  const earliestIso = toISODate(earliest)

  const conditionRows = [
    { key: 'term', label: '이용 기간', value: '3 / 6 / 12 / 24 / 36개월 중 선택', note: '3개월 이후 위약금 없는 자유 반납', icon: 'calendar' },
    {
      key: 'deliveryDate',
      label: '배송 가능일',
      value: `${dateKoFull(earliestIso)}부터`,
      note: `결제 완료 후 영업일 ${car.deliveryLeadDays}일 이내 · 원하는 날짜 선택 가능`,
      icon: 'truck',
    },
    { key: 'deliveryArea', label: '배송 지역 · 배송비', value: '수도권(서울 · 경기 · 인천) 무료 배송', note: '지방은 상담 후 협의', icon: 'pin' },
    { key: 'mileage', label: '주행거리 제한', value: '월 주행거리 무제한', note: '초과 요금 0원 · 전 구간 동일', icon: 'gauge' },
    {
      key: 'deposit',
      label: '보증금',
      value: `월 구독료 1개월분 — ${man(car.monthly)}`,
      note: '반납 후 차량 상태 확인 뒤 정산 · 환급',
      icon: 'wallet',
    },
    {
      key: 'insurance',
      label: '보험 조건',
      value: '고객 직접 가입 (구독료 별도)',
      note: `자차 · 대인 · 대물 · 자손 종합보험 · 운전자 만 ${car.minDriverAge}세 이상 · 자기부담금 30만 원`,
      icon: 'shield',
    },
  ]

  const specs = [
    ['브랜드', `${car.brandKo} (${car.brand})`],
    ['모델', car.model],
    ['연식', `${car.year}년형`],
    ['주행거리', km(car.km)],
    ['에너지', car.fuel === 'EV' ? '전기 (EV)' : car.fuel],
    ['파워트레인 · 트림', car.engine],
    ['승차 인원', `${car.seats}인승`],
    ['색상', car.color],
  ]

  const detailFaqs = [...DETAIL_FAQS, ...FAQS.slice(0, 4)]

  return (
    <article className="bg-white pb-28 lg:pb-32" data-testid="car-detail" data-car-id={car.id}>
      <div className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6 sm:pt-8">
        {/* 브레드크럼 */}
        <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-mute">
          <Link to="/" className="hover:text-ink">
            홈
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/#catalog" className="hover:text-ink">
            차량 라인업
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-ink">{car.shortName}</span>
        </nav>

        {/* 갤러리 + 요약 */}
        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Gallery images={car.images} alt={`${car.brandKo} ${car.model}`} />
            <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-ink-mute">
              <IconInfo className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {car.imageCredit
                ? `실차 사진입니다. ${car.imageCredit}.`
                : '차량 이미지는 1차 프로토타입용 AI 생성 예시 이미지로 실차와 다를 수 있습니다.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              {car.isNew ? (
                <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-white shadow-sm shadow-brand/30 ring-1 ring-brand-bright/40">새로 입고</span>
              ) : null}
              <span className="rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-ink-soft">
                {car.category}
              </span>
              <span className="rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-ink-soft">
                {car.fuel === 'EV' ? '전기차 (EV)' : car.fuel}
              </span>
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-brand">
              {car.brand} · {BRAND_KO[car.brand]}
            </p>
            <h1 className="mt-1 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
              {car.brandKo} {car.model}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{car.tagline}</p>

            <div className="mt-6 rounded-3xl bg-obsidian p-5 text-white ring-1 ring-titanium/60">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-white/55">월 구독료</p>
                  <p className="mt-1 text-[34px] font-extrabold leading-none tracking-tight" data-testid="detail-price">
                    월 {man(car.monthly)}
                  </p>
                </div>
                <p className="text-right text-xs leading-relaxed text-white/55">
                  보증금 {man(car.monthly)}
                  <br />
                  (1개월분 · 반납 후 정산)
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-titanium/50 pt-3.5 text-[11px] font-semibold text-white/70">
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 ring-1 ring-titanium/70">사업자·법인 세금계산서 발행</span>
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 ring-1 ring-titanium/70">전용 매니저 탁송</span>
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 ring-1 ring-titanium/70">주행거리 무제한</span>
              </div>
            </div>

            <ul className="mt-5 grid gap-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <IconCalendar className="h-4 w-4 text-brand" />
                <span className="text-ink-soft">이용 기간</span>
                <strong className="ml-auto font-bold">3~36개월</strong>
              </li>
              <li className="flex items-center gap-2.5">
                <IconTruck className="h-4 w-4 text-brand" />
                <span className="text-ink-soft">배송 시작일</span>
                <strong className="ml-auto font-bold" data-testid="detail-delivery">
                  {dateKo(earliest)}부터
                </strong>
              </li>
              <li className="flex items-center gap-2.5">
                <IconGauge className="h-4 w-4 text-brand" />
                <span className="text-ink-soft">주행거리</span>
                <strong className="ml-auto font-bold">무제한</strong>
              </li>
              <li className="flex items-center gap-2.5">
                <IconShield className="h-4 w-4 text-brand" />
                <span className="text-ink-soft">보험</span>
                <strong className="ml-auto font-bold">고객 직접 가입</strong>
              </li>
            </ul>

            <div className="mt-6 flex gap-2.5">
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                data-testid="apply-cta"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-4 text-[15px] font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark active:scale-[0.99]"
              >
                이 차로 신청하기
                <IconArrowRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(car.id)}
                aria-pressed={wished}
                data-testid="detail-wish"
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-2xl border px-4 py-4 text-sm font-bold transition',
                  wished
                    ? 'border-rose-200 bg-rose-50 text-rose-500'
                    : 'border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink',
                )}
              >
                <IconHeart filled={wished} className="h-5 w-5" />
                {wished ? '찜함' : '찜하기'}
              </button>
            </div>
            <p className="mt-2.5 text-center text-xs text-ink-mute">
              신청 후 영업일 1일 이내 전용 매니저가 연락드립니다. 사업자·법인 세금계산서 발행과 결제 조건도 함께 안내해 드립니다.
            </p>
          </div>
        </div>

        {/* 핵심 조건표 + 차량 제원 */}
        <section className="mt-14 scroll-mt-24" aria-labelledby="condition-title">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Terms at a glance</p>
          <h2 id="condition-title" className="mt-2 text-[26px] font-extrabold leading-tight tracking-tight sm:text-[32px]">
            핵심 조건
          </h2>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card lg:col-span-7" data-testid="condition-table">
              <div className="hidden grid-cols-[190px_1fr] gap-6 bg-ink px-6 py-3.5 text-sm font-bold text-white sm:grid">
                <span>항목</span>
                <span>조건</span>
              </div>
              <dl>
                {conditionRows.map((row) => {
                  const Icon = ICONS[row.icon]
                  return (
                    <div
                      key={row.key}
                      data-testid={`condition-${row.key}`}
                      className="grid grid-cols-1 gap-1 border-t border-line px-5 py-4 first:border-t-0 sm:grid-cols-[190px_1fr] sm:gap-6 sm:px-6 sm:py-5"
                    >
                      <dt className="flex items-center gap-2 text-sm font-bold text-ink-soft">
                        <Icon className="h-4 w-4 text-brand" />
                        {row.label}
                      </dt>
                      <dd>
                        <p className="text-[15px] font-bold leading-snug">{row.value}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-mute">{row.note}</p>
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>

            <div className="rounded-3xl border border-line bg-mist/60 p-5 sm:p-6 lg:col-span-5" data-testid="spec-card">
              <h3 className="text-lg font-bold tracking-tight">차량 정보</h3>
              <dl className="mt-4 divide-y divide-line text-sm">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 py-2.5">
                    <dt className="shrink-0 text-ink-mute">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-ink-mute">
                실차의 옵션 · 상태는 상담 시 확정되며, 계약 전 실차 사진과 상태 점검표를 제공합니다.
              </p>
            </div>
          </div>
        </section>

        {/* 주행거리 계산기 */}
        <div className="mt-14">
          <RangeCalculator />
        </div>

        {/* 비용 비교표 */}
        <div className="mt-14">
          <CostCompareTable />
        </div>
      </div>

      {/* 신청부터 받기까지 */}
      <div className="mt-4">
        <ProcessSteps withLifestyle={false} />
      </div>

      {/* FAQ */}
      <section className="scroll-mt-20 bg-mist py-14 sm:py-20" aria-labelledby="detail-faq-title" data-testid="detail-faq">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">FAQ</p>
            <h2 id="detail-faq-title" className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
              이 차가 궁금하다면
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
              배송 · 보험 · 주행거리 · 반납에 대해 고객님이 가장 많이 묻는 질문을 모았습니다.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={detailFaqs} idPrefix="detail-faq" />
          </div>
        </div>
      </section>

      {/* 이용 사례 */}
      <Reviews
        limit={3}
        heading="실제 구독 사례"
        sub={null}
      />

      <ApplyModal car={car} open={applyOpen} onClose={() => setApplyOpen(false)} />
      <BottomBar
        car={car}
        earliest={earliest}
        wished={wished}
        onApply={() => setApplyOpen(true)}
        onWish={() => toggleWishlist(car.id)}
      />
    </article>
  )
}
