import { useEffect, useState } from 'react'
import Modal, { ModalHeader } from './Modal.jsx'
import { COMPANY } from '../data/cars.js'
import { addInquiry } from '../lib/store.js'
import { cn, formatPhone, isValidPhone } from '../lib/format.js'
import { IconCheck, IconPhone, IconChat, IconInfo } from './Icons.jsx'

const fieldBase =
  'w-full rounded-2xl border bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink-mute/70 focus:border-brand focus:ring-4 focus:ring-brand/10'

export default function ContactModal({ open, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [created, setCreated] = useState(null)

  useEffect(() => {
    if (!open) return
    setName('')
    setPhone('')
    setMessage('')
    setErrors({})
    setCreated(null)
  }, [open])

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (name.trim().length < 2) errs.name = '이름을 2자 이상 입력해 주세요.'
    if (!isValidPhone(phone)) errs.phone = '연락처를 정확히 입력해 주세요. (예: 010-1234-5678)'
    if (message.trim().length < 5) errs.message = '문의 내용을 5자 이상 입력해 주세요.'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    const inquiry = addInquiry({ name: name.trim(), phone, message: message.trim() })
    setCreated(inquiry)
  }

  return (
    <Modal open={open} onClose={onClose} titleId="contact-title" name="contact" className="sm:max-w-lg">
      <ModalHeader
        titleId="contact-title"
        title={created ? '문의 접수 완료' : '문의하기'}
        subtitle={created ? '영업일 1일 이내에 연락드립니다.' : '궁금한 점을 남겨주시면 MY GARAGE 담당 매니저가 연락드립니다.'}
        onClose={onClose}
      />

      <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6" data-testid="contact-body">
        {created ? (
          <div className="py-4 text-center" data-testid="contact-success">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-ink">
              <IconCheck className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold tracking-tight">문의가 접수되었습니다</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              접수번호 <strong className="font-bold text-ink tabular">{created.id}</strong>
              <br />
              <strong className="font-bold text-ink">{created.phone}</strong> 번호로 연락드리겠습니다.
            </p>
            <p className="mt-4 rounded-2xl bg-mist p-3 text-left text-[13px] text-ink-soft">
              “{created.message}”
            </p>
            <p className="mt-3 text-xs text-ink-mute">접수한 문의는 ‘내 신청’ 페이지의 문의 내역에서 확인할 수 있습니다.</p>
            <button
              type="button"
              onClick={onClose}
              data-testid="contact-close"
              className="mt-5 w-full rounded-2xl bg-ink py-3.5 text-sm font-bold text-white transition hover:bg-ink-2"
            >
              확인
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-2 rounded-2xl bg-mist p-4 text-[13px] sm:grid-cols-3">
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 font-bold hover:text-brand">
                <IconPhone className="h-4 w-4 text-brand" />
                {COMPANY.phone}
              </a>
              <p className="flex items-center gap-2 text-ink-soft">
                <IconChat className="h-4 w-4 text-brand" />
                {COMPANY.hours}
              </p>
              <p className="text-ink-soft sm:text-right">{COMPANY.email}</p>
            </div>

            <div className="mt-5 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-bold">
                    이름 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                    }}
                    aria-invalid={!!errors.name}
                    data-testid="contact-name"
                    className={cn(fieldBase, errors.name ? 'border-rose-400' : 'border-line')}
                  />
                  {errors.name ? <p className="mt-1.5 text-[13px] font-medium text-rose-500">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-[13px] font-bold">
                    연락처 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="010-1234-5678"
                    value={phone}
                    onChange={(e) => {
                      setPhone(formatPhone(e.target.value))
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }))
                    }}
                    aria-invalid={!!errors.phone}
                    data-testid="contact-phone"
                    className={cn(fieldBase, errors.phone ? 'border-rose-400' : 'border-line')}
                  />
                  {errors.phone ? <p className="mt-1.5 text-[13px] font-medium text-rose-500">{errors.phone}</p> : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-bold">
                  문의 내용 <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="예: Model Y 주니퍼 12개월 구독료와 배송 가능일이 궁금합니다."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }))
                  }}
                  aria-invalid={!!errors.message}
                  data-testid="contact-message"
                  className={cn(fieldBase, 'resize-none', errors.message ? 'border-rose-400' : 'border-line')}
                />
                {errors.message ? <p className="mt-1.5 text-[13px] font-medium text-rose-500">{errors.message}</p> : null}
              </div>
            </div>

            <button
              type="submit"
              data-testid="contact-submit"
              className="mt-5 w-full rounded-2xl bg-brand py-4 text-[16px] font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              문의 접수하기
            </button>
            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-mute">
              <IconInfo className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              1차 프로토타입에서는 입력하신 내용이 이 브라우저에만 저장되며 외부로 전송되지 않습니다.
            </p>
          </form>
        )}
      </div>
    </Modal>
  )
}
