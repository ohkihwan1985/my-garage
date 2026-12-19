import { man, dateKo, cn } from '../lib/format.js'
import { IconHeart, IconArrowRight } from './Icons.jsx'

export default function BottomBar({ car, earliest, wished, onApply, onWish }) {
  return (
    <div
      data-testid="bottom-bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(10,14,23,0.12)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3 sm:gap-5 sm:px-6">
        <div className="min-w-0">
          <p className="hidden text-[11px] text-ink-mute sm:block">월 구독료</p>
          <p className="text-[17px] font-extrabold leading-tight tracking-tight sm:text-xl" data-testid="bottom-bar-price">
            월 {man(car.monthly)}
          </p>
          <p className="text-[11px] text-ink-mute sm:hidden" data-testid="bottom-bar-delivery-mobile">
            {dateKo(earliest)}부터 배송
          </p>
          <p className="hidden text-[11px] text-ink-mute sm:block">보증금 {man(car.monthly)} (1개월분)</p>
        </div>

        <div className="hidden h-10 w-px bg-line md:block" />

        <div className="hidden md:block">
          <p className="text-[11px] text-ink-mute">배송 시작일</p>
          <p className="text-[15px] font-bold" data-testid="bottom-bar-delivery">
            {dateKo(earliest)}부터
          </p>
          <p className="text-[11px] text-ink-mute">수도권 무료 배송</p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onWish}
            aria-pressed={wished}
            aria-label={wished ? '찜 해제' : '찜하기'}
            data-testid="bottom-wish"
            className={cn(
              'grid h-12 w-12 place-items-center rounded-2xl border transition',
              wished ? 'border-rose-200 bg-rose-50 text-rose-500' : 'border-line text-ink-soft hover:border-ink/30 hover:text-ink',
            )}
          >
            <IconHeart filled={wished} className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onApply}
            data-testid="apply-cta-bottom"
            className="inline-flex items-center gap-1.5 rounded-2xl bg-brand px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark active:scale-[0.99] sm:px-6 sm:text-[15px]"
          >
            이 차로 신청하기
            <IconArrowRight className="hidden h-5 w-5 sm:block" />
          </button>
        </div>
      </div>
    </div>
  )
}
