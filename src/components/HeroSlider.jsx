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
  { icon: IconTruck, label: '수도권 무료 배송' },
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
      className="relative overflow-hidden bg-ink text-white"
      aria-roledescription="carousel"
      aria-label="대표 차량"
      data-testid="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative h-[560px] sm:h-[580px] lg:h-[620px]">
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
                'absolute inset-0 transition-opacity duration-[1400ms] ease-out will-change-[opacity]',
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0',
              )}
            >
              {/* 배경 미디어 — 주행 영상(없으면 포스터 이미지). 활성 슬라이드에 느린 돌리(스케일) 효과 */}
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

              {/* 가독성 오버레이 — 데스크톱은 좌→우, 모바일은 아래→위 어두운 그라데이션 */}
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent sm:via-ink/10" />
              <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_10%_50%,rgba(10,14,23,0.72)_0%,rgba(10,14,23,0.18)_55%,rgba(10,14,23,0)_100%)]" />

              <div
                className={cn(
                  'relative z-20 mx-auto flex h-full max-w-[1200px] items-center px-4 pb-20 transition-all duration-[900ms] ease-out sm:px-6 sm:pb-16',
                  active ? 'translate-y-0 opacity-100 delay-150' : 'translate-y-3 opacity-0',
                )}
              >
                <div className="max-w-xl">
                  <p
                    className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80"
                    data-testid="hero-brand-line"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                    MY GARAGE
                    <span className="font-medium normal-case tracking-normal text-white/55 sm:hidden">
                      · 내 차고의 프리미엄 차량 구독
                    </span>
                    <span className="hidden font-medium normal-case tracking-normal text-white/55 sm:inline">
                      · 내 차고에서 원하는 차를 바꿔 꺼내 타는 프리미엄 구독
                    </span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-mint ring-1 ring-white/15 backdrop-blur">
                    <IconSpark className="h-3.5 w-3.5" />
                    {copy.kicker}
                  </span>
                  <h1 className="mt-4 text-[34px] font-extrabold leading-[1.14] tracking-tight drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[54px]">
                    <span className="block">{copy.headline[0]}</span>
                    <span className="block text-mint">{copy.headline[1]}</span>
                  </h1>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80 sm:text-lg">{copy.sub}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-sm font-medium text-white/70">월</span>
                    <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">{man(car.monthly)}</span>
                    <span className="ml-1 text-xs text-white/60 sm:text-sm">보증금 {man(car.monthly)} (1개월분)</span>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-white/75">
                    {PERKS.map(({ icon: Icon, label }) => (
                      <li key={label} className="inline-flex items-center gap-1.5">
                        <Icon className="h-4 w-4 text-mint" />
                        {label}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Link
                      to={`/cars/${car.id}`}
                      data-testid={`hero-detail-${car.id}`}
                      tabIndex={active ? 0 : -1}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-bold text-ink shadow-lg transition hover:bg-mint"
                    >
                      자세히 보기
                      <IconArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {/* 컨트롤 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div className="pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between px-4 pb-5 sm:px-6 sm:pb-6">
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
                    i === index ? 'w-8 bg-mint' : 'w-4 bg-white/35 hover:bg-white/60',
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-1 text-xs font-semibold tabular text-white/70" data-testid="hero-counter">
                {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="이전 슬라이드"
                data-testid="hero-prev"
                onClick={() => go(index - 1)}
                className="rounded-full bg-white/10 p-2.5 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/25"
              >
                <IconChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="다음 슬라이드"
                data-testid="hero-next"
                onClick={() => go(index + 1)}
                className="rounded-full bg-white/10 p-2.5 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/25"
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
