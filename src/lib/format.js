// 표시용 포맷 도우미

export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

/** 만원 단위 정수 → "119만 원" */
export function man(n) {
  return `${Number(n).toLocaleString('ko-KR')}만 원`
}

/** 원 단위 숫자 → "1,920,000원" */
export function won(n) {
  return `${Math.round(n).toLocaleString('ko-KR')}원`
}

/** "1,920,000" → "192만 원" (큰 금액 요약) */
export function wonShort(n) {
  if (n === 0) return '0원'
  if (n >= 10000) {
    const manValue = n / 10000
    const rounded = Number.isInteger(manValue) ? manValue : Math.round(manValue)
    return `${rounded.toLocaleString('ko-KR')}만 원`
  }
  return `${n.toLocaleString('ko-KR')}원`
}

export function km(n) {
  return `${Number(n).toLocaleString('ko-KR')}km`
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토']

/** Date → "12월 24일(목)" */
export function dateKo(d) {
  const date = d instanceof Date ? d : new Date(d)
  return `${date.getMonth() + 1}월 ${date.getDate()}일(${DAYS[date.getDay()]})`
}

/** Date → "2026-12-24" (input[type=date] value) */
export function toISODate(d) {
  const date = d instanceof Date ? d : new Date(d)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** 2026-12-24 → "2026년 12월 24일(목)" */
export function dateKoFull(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return `${y}년 ${m}월 ${d}일(${DAYS[date.getDay()]})`
}

/** 오늘 기준 영업일(월~금) n일 뒤 날짜 */
export function addBusinessDays(from, days) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  let added = 0
  while (added < days) {
    d.setDate(d.getDate() + 1)
    const w = d.getDay()
    if (w !== 0 && w !== 6) added += 1
  }
  return d
}

/** 가장 빠른 배송 시작일 (오늘 + 리드타임 영업일) */
export function earliestDelivery(leadDays, now = new Date()) {
  return addBusinessDays(now, leadDays)
}

/** 01012345678 → 010-1234-5678 */
export function formatPhone(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 11)
  if (digits.length < 4) return digits
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3, 7)}`
  if (digits.length === 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`
}

export function isValidPhone(formatted) {
  return /^01[016789]-\d{3,4}-\d{4}$/.test(formatted)
}

export function formatCreatedAt(iso) {
  const d = new Date(iso)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
