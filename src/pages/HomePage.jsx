import HeroSlider from '../components/HeroSlider.jsx'
import TrustStrip from '../components/TrustStrip.jsx'
import Catalog from '../components/Catalog.jsx'
import Reviews from '../components/Reviews.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import { FAQS, IMG } from '../data/cars.js'
import { IconArrowRight } from '../components/Icons.jsx'

export default function HomePage() {
  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <HeroSlider />
      <TrustStrip />
      <Catalog />
      <Reviews />
      <ProcessSteps />

      <section id="faq" className="scroll-mt-20 bg-mist py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">FAQ</p>
            <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
              자주 묻는 질문
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
              찾으시는 답이 없다면 상단의 <strong className="font-bold text-ink">문의</strong> 버튼으로 남겨주세요.
              전용 매니저가 영업일 1일 이내에 연락드립니다.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS} idPrefix="faq" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[28px] bg-obsidian text-white ring-1 ring-titanium/50">
            <div className="grid lg:grid-cols-12">
              <div className="px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:px-12 lg:py-14">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-bright">
                  EV rotation · 3 months
                </p>
                <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:text-[36px]">
                  차량은 고정하지 않습니다.
                  <br />
                  3개월마다 전기차를 바꿔 타세요.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65 sm:text-[15px]">
                  개인·개인사업자·법인 모두 같은 조건 — 주행거리 무제한 · 전용 매니저 탁송 · 보증금 1개월.
                  사업자·법인은 세금계산서 발행까지.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToCatalog}
                    data-testid="closing-cta"
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-brand/30 ring-1 ring-brand-bright/40 transition hover:bg-brand-dark"
                  >
                    차량 둘러보기
                    <IconArrowRight className="h-5 w-5" />
                  </button>
                  <span className="text-xs text-white/45">전기차 6대 라인업 · 수도권 무료 탁송</span>
                </div>
              </div>
              <div className="relative min-h-[190px] lg:col-span-5">
                <img
                  src={IMG('life-highway')}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/30 to-transparent lg:from-obsidian lg:via-obsidian/15" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
