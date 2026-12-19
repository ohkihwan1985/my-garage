import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { IconClose } from './Icons.jsx'
import { cn } from '../lib/format.js'

/**
 * 공통 모달 — 모바일에서는 하단 시트, 데스크톱에서는 가운데 다이얼로그.
 * 배경 클릭 · ESC 로 닫히며(lockClose=true면 ESC만 차단), 열려 있는 동안 배경 스크롤을 잠급니다.
 */
export default function Modal({ open, onClose, titleId, name, children, className, lockClose = false }) {
  const panelRef = useRef(null)
  const previouslyFocused = useRef(null)

  useEffect(() => {
    if (!open) return
    previouslyFocused.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const t = window.setTimeout(() => {
      const panel = panelRef.current
      if (!panel) return
      const first = panel.querySelector('input, select, textarea, [data-autofocus]')
      if (first) first.focus()
    }, 40)

    const onKey = (e) => {
      if (e.key === 'Escape' && !lockClose) {
        e.stopPropagation()
        onClose()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (!nodes.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (previouslyFocused.current && typeof previouslyFocused.current.focus === 'function') {
        previouslyFocused.current.focus()
      }
    }
  }, [open, onClose, lockClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
      <div
        className="absolute inset-0 animate-fade-in bg-ink/60 backdrop-blur-[2px]"
        onClick={() => {
          if (!lockClose) onClose()
        }}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-testid={`modal-${name}`}
        className={cn(
          'relative z-10 flex max-h-[92dvh] w-full animate-fade-up flex-col overflow-hidden rounded-t-3xl bg-white shadow-float sm:max-w-xl sm:rounded-3xl',
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}

export function ModalHeader({ titleId, title, subtitle, onClose, disabled = false }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
      <div>
        <h2 id={titleId} className="text-lg font-extrabold tracking-tight sm:text-xl">
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-sm text-ink-mute">{subtitle}</p> : null}
      </div>
      <button
        type="button"
        onClick={onClose}
        disabled={disabled}
        aria-label="닫기"
        className="rounded-full p-2 text-ink-soft transition hover:bg-mist hover:text-ink disabled:opacity-40"
      >
        <IconClose className="h-5 w-5" />
      </button>
    </div>
  )
}
