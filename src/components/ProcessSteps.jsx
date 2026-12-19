import { PROCESS_STEPS, IMG } from '../data/cars.js'

const LIFESTYLE = [
  { src: IMG('life-charging'), title: '밤에도 편하게 충전', desc: '전기차 구독의 충전 안내까지 챙겨드립니다.' },
  { src: IMG('life-handover'), title: '전용 매니저 문 앞 탁송', desc: '원하는 날짜에 사무실·집 앞까지, 추가 비용 없이.' },
  { src: IMG('life-highway'), title: '주행거리 무제한 구독', desc: '장거리 출퇴근·여행이 많은 달에도 초과 요금이 없습니다.' },
]

export default function ProcessSteps({ withLifestyle = true }) {
  return (
    <section id="process" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* 왼쪽: 온보딩 안내 */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Subscription onboarding</p>
            <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
              계약부터 탁송까지,
              <br />
              6단계 온보딩
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">
              서류와 정비는 저희가 챙깁니다. 전용 매니저가 일정과 결제, 사업자·법인 세금계산서 발행까지 한 번에 안내하며,
              간편 신청 후 평균 3~7일이면 원하는 날짜에 차량을 인도받을 수 있습니다.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-2 text-xs font-semibold text-ink-soft ring-1 ring-line">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              개인 · 개인사업자 · 법인 동일 절차 · 100% 전기차
            </div>
          </div>

          {/* 오른쪽: 6단계 매트릭스 */}
          <ol
            className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-8"
            data-testid="process-steps"
          >
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.step} data-testid={`process-step-${i + 1}`} className="bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-obsidian text-[11px] font-extrabold tracking-wider text-brand-bright tabular">
                    {s.step}
                  </span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-[16px] font-bold tracking-tight sm:text-[17px]">{s.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft sm:text-sm">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>

        {withLifestyle ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {LIFESTYLE.map((item) => (
              <figure key={item.src} className="group relative overflow-hidden rounded-2xl bg-obsidian ring-1 ring-titanium/50">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-52 w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 sm:h-60"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-transparent p-5 pt-12 text-white">
                  <p className="text-base font-bold">{item.title}</p>
                  <p className="mt-0.5 text-xs text-white/70">{item.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
