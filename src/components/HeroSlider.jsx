import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CARS, HERO_COPY, HERO_IDS, HERO_VIDEOS } from '../data/cars.js'
import { man, cn } from '../lib/format.js'
import {
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
  IconGauge,
  IconRefresh,
  IconWallet,
  IconTruck,
  IconSpark,
} from './Icons.jsx'

const SLIDES = HERO_IDS.map((id) => ({
  car: CARS.find((c) => c.id === id),
  copy: HERO_COPY[id],
  video: HERO_VIDEOS[id] || null,
})).filter((s) => s.car)

const PERKS = [
  { icon: IconGauge, label: '주행거리 무제한' },
  { icon: IconRefresh, label: '3개월 후 자유 반납' },
  { icon: IconWallet, label: '보증금 1개월' },
  { icon: IconTruck, label: '수도권 무료 탁송' },
]

const SLIDE_MS = 6500

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [useVideo, setUseVideo] = useState(false)
  const timer = useRef(null)
  const videoRefs = useRef([])

  useEffect(() => {
    const firstVideo = SLIDES[0]?.video
    if (!firstVideo) return undefined
    let cancelled = false
    fetch(firstVideo, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled && res.ok) setUseVideo(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const go = useCallback((next) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length)
  }, [])

  // 모션 최소화 설정(OS) 존중 — 영상 자동재생·돌리 효과를 끄고 포스터 이미지만 보여줍니다.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(mq.matches)
    update()
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update)
      return () => mq.removeEventListener('change', update)
    }
    mq.addListener?.(update)
    return () => mq.removeListener?.(update)
  }, [])

  // 활성 슬라이드 영상만 재생, 나머지는 일시정지 (모바일 데이터·배터리 절약)
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return
      video.muted = true
      if (i === index && !reduceMotion) {
        try {
          video.currentTime = 0
        } catch {
          /* metadata not ready yet */
        }
        const played = video.play()
        if (played && typeof played.catch === 'function') played.catch(() => {})
      } else {
        video.pause()
      }
    })
  }, [index, reduceMotion])

  useEffect(() => {
    if (paused || reduceMotion) return undefined
    timer.current = window.setTimeout(() => go(index + 1), SLIDE_MS)
    return () => window.clearTimeout(timer.current)
  }, [index, paused, go, reduceMotion])

  return (
    <section
      className="relative overflow-hidden bg-obsidian text-white"
      aria-roledescription="carousel"
      aria-label="대표 차량"
      data-testid="hero-slider"
      data-layout="editorial-split"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* 에디토리얼 배경 — 옅은 블루프린트 그리드 + 코발트 글로우 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(70%_65%_at_82%_20%,rgba(37,99,235,0.28)_0%,rgba(11,15,23,0)_70%)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-titanium/60" />
      </div>

      <div className="relative mx-auto h-[760px] max-w-[1200px] px-4 sm:h-[780px] sm:px-6 md:h-[620px] lg:h-[620px]">
        {SLIDES.map(({ car, copy, video }, i) => {
          const active = i === index
          return (
            <div
              key={car.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${SLIDES.length}`}
              aria-hidden={!active}
              data-testid={`hero-slide-${car.id}`}
              className={cn(
                'absolute inset-0 transition-opacity duration-[1200ms] ease-out will-change-[opacity]',
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0',
              )}
            >
              <div className="grid h-full grid-cols-1 items-center gap-5 px-4 pb-14 pt-6 sm:px-6 md:grid-cols-12 md:gap-8 md:pb-16 md:pt-8 lg:gap-12">
                {/* 왼쪽: 에디토리얼 카피 */}
                <div
                  className={cn(
                    'flex flex-col justify-center transition-transform duration-[900ms] ease-out md:col-span-6',
                    active ? 'translate-y-0' : 'translate-y-2',
                  )}
                >
                  <p
                    className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85"
                    data-testid="hero-brand-line"
                  >
                    <span className="h-1.5 w-6 rounded-full bg-brand-bright" aria-hidden="true" />
                    MY GARAGE
                    <span className="hidden font-medium normal-case tracking-normal text-white/50 sm:inline">
                      · 100% 전기차 모빌리티 플릿
                    </span>
                  </p>

                  <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-brand-bright ring-1 ring-brand-bright/30 backdrop-blur sm:text-xs">
                    <IconSpark className="h-3.5 w-3.5" />
                    {copy.kicker}
                  </span>

                  <h1 className="mt-3 text-[30px] font-extrabold leading-[1.12] tracking-tight sm:text-[38px] md:text-[32px] lg:text-[50px]">
                    <span className="block">{copy.headline[0]}</span>
                    <span className="mt-0.5 block text-brand-bright">{copy.headline[1]}</span>
                  </h1>
                  <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/70 sm:text-[15px] lg:text-[16px]">
                    {copy.sub}
                  </p>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-sm font-medium text-white/65">월</span>
                    <span className="text-[28px] font-extrabold tracking-tight sm:text-[32px]">{man(car.monthly)}</span>
                    <span className="text-xs text-white/55 sm:text-sm">보증금 {man(car.monthly)} (1개월분)</span>
                  </div>

                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12px] text-white/70 sm:text-[13px]">
                    {PERKS.map(({ icon: Icon, label }) => (
                      <li key={label} className="inline-flex items-center gap-1.5">
                        <Icon className="h-4 w-4 shrink-0 text-brand-bright" />
                        {label}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/cars/${car.id}`}
                      data-testid={`hero-detail-${car.id}`}
                      tabIndex={active ? 0 : -1}
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-[14px] font-bold text-white shadow-lg shadow-brand/30 ring-1 ring-brand-bright/40 transition hover:bg-brand-dark sm:px-6 sm:py-3.5 sm:text-[15px]"
                    >
                      자세히 보기
                      <IconArrowRight className="h-5 w-5" />
                    </Link>
                    <span className="hidden items-center gap-1.5 text-[11px] font-medium text-white/45 lg:inline-flex">
                      <span className="h-1 w-1 rounded-full bg-brand-bright" aria-hidden="true" />
                      법인·개인사업자 세금계산서 100% 발행
                    </span>
                  </div>
                </div>

                {/* 오른쪽: 미디어 쇼케이스 프레임 */}
                <div className="relative md:col-span-6">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-titanium/70 shadow-float sm:aspect-[2/1] md:aspect-[4/3] lg:aspect-[5/4]">
                    <div
                      className={cn(
                        'hero-media absolute inset-0',
                        active && !reduceMotion ? 'hero-dolly' : 'hero-media-idle',
                      )}
                    >
                      {video && !reduceMotion && useVideo ? (
                        <video
                          ref={(el) => {
                            videoRefs.current[i] = el
                          }}
                          src={video}
                          poster={car.images[0]}
                          autoPlay={active}
                          muted
                          loop
                          playsInline
                          preload={i === 0 ? 'auto' : 'metadata'}
                          onError={() => setUseVideo(false)}
                          aria-hidden="true"
                          tabIndex={-1}
                          data-testid={`hero-video-${car.id}`}
                          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
                        />
                      ) : (
                        <img
                          src={video && !reduceMotion ? video.replace(/\.mp4$/, '.gif') : car.images[0]}
                          alt=""
                          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
                          loading={i === 0 ? 'eager' : 'lazy'}
                        />
                      )}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/5 to-transparent" />

                    <span className="absolute left-3 top-3 rounded-full bg-obsidian/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/85 ring-1 ring-white/15 backdrop-blur sm:left-4 sm:top-4">
                      Fleet showcase · {String(i + 1).padStart(2, '0')}
                    </span>

                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-extrabold tracking-tight sm:text-lg">
                          {car.brandKo} {car.model}
                        </p>
                        <p className="mt-0.5 text-[11px] text-white/65">
                          {car.year}년형 · {car.category} · {car.fuel === 'EV' ? '전기차 (EV)' : car.fuel}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold text-white shadow-sm shadow-brand/30 ring-1 ring-brand-bright/40 sm:text-[11px]">
                        {car.deliveryLeadDays}영업일 내 탁송
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {/* 컨트롤 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div className="pointer-events-auto flex items-center justify-between px-4 pb-4 sm:px-6 sm:pb-5">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="슬라이드 선택">
              {SLIDES.map((s, i) => (
                <button
                  key={s.car.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${i + 1}번째 슬라이드: ${s.car.shortName}`}
                  data-testid={`hero-dot-${i}`}
                  onClick={() => go(i)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    i === index ? 'w-8 bg-brand-bright' : 'w-4 bg-white/25 hover:bg-white/50',
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-1 text-xs font-semibold tabular text-white/60" data-testid="hero-counter">
                {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="이전 슬라이드"
                data-testid="hero-prev"
                onClick={() => go(index - 1)}
                className="rounded-full bg-white/[0.06] p-2.5 text-white ring-1 ring-titanium/70 transition hover:bg-white/15"
              >
                <IconChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="다음 슬라이드"
                data-testid="hero-next"
                onClick={() => go(index + 1)}
                className="rounded-full bg-white/[0.06] p-2.5 text-white ring-1 ring-titanium/70 transition hover:bg-white/15"
              >
                <IconChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
