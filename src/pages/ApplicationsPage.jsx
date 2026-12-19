import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARS, COMPANY } from '../data/cars.js'
import { cancelApplication, removeApplication, useApplications, useInquiries } from '../lib/store.js'
import { cn, man, dateKoFull, formatCreatedAt } from '../lib/format.js'
import { IconDoc, IconArrowRight, IconCheck, IconChat, IconClose, IconTrash } from '../components/Icons.jsx'

function StatusPill({ status }) {
  const active = status === '접수 완료'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold',
        active ? 'bg-brand-soft text-brand' : 'bg-mist text-ink-mute',
      )}
    >
      {active ? <IconCheck className="h-3.5 w-3.5" /> : <IconClose className="h-3.5 w-3.5" />}
      {status}
    </span>
  )
}

export default function ApplicationsPage() {
  const applications = useApplications()
  const inquiries = useInquiries()
  const [confirmId, setConfirmId] = useState(null)

  return (
    <div className="mx-auto min-h-[60vh] max-w-[960px] px-4 py-10 sm:px-6 sm:py-14" data-testid="applications-page">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">My applications</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
          내 신청{' '}
          <span className="text-brand" data-testid="applications-total">
            {applications.length}
          </span>
          건
        </h1>
        <Link
          to="/#catalog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-ink-soft transition hover:text-brand"
        >
          차량 둘러보기
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <p className="mt-2 text-sm text-ink-soft">
        간편 신청한 구독 내역을 확인하고, 접수 완료 전에는 여기서 취소할 수 있습니다.
      </p>

      {applications.length === 0 ? (
        <div
          data-testid="applications-empty"
          className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-mist/50 px-6 py-20 text-center"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink-mute shadow-sm ring-1 ring-line">
            <IconDoc className="h-8 w-8" />
          </span>
          <p className="mt-4 text-lg font-bold">아직 신청한 내역이 없어요</p>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-mute">
            마음에 드는 차량을 골라 간편 신청을 남기면 이곳에서 진행 상황을 확인할 수 있습니다.
          </p>
          <Link
            to="/#catalog"
            data-testid="applications-empty-cta"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-ink-2"
          >
            차량 둘러보기
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5" data-testid="applications-list">
          {applications.map((app) => {
            const car = CARS.find((c) => c.id === app.carId)
            const canceled = app.status === '취소됨'
            return (
              <li
                key={app.id}
                data-testid={`application-${app.id}`}
                data-status={app.status}
                className={cn(
                  'overflow-hidden rounded-3xl border shadow-card',
                  canceled ? 'border-line bg-mist/40' : 'border-line bg-white',
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-2 text-xs text-ink-mute">
                    <span>접수번호</span>
                    <strong className="font-bold text-ink tabular" data-testid="application-ticket">
                      {app.id}
                    </strong>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-ink-mute">{formatCreatedAt(app.createdAt)}</span>
                    <StatusPill status={app.status} />
                  </div>
                </div>

                <div className="grid gap-5 px-5 py-5 sm:grid-cols-[180px_1fr] sm:px-6">
                  <Link to={`/cars/${app.carId}`} className="block overflow-hidden rounded-2xl bg-mist">
                    <img
                      src={app.image}
                      alt={`${app.brandKo} ${app.model}`}
                      className={cn('aspect-[16/10] w-full object-cover', canceled && 'grayscale')}
                    />
                  </Link>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">{app.brand}</p>
                    <h2 className={cn('mt-0.5 text-lg font-bold tracking-tight', canceled && 'text-ink-mute line-through')}>
                      {app.brandKo} {app.model}
                    </h2>

                    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] sm:grid-cols-3">
                      <div>
                        <dt className="text-ink-mute">희망 이용 기간</dt>
                        <dd className="mt-0.5 font-bold">{app.term}개월</dd>
                      </div>
                      <div>
                        <dt className="text-ink-mute">희망 배송일</dt>
                        <dd className="mt-0.5 font-bold">{dateKoFull(app.deliveryDate)}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-mute">배송 지역</dt>
                        <dd className="mt-0.5 font-bold">{app.region}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-mute">월 구독료</dt>
                        <dd className="mt-0.5 font-bold">월 {man(app.monthly)}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-mute">보증금</dt>
                        <dd className="mt-0.5 font-bold">{man(app.monthly)}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-mute">신청자 · 연락처</dt>
                        <dd className="mt-0.5 font-bold">
                          {app.name} · {app.phone}
                        </dd>
                      </div>
                    </dl>

                    {app.memo ? (
                      <p className="mt-3 rounded-xl bg-mist px-3 py-2 text-[13px] text-ink-soft">
                        <span className="font-semibold text-ink">메모</span> · {app.memo}
                      </p>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {car ? (
                        <Link
                          to={`/cars/${car.id}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink transition hover:border-ink/30"
                        >
                          차량 상세 보기
                          <IconArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}
                      {!canceled ? (
                        <button
                          type="button"
                          onClick={() => setConfirmId(app.id)}
                          data-testid={`cancel-${app.id}`}
                          className="rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-soft transition hover:border-rose-200 hover:text-rose-500"
                        >
                          신청 취소
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => removeApplication(app.id)}
                          data-testid={`remove-${app.id}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-soft transition hover:border-rose-200 hover:text-rose-500"
                        >
                          <IconTrash className="h-3.5 w-3.5" />
                          내역 삭제
                        </button>
                      )}
                    </div>

                    {confirmId === app.id && !canceled ? (
                      <div
                        className="mt-3 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                        data-testid={`confirm-box-${app.id}`}
                      >
                        <p className="text-[13px] font-medium text-rose-600">
                          신청을 취소할까요? 취소하면 접수가 종료됩니다.
                        </p>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmId(null)}
                            data-testid={`keep-${app.id}`}
                            className="rounded-xl border border-line bg-white px-3.5 py-2 text-[13px] font-semibold text-ink-soft hover:bg-mist"
                          >
                            아니요
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              cancelApplication(app.id)
                              setConfirmId(null)
                            }}
                            data-testid={`confirm-cancel-${app.id}`}
                            className="rounded-xl bg-rose-500 px-3.5 py-2 text-[13px] font-bold text-white hover:bg-rose-600"
                          >
                            취소하기
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {inquiries.length > 0 ? (
        <section className="mt-14" aria-labelledby="inquiries-title">
          <h2 id="inquiries-title" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <IconChat className="h-5 w-5 text-brand" />
            문의 내역
          </h2>
          <ul className="mt-4 grid gap-3" data-testid="inquiries-list">
            {inquiries.map((q) => (
              <li key={q.id} className="rounded-2xl border border-line bg-white p-4 text-sm shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-mute">
                  <span>
                    접수번호 <strong className="font-bold text-ink tabular">{q.id}</strong>
                  </span>
                  <span>{formatCreatedAt(q.createdAt)}</span>
                </div>
                <p className="mt-2 text-ink-soft">“{q.message}”</p>
                <p className="mt-1.5 text-xs text-ink-mute">
                  {q.name} · {q.phone} · 담당 매니저가 영업일 1일 이내 연락드립니다.
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-10 text-xs leading-relaxed text-ink-mute">
        * 1차 프로토타입에서는 신청 내역이 이 브라우저(localStorage)에만 저장됩니다. 실제 신청 · 문의는{' '}
        {COMPANY.phone}로 연락해 주세요.
      </p>
    </div>
  )
}
