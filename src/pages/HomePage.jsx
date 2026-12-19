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
              담당 매니저가 영업일 1일 이내에 연락드립니다.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQS} idPrefix="faq" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
            <img
              src={IMG('life-highway')}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
            <div className="relative max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-mint">MY GARAGE · Switch anytime</p>
              <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
                3개월 뒤에는,
                <br />
                다른 차로 갈아타세요.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                내 차고에서 원하는 차를 바꿔 꺼내 타는 프리미엄 차량 구독. 주행거리 무제한 · 3개월 이후 자유 반납 ·
                보증금 1개월.
              </p>
              <button
                type="button"
                onClick={scrollToCatalog}
                data-testid="closing-cta"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3.5 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                차량 둘러보기
                <IconArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
