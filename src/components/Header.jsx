import { Link, NavLink } from 'react-router-dom'
import { LogoMark, IconHeart, IconDoc, IconChat } from './Icons.jsx'
import { useApplications, useWishlist } from '../lib/store.js'
import { cn } from '../lib/format.js'

function CountBadge({ n, testId }) {
  if (!n) return null
  return (
    <span
      data-testid={testId}
      className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-white tabular"
    >
      {n > 99 ? '99+' : n}
    </span>
  )
}

export default function Header({ onContact }) {
  const wishlist = useWishlist()
  const applications = useApplications()
  const activeApplications = applications.filter((a) => a.status === '접수 완료').length

  const navLinkClass = 'rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-mist hover:text-ink'
  const iconLinkClass = ({ isActive }) =>
    cn(
      'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold transition sm:gap-1.5 sm:px-3',
      isActive ? 'bg-brand-soft text-brand' : 'text-ink hover:bg-mist',
    )

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label="MY GARAGE 홈으로">
          <LogoMark className="h-8 w-8" />
          <span className="flex flex-col leading-none">
            <span className="text-[16px] font-extrabold tracking-tight sm:text-[19px]">MY GARAGE</span>
            <span className="mt-0.5 hidden text-[10px] font-medium tracking-wide text-ink-mute sm:block">
              내 차고의 프리미엄 차량 구독
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="주요 메뉴">
          <Link to="/#catalog" className={navLinkClass}>
            차량 라인업
          </Link>
          <Link to="/#process" className={navLinkClass}>
            이용 안내
          </Link>
          <Link to="/#reviews" className={navLinkClass}>
            고객 후기
          </Link>
          <Link to="/#faq" className={navLinkClass}>
            자주 묻는 질문
          </Link>
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <NavLink to="/wishlist" className={iconLinkClass} data-testid="nav-wishlist" aria-label="찜한 차량">
            <IconHeart className="h-[18px] w-[18px]" />
            <span>찜</span>
            <CountBadge n={wishlist.length} testId="wishlist-count" />
          </NavLink>
          <NavLink to="/applications" className={iconLinkClass} data-testid="nav-applications" aria-label="내 신청">
            <IconDoc className="h-[18px] w-[18px]" />
            <span>내 신청</span>
            <CountBadge n={activeApplications} testId="applications-count" />
          </NavLink>
          <button
            type="button"
            onClick={onContact}
            data-testid="nav-contact"
            className="ml-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-ink px-3 py-2 text-sm font-semibold text-white transition hover:bg-ink-2 sm:ml-1 sm:gap-1.5 sm:px-3.5"
          >
            <IconChat className="h-[18px] w-[18px]" />
            <span>문의</span>
          </button>
        </div>
      </div>
    </header>
  )
}
