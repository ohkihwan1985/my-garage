import { Link } from 'react-router-dom'
import { COMPANY } from '../data/cars.js'
import { LogoMark, IconPhone, IconChat } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <LogoMark className="h-9 w-9" />
              <span className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-tight">MY GARAGE</span>
                <span className="mt-1 text-[11px] font-medium tracking-wide text-white/50">마이개러지</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              내 차고에서 원하는 차를 바꿔 꺼내 타는 프리미엄 차량 구독. 주행거리 무제한, 3개월 이후 자유 반납,
              보증금 1개월. 자동차세·정비까지 한 번에 해결하고, 보험은 직접 가입하시면 됩니다.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5 text-xs text-white/70 ring-1 ring-white/10">
              {COMPANY.brandNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-white/90">바로가기</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li>
                <Link to="/#catalog" className="hover:text-mint">
                  차량 라인업
                </Link>
              </li>
              <li>
                <Link to="/#process" className="hover:text-mint">
                  신청부터 받기까지
                </Link>
              </li>
              <li>
                <Link to="/#reviews" className="hover:text-mint">
                  구독 고객 후기
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-mint">
                  찜한 차량
                </Link>
              </li>
              <li>
                <Link to="/applications" className="hover:text-mint">
                  내 신청
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-white/90">고객센터</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li className="flex items-center gap-2">
                <IconPhone className="h-4 w-4 text-mint" />
                <a href={`tel:${COMPANY.phone}`} className="font-semibold text-white hover:text-mint">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <IconChat className="h-4 w-4 text-mint" />
                <span>{COMPANY.hours}</span>
              </li>
              <li className="text-white/50">{COMPANY.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-white/5 p-4 text-xs leading-relaxed text-white/50 ring-1 ring-white/10">
          본 페이지는 1차 프로토타입(MVP)으로, 실제 계약·결제·본인인증은 이뤄지지 않습니다. 표시된 요금·조건·후기는
          예시이며, 차량 이미지는 AI로 생성한 예시 이미지입니다.
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="약관 및 정책" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65">
            <Link to="/terms" data-testid="footer-terms" className="font-semibold text-white transition hover:text-mint">
              이용약관
            </Link>
            <Link
              to="/privacy"
              data-testid="footer-privacy"
              className="font-semibold text-white transition hover:text-mint"
            >
              개인정보처리방침
            </Link>
            <Link to="/policy" data-testid="footer-policy" className="font-semibold text-white transition hover:text-mint">
              구독 운영정책
            </Link>
          </nav>
          <p className="text-xs text-white/35">© 2026 MY GARAGE. Prototype. All rights reserved.</p>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-white/35" data-testid="footer-operator">
          운영 주체: MY GARAGE(마이개러지) · 법인 설립 및 사업자등록 준비 중 · 사업자등록번호: 운영 준비 중 (법인 설립 예정)
        </p>
      </div>
    </footer>
  )
}
