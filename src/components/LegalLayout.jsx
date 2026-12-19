import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { COMPANY } from '../data/cars.js'
import { LEGAL_DOCS, LEGAL_ORDER, LEGAL_META } from '../data/legal.js'
import { cn } from '../lib/format.js'
import {
  IconChevronLeft,
  IconChevronDown,
  IconArrowRight,
  IconPhone,
  IconChat,
  IconInfo,
} from './Icons.jsx'

const DEFAULT_TITLE = 'MY GARAGE 마이개러지 | 개인·사업자·법인 프리미엄 전기차 구독'

/** **굵게** 표시를 지원하는 인라인 텍스트 */
function Inline({ text }) {
  const parts = String(text).split('**')
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

function Item({ item }) {
  if (typeof item === 'string') return <Inline text={item} />
  return (
    <>
      {item.label ? <strong className="font-semibold text-ink">{item.label}</strong> : null}
      {item.label && item.text ? ' — ' : null}
      <Inline text={item.text || ''} />
    </>
  )
}

function Block({ block }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="mt-3 text-[15px] leading-[1.85] text-ink-soft first:mt-0">
          <Inline text={block.text} />
        </p>
      )
    case 'ul':
      return (
        <ul className="mt-3 space-y-2 text-[15px] leading-[1.8] text-ink-soft">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70" />
              <span className="min-w-0">
                <Item item={it} />
              </span>
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className="mt-3 space-y-2.5 text-[15px] leading-[1.8] text-ink-soft">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-[12px] font-bold text-brand tabular">
                {i + 1}
              </span>
              <span className="min-w-0 pt-0.5">
                <Item item={it} />
              </span>
            </li>
          ))}
        </ol>
      )
    case 'dl':
      return (
        <dl className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-mist/40">
          {block.items.map((it, i) => (
            <div key={i} className="px-4 py-3 sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-4">
              <dt className="text-[13px] font-bold text-ink sm:text-sm">{it.term}</dt>
              <dd className="mt-1 text-[14px] leading-relaxed text-ink-soft sm:mt-0">
                <Inline text={it.desc} />
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'table':
      return (
        <div className="mt-3 max-w-full overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px] leading-relaxed">
            <thead className="bg-mist">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 text-xs font-bold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row, ri) => (
                <tr key={ri} className="align-top">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={cn(
                        'whitespace-pre-line px-4 py-3 text-ink-soft',
                        ci === 0 && 'font-semibold text-ink',
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'note':
      return (
        <div className="mt-4 rounded-2xl border border-brand/15 bg-brand-soft/60 p-4 text-[13.5px] leading-relaxed text-ink-soft">
          {block.title ? (
            <p className="mb-1 flex items-center gap-1.5 text-[13px] font-bold text-ink">
              <IconInfo className="h-4 w-4 shrink-0 text-brand" />
              {block.title}
            </p>
          ) : null}
          <p>
            <Inline text={block.text} />
          </p>
        </div>
      )
    default:
      return null
  }
}

function TocList({ doc, active, prefix, onNavigate }) {
  return (
    <ol className="space-y-0.5">
      {doc.sections.map((sec) => {
        const isActive = active === sec.id
        return (
          <li key={sec.id}>
            <Link
              to={`${doc.path}#${sec.id}`}
              replace
              onClick={onNavigate}
              aria-current={isActive ? 'location' : undefined}
              data-testid={`${prefix}-${sec.id}`}
              className={cn(
                'flex items-baseline gap-2 rounded-xl px-3 py-2 text-[13px] leading-snug transition',
                isActive ? 'bg-brand-soft font-bold text-brand' : 'text-ink-soft hover:bg-mist hover:text-ink',
              )}
            >
              <span
                className={cn(
                  'w-11 shrink-0 text-[11px] font-bold tabular',
                  isActive ? 'text-brand' : 'text-ink-mute',
                )}
              >
                {sec.no || ''}
              </span>
              <span className="min-w-0">{sec.title}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

export default function LegalLayout({ doc }) {
  const navigate = useNavigate()
  const location = useLocation()
  const detailsRef = useRef(null)
  const [active, setActive] = useState(doc.sections[0]?.id || '')

  // 페이지 타이틀 설정
  useEffect(() => {
    document.title = `${doc.title} | MY GARAGE 마이개러지`
    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [doc])

  // 스크롤 위치에 따른 목차 하이라이트
  useEffect(() => {
    const ids = doc.sections.map((s) => s.id)
    const onScroll = () => {
      const offset = 120
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id
      }
      const docEl = document.documentElement
      if (window.innerHeight + window.scrollY >= docEl.scrollHeight - 4) current = ids[ids.length - 1]
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [doc])

  // URL에 해시가 있으면 해당 조항을 활성으로 표시
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      if (doc.sections.some((s) => s.id === id)) setActive(id)
    }
  }, [location.hash, location.key, doc])

  const goBack = () => {
    // react-router 해시 히스토리의 직전 항목이 있으면 뒤로, 직접 진입한 경우에는 홈으로
    const idx = window.history.state?.idx ?? 0
    if (idx > 0) navigate(-1)
    else navigate('/')
  }

  const closeMobileToc = () => {
    if (detailsRef.current) detailsRef.current.removeAttribute('open')
  }

  const otherDocs = LEGAL_ORDER.filter((k) => k !== doc.key).map((k) => LEGAL_DOCS[k])

  return (
    <div data-testid="legal-page" data-doc={doc.key}>
      {/* 상단 헤더 */}
      <div className="border-b border-line bg-gradient-to-b from-brand-soft/70 via-mist to-white">
        <div className="mx-auto max-w-[1200px] px-4 pb-8 pt-5 sm:px-6 sm:pb-10 sm:pt-7">
          <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-mute">
            <Link to="/" className="hover:text-brand">
              홈
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink-soft">약관 · 정책</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-ink">{doc.title}</span>
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goBack}
              data-testid="legal-back-top"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-soft shadow-sm transition hover:border-ink/20 hover:text-ink"
            >
              <IconChevronLeft className="h-4 w-4" />
              뒤로 가기
            </button>
            <Link
              to="/"
              data-testid="legal-home-top"
              className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-soft shadow-sm transition hover:border-ink/20 hover:text-ink"
            >
              홈으로
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">{doc.kicker}</p>
          <h1
            className="mt-1.5 text-[30px] font-extrabold leading-tight tracking-tight sm:text-[40px]"
            data-testid="legal-title"
          >
            {doc.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">{doc.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-ink-soft ring-1 ring-line">
              시행일
              <span className="text-ink" data-testid="legal-effective-date">
                {doc.effectiveDate}
              </span>
            </span>
            <span className="rounded-full bg-white px-3 py-1.5 font-semibold text-ink-soft ring-1 ring-line">
              버전 {doc.version}
            </span>
            <span
              className="rounded-full bg-white px-3 py-1.5 font-semibold text-ink-soft ring-1 ring-line"
              data-testid="legal-operator"
            >
              운영 주체 {LEGAL_META.operator} · {LEGAL_META.operatorNote}
            </span>
          </div>

          <div
            className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber/40 bg-amber/10 p-4 text-[13px] leading-relaxed text-ink-soft"
            data-testid="legal-prototype-notice"
          >
            <IconInfo className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" />
            <p>
              <strong className="font-bold text-ink">프로토타입 안내</strong> — {doc.notice}
            </p>
          </div>

          <nav aria-label="약관 및 정책 문서" className="no-scrollbar mt-5 flex gap-2 overflow-x-auto">
            {LEGAL_ORDER.map((key) => {
              const d = LEGAL_DOCS[key]
              const isCurrent = key === doc.key
              return (
                <Link
                  key={key}
                  to={d.path}
                  data-testid={`legal-tab-${key}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition',
                    isCurrent
                      ? 'bg-ink text-white shadow-sm'
                      : 'bg-white text-ink-soft ring-1 ring-line hover:text-ink hover:ring-ink/20',
                  )}
                >
                  {d.navLabel}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* 본문 */}
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid items-start gap-6 lg:grid-cols-[252px_minmax(0,1fr)] lg:gap-10">
          <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
            {/* 모바일 목차 */}
            <details
              ref={detailsRef}
              data-testid="toc-mobile-details"
              className="group rounded-2xl border border-line bg-white shadow-card lg:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
                <span className="inline-flex items-center gap-2">
                  <span className="text-brand">목차</span>
                  <span className="text-xs font-medium text-ink-mute">{doc.sections.length}개 항목</span>
                </span>
                <IconChevronDown className="h-4 w-4 text-ink-mute transition group-open:rotate-180" />
              </summary>
              <div className="border-t border-line px-2 py-2">
                <TocList doc={doc} active={active} prefix="toc-mobile" onNavigate={closeMobileToc} />
              </div>
            </details>

            {/* 데스크톱 목차 */}
            <nav aria-label="문서 목차" className="hidden rounded-2xl border border-line bg-white p-3 shadow-card lg:block">
              <p className="px-3 pb-2 pt-1.5 text-xs font-bold text-ink-mute">
                목차 <span className="font-medium">· {doc.sections.length}개 항목</span>
              </p>
              <TocList doc={doc} active={active} prefix="toc-desktop" />
            </nav>
          </aside>

          <div className="min-w-0">
            <article className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8 lg:p-10" data-testid="legal-article">
              {doc.intro?.length ? (
                <div className="space-y-3">
                  {doc.intro.map((p, i) => (
                    <p key={i} className="text-[15px] leading-[1.85] text-ink-soft">
                      <Inline text={p} />
                    </p>
                  ))}
                </div>
              ) : null}

              {doc.sections.map((sec, idx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  data-testid={`legal-section-${sec.id}`}
                  className={cn(
                    idx === 0 && !doc.intro?.length ? '' : 'mt-8 border-t border-line/80 pt-8',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      {sec.no ? (
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand tabular">{sec.no}</p>
                      ) : null}
                      <h2 className="mt-1 text-[19px] font-extrabold leading-snug tracking-tight sm:text-[21px]">
                        {sec.title}
                      </h2>
                    </div>
                    <Link
                      to={`${doc.path}#${sec.id}`}
                      replace
                      aria-label={`${sec.title} 위치 링크`}
                      className="mt-0.5 rounded-lg px-2 py-1 text-sm font-bold text-ink-mute/60 transition hover:bg-mist hover:text-brand"
                    >
                      #
                    </Link>
                  </div>
                  <div className="mt-2">
                    {sec.blocks.map((b, i) => (
                      <Block key={i} block={b} />
                    ))}
                  </div>
                </section>
              ))}
            </article>

            {/* 다른 문서 */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {otherDocs.map((d) => (
                <Link
                  key={d.key}
                  to={d.path}
                  data-testid={`legal-other-${d.key}`}
                  className="group rounded-2xl border border-line bg-white p-4 shadow-card transition hover:border-brand/30 hover:shadow-float"
                >
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand">{d.kicker}</p>
                  <p className="mt-1 flex items-center justify-between gap-2 text-[15px] font-extrabold">
                    {d.title}
                    <IconArrowRight className="h-4 w-4 shrink-0 text-ink-mute transition group-hover:translate-x-0.5 group-hover:text-brand" />
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-mute">{d.short}</p>
                </Link>
              ))}
            </div>

            {/* 고객센터 · 홈 이동 */}
            <div className="mt-6 rounded-3xl bg-obsidian p-6 text-white ring-1 ring-titanium/50 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-bright">MY GARAGE 고객센터</p>
              <h2 className="mt-1.5 text-lg font-extrabold tracking-tight">문서 내용이 궁금하신가요?</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                전화 또는 이메일로 문의해 주시면 전용 매니저가 안내해 드립니다. {doc.title}에 관한 문의도 환영합니다.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a href={`tel:${COMPANY.phone}`} className="inline-flex items-center gap-2 font-bold text-white hover:text-brand-bright">
                  <IconPhone className="h-4 w-4 text-brand-bright" />
                  {COMPANY.phone}
                </a>
                <span className="inline-flex items-center gap-2 text-white/65">
                  <IconChat className="h-4 w-4 text-brand-bright" />
                  {COMPANY.hours}
                </span>
                <span className="text-white/65">{COMPANY.email}</span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-white/40">
                운영 주체: {LEGAL_META.operator} · {LEGAL_META.operatorNote} · 사업자등록번호: {LEGAL_META.bizNumber}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  to="/"
                  data-testid="legal-home-bottom"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white ring-1 ring-brand-bright/40 transition hover:bg-brand-dark"
                >
                  홈으로 돌아가기
                  <IconArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={goBack}
                  data-testid="legal-back-bottom"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                >
                  <IconChevronLeft className="h-4 w-4" />
                  뒤로 가기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
