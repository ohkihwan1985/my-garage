import { PROCESS_STEPS, IMG } from '../data/cars.js'

const LIFESTYLE = [
  { src: IMG('life-charging'), title: '밤에도 편하게 충전', desc: '전기차 구독의 충전 안내까지 챙겨드립니다.' },
  { src: IMG('life-handover'), title: '수도권 무료 문 앞 배송', desc: '원하는 날짜에 집 앞까지, 추가 비용 없이.' },
  { src: IMG('life-highway'), title: '주말이면 조금 먼 곳으로', desc: '주행거리 무제한이라 더 멀리 다녀와도 됩니다.' },
]

export default function ProcessSteps({ withLifestyle = true }) {
  return (
    <section id="process" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">How it works</p>
        <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
          신청부터 받기까지, 6단계
        </h2>
        <p className="mt-2 max-w-xl text-sm text-ink-soft sm:text-[15px]">
          서류와 정비는 저희가 하고, 보험은 직접 가입하실 수 있게 안내해 드립니다. 간편 신청 후 평균 3~7일이면 원하는 날짜에 차를 받아 보세요.
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="process-steps">
          {PROCESS_STEPS.map((s, i) => (
            <li
              key={s.step}
              data-testid={`process-step-${i + 1}`}
              className="relative rounded-3xl border border-line bg-white p-6 shadow-card"
            >
              <span className="text-sm font-extrabold tracking-wider text-brand">{s.step}</span>
              <h3 className="mt-2 text-lg font-bold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-5 text-4xl font-extrabold leading-none text-brand-soft"
              >
                {s.step}
              </span>
            </li>
          ))}
        </ol>

        {withLifestyle ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {LIFESTYLE.map((item) => (
              <figure key={item.src} className="group relative overflow-hidden rounded-3xl bg-ink">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-52 w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 sm:h-60"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-5 pt-12 text-white">
                  <p className="text-base font-bold">{item.title}</p>
                  <p className="mt-0.5 text-xs text-white/75">{item.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
