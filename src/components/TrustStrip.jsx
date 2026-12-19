import { IconGauge, IconRefresh, IconWallet, IconTruck } from './Icons.jsx'

const ITEMS = [
  { icon: IconGauge, title: '주행거리 무제한', desc: '초과 요금 0원, 월 몇 km든 자유롭게' },
  { icon: IconRefresh, title: '3개월 후 자유 반납', desc: '위약금 없이 반납 · 다른 차로 교체' },
  { icon: IconWallet, title: '보증금 1개월', desc: '초기 부담을 줄인 보증금 1개월분' },
  { icon: IconTruck, title: '수도권 무료 배송', desc: '원하는 날짜에 문 앞까지' },
]

export default function TrustStrip() {
  return (
    <section aria-label="서비스 핵심 혜택" className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-6 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:py-8">
        {ITEMS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold sm:text-[15px]">{title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-mute sm:text-[13px]">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
