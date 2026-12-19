import { Link } from 'react-router-dom'
import { IconArrowRight } from '../components/Icons.jsx'

export default function NotFoundPage() {
  return (
    <div
      className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col items-center justify-center px-4 py-20 text-center"
      data-testid="not-found"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">404</p>
      <h1 className="mt-2 text-[28px] font-extrabold tracking-tight sm:text-4xl">페이지를 찾을 수 없어요</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        주소가 바뀌었거나 존재하지 않는 차량입니다. 라인업으로 돌아가 원하는 차량을 다시 골라보세요.
      </p>
      <Link
        to="/#catalog"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-ink-2"
      >
        차량 라인업 보기
        <IconArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}
