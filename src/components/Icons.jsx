// 인라인 SVG 아이콘 모음 (외부 아이콘 폰트·CDN 의존 없음)

function Svg({ children, className = 'h-5 w-5', filled = false, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconHeart({ filled = false, className, ...rest }) {
  return (
    <Svg className={className} filled={filled} {...rest}>
      <path d="M12 20.5s-7.5-4.6-9.3-9.3C1.3 7.7 3.6 4.5 6.9 4.5c2 0 3.8 1.1 5.1 3 1.3-1.9 3.1-3 5.1-3 3.3 0 5.6 3.2 4.2 6.7-1.8 4.7-9.3 9.3-9.3 9.3Z" />
    </Svg>
  )
}

export function IconStar({ className = 'h-4 w-4', ...rest }) {
  return (
    <Svg className={className} filled {...rest}>
      <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9 2.9-6z" />
    </Svg>
  )
}

export function IconChevronLeft({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  )
}

export function IconChevronRight({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M9 5l7 7-7 7" />
    </Svg>
  )
}

export function IconChevronDown({ className = 'h-4 w-4', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M5 9l7 7 7-7" />
    </Svg>
  )
}

export function IconArrowRight({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </Svg>
  )
}

export function IconCheck({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4.5 12.5l5 5 10-11" />
    </Svg>
  )
}

export function IconClose({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  )
}

export function IconMenu({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  )
}

export function IconPhone({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M5 3.5h3.2l1.6 4-2 1.4a12.5 12.5 0 007.3 7.3l1.4-2 4 1.6V19a1.7 1.7 0 01-1.9 1.7C10.2 19.9 4.1 13.8 3.3 5.4A1.7 1.7 0 015 3.5Z" />
    </Svg>
  )
}

export function IconChat({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 5.5h16v11H9l-5 4v-15z" />
      <path d="M8 10h8M8 13h5" />
    </Svg>
  )
}

export function IconDoc({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M6 3h8l4 4v14H6V3z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </Svg>
  )
}

export function IconBolt({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12l1-8z" />
    </Svg>
  )
}

export function IconShield({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.1-7.5 9.5-4.3-1.4-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M8.5 12l2.4 2.4 4.6-5" />
    </Svg>
  )
}

export function IconTruck({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </Svg>
  )
}

export function IconRefresh({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M20 11a8 8 0 00-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0014.6 4.5L20 16M20 20v-4h-4" />
    </Svg>
  )
}

export function IconCalendar({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </Svg>
  )
}

export function IconGauge({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4.5 17a8.5 8.5 0 1115 0" />
      <path d="M12 14l3.5-4.5" />
      <circle cx="12" cy="14.5" r="1.3" />
    </Svg>
  )
}

export function IconWallet({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M3.5 6.5h15a2 2 0 012 2V18a2 2 0 01-2 2h-15z" />
      <path d="M3.5 6.5V5a2 2 0 012-2h11v3.5M16 13.5h2" />
    </Svg>
  )
}

export function IconPin({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 1113 0c0 4.9-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </Svg>
  )
}

export function IconSpark({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </Svg>
  )
}

export function IconInfo({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </Svg>
  )
}

export function IconMinus({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M5 12h14" />
    </Svg>
  )
}

export function IconTrash({ className = 'h-5 w-5', ...rest }) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
    </Svg>
  )
}

export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0a0e17" />
      <path
        d="M14 44V22l10 12 8-12 8 12 10-12v22"
        fill="none"
        stroke="#59f0c3"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
