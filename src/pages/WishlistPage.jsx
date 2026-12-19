import { Link } from 'react-router-dom'
import { CARS } from '../data/cars.js'
import { useWishlist } from '../lib/store.js'
import CarCard from '../components/CarCard.jsx'
import { IconHeart, IconArrowRight } from '../components/Icons.jsx'

export default function WishlistPage() {
  const ids = useWishlist()
  const cars = ids.map((id) => CARS.find((c) => c.id === id)).filter(Boolean)

  return (
    <div className="mx-auto min-h-[60vh] max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14" data-testid="wishlist-page">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">MY GARAGE · My wishlist</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
          찜한 차량{' '}
          <span className="text-brand" data-testid="wishlist-total">
            {cars.length}
          </span>
          대
        </h1>
        {cars.length > 0 ? (
          <Link
            to="/#catalog"
            className="inline-flex items-center gap-1 text-sm font-semibold text-ink-soft transition hover:text-brand"
          >
            차량 더 둘러보기
            <IconArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
      <p className="mt-2 text-sm text-ink-soft">마음에 드는 차량의 하트를 눌러 저장해 두면 여기에 모아서 볼 수 있습니다.</p>

      {cars.length === 0 ? (
        <div
          data-testid="wishlist-empty"
          className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-mist/50 px-6 py-20 text-center"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink-mute shadow-sm ring-1 ring-line">
            <IconHeart className="h-8 w-8" />
          </span>
          <p className="mt-4 text-lg font-bold">아직 찜한 차량이 없어요</p>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-mute">
            라인업에서 마음에 드는 차량 카드의 하트(♡)를 누르면 이곳에 저장됩니다.
          </p>
          <Link
            to="/#catalog"
            data-testid="wishlist-empty-cta"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-ink-2"
          >
            차량 둘러보기
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3" data-testid="wishlist-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  )
}
