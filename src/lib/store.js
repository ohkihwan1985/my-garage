import { useSyncExternalStore } from 'react'

export const KEYS = {
  wishlist: 'mygarage.wishlist.v1',
  applications: 'mygarage.applications.v1',
  inquiries: 'mygarage.inquiries.v1',
}

const listeners = new Set()

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(cb) {
  listeners.add(cb)
  const onStorage = (e) => {
    if (!e.key || Object.values(KEYS).includes(e.key)) cb()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

function readRaw(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : raw
  } catch {
    return fallback
  }
}

function writeRaw(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 저장 공간이 막힌 환경(시크릿 모드 등)에서는 조용히 무시
  }
  emit()
}

function parseList(raw) {
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/* ---------------------------------------------------------------- 찜 목록 */

export function useWishlist() {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(KEYS.wishlist, '[]'),
    () => '[]',
  )
  return parseList(raw)
}

export function useIsWished(id) {
  const list = useWishlist()
  return list.includes(id)
}

export function toggleWishlist(id) {
  const list = parseList(readRaw(KEYS.wishlist, '[]'))
  const next = list.includes(id) ? list.filter((x) => x !== id) : [id, ...list]
  writeRaw(KEYS.wishlist, next)
  return next.includes(id)
}

export function clearWishlist() {
  writeRaw(KEYS.wishlist, [])
}

/* ----------------------------------------------------------- 구독 신청 내역 */

export function useApplications() {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(KEYS.applications, '[]'),
    () => '[]',
  )
  return parseList(raw)
}

function makeApplicationId() {
  const d = new Date()
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
    d.getDate(),
  ).padStart(2, '0')}`
  const rand = String(Math.floor(1000 + Math.random() * 9000))
  return `MG-${ymd}-${rand}`
}

export function addApplication(input) {
  const list = parseList(readRaw(KEYS.applications, '[]'))
  const application = {
    ...input,
    id: makeApplicationId(),
    status: '접수 완료',
    createdAt: new Date().toISOString(),
  }
  writeRaw(KEYS.applications, [application, ...list])
  return application
}

export function cancelApplication(id) {
  const list = parseList(readRaw(KEYS.applications, '[]'))
  writeRaw(
    KEYS.applications,
    list.map((a) => (a.id === id ? { ...a, status: '취소됨', canceledAt: new Date().toISOString() } : a)),
  )
}

export function removeApplication(id) {
  const list = parseList(readRaw(KEYS.applications, '[]'))
  writeRaw(
    KEYS.applications,
    list.filter((a) => a.id !== id),
  )
}

/* --------------------------------------------------------------- 문의 내역 */

export function useInquiries() {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(KEYS.inquiries, '[]'),
    () => '[]',
  )
  return parseList(raw)
}

export function addInquiry(input) {
  const list = parseList(readRaw(KEYS.inquiries, '[]'))
  const inquiry = {
    ...input,
    id: `Q-${Date.now().toString().slice(-8)}`,
    createdAt: new Date().toISOString(),
  }
  writeRaw(KEYS.inquiries, [inquiry, ...list])
  return inquiry
}
