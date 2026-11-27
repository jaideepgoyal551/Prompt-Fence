import { Link } from 'react-router-dom'

export default function Brand({ compact = false }) {
  return (
    <Link aria-label="PromptFence home" className={`brand${compact ? ' brand-compact' : ''}`} to="/">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 34 38" fill="none">
          <path d="M17 2.5 31 8v9.7c0 8.3-5.8 14.2-14 17.8C8.8 31.9 3 26 3 17.7V8l14-5.5Z" stroke="currentColor" strokeWidth="2" />
          <path d="m11 18 4 4 8-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {!compact && <span className="brand-name">prompt<span>fence</span></span>}
    </Link>
  )
}
