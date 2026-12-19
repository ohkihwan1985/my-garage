import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { man, km, cn } from '../lib/format.js'
import { toggleWishlist, useIsWished } from '../lib/store.js'
import { IconHeart, IconArrowRight } from './Icons.jsx'
import { BRAND_KO, CAR_VIDEOS } from '../data/cars.js'

export default function CarCard({ car }) {
  const wished = useIsWished(car.id)
  const clip = CAR_VIDEOS[car.id] || null
  const gifClip = clip ? clip.replace(/\.mp4$/, '.gif') : null
  const [useVideo, setUseVideo] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  // 미니앱은 .mp4를 올릴 수 없어 HEAD 요청이 실패 → 경량 .gif로 즉시 움직임 표시.
  // 일반 웹(dist에 .mp4가 서빙되는 환경)에서는 HEAD가 200이면 고화질 .mp4 <video>로 재생.
  useEffect(() => {
    if (!clip) return undefined
    let cancelled = false
    fetch(clip, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled && res.ok) setUseVideo(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [clip])

  const showVideo = !!clip && useVideo && !videoFailed

  return (
    <article
      data-testid={`car-card-${car.id}`}
      data-car-id={car.id}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-float"
    >
      <Link
        to={`/cars/${car.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden bg-mist"
      >
        {clip ? (
          showVideo ? (
            <video
              src={clip}
              poster={car.images[0]}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              aria-hidden="true"
              tabIndex={-1}
              data-testid={`car-video-${car.id}`}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <img
              src={gifClip}
              alt=""
              loading="lazy"
              data-testid={`car-gif-${car.id}`}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
            />
          )
        ) : (
          <img
            src={car.images[0]}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
        {car.isNew ? (
          <span className="absolute left-3 top-3 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-ink shadow-sm">
            새로 입고
          </span>
        ) : null}
        <span className="absolute bottom-3 left-3 rounded-full bg-ink/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {car.fuel === 'EV' ? '전기차 (EV)' : car.fuel} · {car.category}
        </span>
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(car.id)}
        aria-pressed={wished}
        aria-label={wished ? `${car.shortName} 찜 해제` : `${car.shortName} 찜하기`}
        data-testid={`wish-${car.id}`}
        data-wished={wished ? 'true' : 'false'}
        className={cn(
          'absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full shadow-md ring-1 backdrop-blur transition active:scale-90',
          wished
            ? 'bg-white text-rose-500 ring-rose-200'
            : 'bg-white/90 text-ink-soft ring-white/60 hover:text-rose-500',
        )}
      >
        <IconHeart filled={wished} className="h-5 w-5" />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand">
          {car.brand}
          <span className="font-medium normal-case tracking-normal text-ink-mute">· {BRAND_KO[car.brand]}</span>
        </div>
        <h3 className="mt-1 text-[17px] font-bold leading-snug tracking-tight">
          <Link
            to={`/cars/${car.id}`}
            data-testid={`car-link-${car.id}`}
            className="outline-none after:absolute after:inset-0 after:z-0 hover:text-brand"
          >
            {car.brandKo} {car.model}
          </Link>
        </h3>
        <p className="mt-1.5 text-[13px] text-ink-mute">
          {car.year}년형 · {km(car.km)} · {car.seats}인승
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-5">
          <div>
            <p className="text-[11px] font-medium text-ink-mute">월 구독료</p>
            <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-tight">
              월 {man(car.monthly)}
          </p>
          </div>
          <span className="pointer-events-none inline-flex items-center gap-1 pb-0.5 text-[13px] font-semibold text-brand">
            자세히 보기
            <IconArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  )
}
