import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Modal, { ModalHeader } from './Modal.jsx'
import { addApplication } from '../lib/store.js'
import {
  cn,
  man,
  dateKo,
  dateKoFull,
  toISODate,
  earliestDelivery,
  formatPhone,
  isValidPhone,
} from '../lib/format.js'
import { IconCheck, IconTruck, IconCalendar, IconWallet, IconArrowRight } from './Icons.jsx'

const TERMS = [3, 6, 12, 24, 36]

const METRO = ['서울', '경기', '인천']
const LOCAL = ['부산', '대구', '대전', '광주', '울산', '세종', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주']

const fieldBase =
  'w-full rounded-2xl border bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink-mute/70 focus:border-brand focus:ring-4 focus:ring-brand/10'
const fieldOk = 'border-line'
const fieldErr = 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/10'

function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1 text-[13px] font-medium text-rose-500">
      <span aria-hidden="true">ⓘ</span>
      {children}
    </p>
  )
}

export default function ApplyModal({ car, open, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [term, setTerm] = useState(12)
  const [deliveryDate, setDeliveryDate] = useState('')
  const [region, setRegion] = useState('서울')
  const [memo, setMemo] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('form')
  const [created, setCreated] = useState(null)
  const successRef = useRef(null)
  const formRef = useRef(null)

  const minDate = car ? toISODate(earliestDelivery(car.deliveryLeadDays)) : ''
  const maxDate = car ? toISODate(new Date(Date.now() + 1000 * 60 * 60 * 24 * 60)) : ''

  useEffect(() => {
    if (!open || !car) return
    setName('')
    setPhone('')
    setTerm(12)
    setDeliveryDate(toISODate(earliestDelivery(car.deliveryLeadDays)))
    setRegion('서울')
    setMemo('')
    setAgreed(false)
    setErrors({})
    setStep('form')
    setCreated(null)
  }, [open, car])

  useEffect(() => {
    if (step === 'done' && successRef.current) successRef.current.focus()
  }, [step])

  if (!car) return null

  const validate = () => {
    const next = {}
    if (name.trim().length < 2) next.name = '이름을 2자 이상 입력해 주세요.'
    if (!isValidPhone(phone)) next.phone = '휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)'
    if (!deliveryDate) next.deliveryDate = '희망 배송일을 선택해 주세요.'
    else if (deliveryDate < minDate) next.deliveryDate = `가장 빠른 배송일은 ${dateKo(new Date(minDate))}입니다.`
    if (!region) next.region = '배송 지역을 선택해 주세요.'
    if (!agreed) next.agree = '이용약관 및 개인정보처리방침에 동의해 주세요.'
    return next
  }

  const focusFirstError = (errs) => {
    const order = ['name', 'phone', 'deliveryDate', 'region', 'agree']
    const firstKey = order.find((k) => errs[k])
    if (!firstKey || !formRef.current) return
    const el = formRef.current.querySelector(`[name="${firstKey}"]`)
    if (el) el.focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs)
      return
    }
    const app = addApplication({
      carId: car.id,
      brand: car.brand,
      brandKo: car.brandKo,
      model: car.model,
      shortName: car.shortName,
      image: car.images[0],
      monthly: car.monthly,
      name: name.trim(),
      phone,
      term,
      deliveryDate,
      region,
      memo: memo.trim(),
    })
    setCreated(app)
    setStep('done')
  }

  const isMetro = METRO.includes(region)

  return (
    <Modal
      open={open && !!car}
      onClose={onClose}
      titleId="apply-title"
      name="apply"
      className="sm:max-w-xl"
    >
      <ModalHeader
        titleId="apply-title"
        title={step === 'done' ? '신청 완료' : 'MY GARAGE 구독 신청'}
        subtitle={step === 'done' ? '아래 내용으로 접수되었습니다.' : '전용 매니저가 영업일 1일 이내에 연락드립니다.'}
        onClose={onClose}
      />

      {step === 'form' ? (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6" data-testid="apply-form">
          {/* 차량 요약 */}
          <div className="flex items-center gap-4 rounded-2xl bg-mist p-3.5" data-testid="apply-summary">
            <img src={car.images[0]} alt="" className="h-16 w-24 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">{car.brand}</p>
              <p className="truncate text-[15px] font-bold">
                {car.brandKo} {car.model}
              </p>
              <p className="mt-0.5 text-[13px] text-ink-soft">
                월 <strong className="font-bold text-ink">{man(car.monthly)}</strong> · 보증금 {man(car.monthly)} (1개월분)
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="apply-name" className="mb-1.5 block text-[13px] font-bold">
                  이름 <span className="text-rose-500">*</span>
                </label>
                <input
                  id="apply-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="홍길동"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                  }}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'apply-name-err' : undefined}
                  data-testid="apply-name"
                  className={cn(fieldBase, errors.name ? fieldErr : fieldOk)}
                />
                <FieldError id="apply-name-err">{errors.name}</FieldError>
              </div>

              <div>
                <label htmlFor="apply-phone" className="mb-1.5 block text-[13px] font-bold">
                  휴대폰 번호 <span className="text-rose-500">*</span>
                </label>
                <input
                  id="apply-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="010-1234-5678"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value))
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }))
                  }}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'apply-phone-err' : undefined}
                  data-testid="apply-phone"
                  className={cn(fieldBase, errors.phone ? fieldErr : fieldOk)}
                />
                <FieldError id="apply-phone-err">{errors.phone}</FieldError>
              </div>
            </div>

            <fieldset>
              <legend className="mb-1.5 text-[13px] font-bold">
                희망 이용 기간 <span className="text-rose-500">*</span>
              </legend>
              <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="희망 이용 기간">
                {TERMS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={term === t}
                    data-testid={`apply-term-${t}`}
                    onClick={() => setTerm(t)}
                    className={cn(
                      'rounded-2xl border py-3 text-sm font-bold transition',
                      term === t
                        ? 'border-brand bg-brand text-white shadow-sm'
                        : 'border-line bg-white text-ink-soft hover:border-brand/40 hover:text-ink',
                    )}
                  >
                    {t}개월
                  </button>
                ))}
              </div>
              {term === 3 ? (
                <p className="mt-2 text-xs text-ink-mute">3개월은 최소 이용 기간입니다. 이후에는 위약금 없이 반납할 수 있어요.</p>
              ) : null}
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="apply-date" className="mb-1.5 block text-[13px] font-bold">
                  희망 배송일 <span className="text-rose-500">*</span>
                </label>
                <input
                  id="apply-date"
                  name="deliveryDate"
                  type="date"
                  min={minDate}
                  max={maxDate}
                  value={deliveryDate}
                  onChange={(e) => {
                    setDeliveryDate(e.target.value)
                    if (errors.deliveryDate) setErrors((p) => ({ ...p, deliveryDate: undefined }))
                  }}
                  aria-invalid={!!errors.deliveryDate}
                  aria-describedby={errors.deliveryDate ? 'apply-date-err' : 'apply-date-help'}
                  data-testid="apply-delivery-date"
                  className={cn(fieldBase, errors.deliveryDate ? fieldErr : fieldOk)}
                />
                {errors.deliveryDate ? (
                  <FieldError id="apply-date-err">{errors.deliveryDate}</FieldError>
                ) : (
                  <p id="apply-date-help" className="mt-1.5 text-xs text-ink-mute">
                    가장 빠른 배송일은 {dateKo(new Date(minDate))}입니다.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="apply-region" className="mb-1.5 block text-[13px] font-bold">
                  배송 지역 <span className="text-rose-500">*</span>
                </label>
                <select
                  id="apply-region"
                  name="region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  data-testid="apply-region"
                  className={cn(fieldBase, fieldOk, 'appearance-none')}
                >
                  <optgroup label="수도권 (무료 배송)">
                    {METRO.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="지방 (상담 후 협의)">
                    {LOCAL.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <p className="mt-1.5 text-xs text-ink-mute">
                  {isMetro ? '수도권 — 배송비 무료' : '지방 — 상담 후 배송비 협의'}
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="apply-memo" className="mb-1.5 block text-[13px] font-bold">
                메모 <span className="font-medium text-ink-mute">(선택)</span>
              </label>
              <textarea
                id="apply-memo"
                name="memo"
                rows={3}
                placeholder="예: 오후 6시 이후 배송 희망, 주차장 높이 제한 있음"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                data-testid="apply-memo"
                className={cn(fieldBase, fieldOk, 'resize-none')}
              />
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-line bg-white p-4" data-testid="apply-consent">
            <label htmlFor="apply-agree" className="flex cursor-pointer items-start gap-2.5">
              <input
                id="apply-agree"
                name="agree"
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked)
                  if (errors.agree) setErrors((p) => ({ ...p, agree: undefined }))
                }}
                aria-invalid={!!errors.agree}
                aria-describedby={errors.agree ? 'apply-agree-err' : undefined}
                data-testid="apply-agree"
                className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded accent-[#1d4ed8]"
              />
              <span className="text-[13px] leading-relaxed text-ink-soft">
                <strong className="font-bold text-ink">[필수]</strong> 구독 신청 및 상담을 위해 이용약관 및 개인정보
                수집·이용에 동의합니다.
              </span>
            </label>
            <p className="mt-1.5 pl-[28px] text-[12px] leading-relaxed text-ink-mute">
              전문 열람:{' '}
              <a
                href="#/terms"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="apply-link-terms"
                className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                이용약관
              </a>
              {' · '}
              <a
                href="#/privacy"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="apply-link-privacy"
                className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                개인정보처리방침
              </a>
              {' · '}
              <a
                href="#/policy"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="apply-link-policy"
                className="font-semibold text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                구독 운영정책
              </a>
            </p>
            <FieldError id="apply-agree-err">{errors.agree}</FieldError>
          </div>

          <div className="mt-5 rounded-2xl border border-line bg-mist/60 p-4 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-ink-soft">월 구독료</span>
              <span className="font-bold">월 {man(car.monthly)}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="text-ink-soft">보증금 (1개월분 · 반납 후 정산)</span>
              <span className="font-bold">{man(car.monthly)}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="text-ink-soft">배송비</span>
              <span className="font-bold">{isMetro ? '무료 (수도권)' : '상담 후 협의'}</span>
            </div>
          </div>

          <button
            type="submit"
            data-testid="apply-submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand py-4 text-[16px] font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark active:scale-[0.99]"
          >
            구독 신청 접수
            <IconArrowRight className="h-5 w-5" />
          </button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-mute">
            이 페이지는 1차 프로토타입입니다. 입력하신 내용은 이 브라우저에만 저장되며 외부로 전송되지 않습니다.
          </p>
        </form>
      ) : (
        <div ref={successRef} tabIndex={-1} className="overflow-y-auto px-5 py-7 text-center outline-none sm:px-6" data-testid="apply-success">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/25 ring-4 ring-brand-soft">
            <IconCheck className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-xl font-extrabold tracking-tight">MY GARAGE 구독 신청이 접수되었습니다</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            전용 매니저가 <strong className="font-bold text-ink">영업일 1일 이내</strong>에
            <br />
            <strong className="font-bold text-ink">{created?.phone}</strong> 번호로 연락드립니다.
          </p>

          <div className="mt-5 rounded-2xl bg-mist p-4 text-left text-[13px]" data-testid="apply-success-summary">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="text-ink-soft">접수번호</span>
              <strong className="font-bold tabular" data-testid="apply-ticket">
                {created?.id}
              </strong>
            </div>
            <dl className="mt-3 grid gap-2">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">차량</dt>
                <dd className="text-right font-semibold">
                  {created?.brandKo} {created?.model}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">이용 기간</dt>
                <dd className="font-semibold">{created?.term}개월</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">희망 배송일</dt>
                <dd className="font-semibold">{dateKoFull(created?.deliveryDate)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">배송 지역</dt>
                <dd className="font-semibold">{created?.region}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">월 구독료 · 보증금</dt>
                <dd className="font-semibold">
                  {man(created?.monthly || 0)} · {man(created?.monthly || 0)}
                </dd>
              </div>
              {created?.memo ? (
                <div className="flex justify-between gap-3">
                  <dt className="shrink-0 text-ink-soft">메모</dt>
                  <dd className="text-right font-semibold">{created.memo}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-ink-mute">
            <span className="inline-flex items-center gap-1">
              <IconCalendar className="h-3.5 w-3.5" /> {dateKoFull(created?.deliveryDate)}
            </span>
            <span className="inline-flex items-center gap-1">
              <IconTruck className="h-3.5 w-3.5" /> {created?.region === '서울' || created?.region === '경기' || created?.region === '인천' ? '수도권 무료 배송' : '배송비 협의'}
            </span>
            <span className="inline-flex items-center gap-1">
              <IconWallet className="h-3.5 w-3.5" /> 보증금 1개월
            </span>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Link
              to="/applications"
              onClick={onClose}
              data-testid="apply-go-applications"
              className="inline-flex items-center justify-center rounded-2xl bg-ink py-3.5 text-sm font-bold text-white transition hover:bg-ink-2"
            >
              내 신청 확인
            </Link>
            <button
              type="button"
              onClick={onClose}
              data-testid="apply-close"
              className="inline-flex items-center justify-center rounded-2xl border border-line bg-white py-3.5 text-sm font-bold text-ink transition hover:bg-mist"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
