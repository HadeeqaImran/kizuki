import { Check, Flag, LockKeyhole } from 'lucide-react'
import { Enso } from './Brand.jsx'

export function PageIntro({ eyebrow, title, description, action }) {
  return (
    <header className="page-intro">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {action ? <div className="page-intro__action">{action}</div> : null}
    </header>
  )
}

export function SectionLabel({ children, english }) {
  return <h2 className="section-label"><span>{children}</span>{english ? <small>{english}</small> : null}</h2>
}

export function ProgressRing({ value = 76, size = 122, label = '達成度' }) {
  return (
    <div className="progress-ring" style={{ '--value': value, '--ring-size': `${size}px` }}>
      <div><strong>{value}%</strong><small>{label}</small></div>
    </div>
  )
}

export function CoachMark({ label = 'コーチの気づき' }) {
  return <div className="coach-mark"><Enso size={28} /><strong>{label}</strong></div>
}

export function Hanko({ children = '日', outline = false, small = false }) {
  return <span className={`hanko ${outline ? 'hanko--outline' : ''} ${small ? 'hanko--small' : ''}`}>{children}</span>
}

export function SourceNote({ children }) {
  return <div className="source-note"><LockKeyhole size={15} />{children}</div>
}

export function ExperimentBadge({ children = '効果あり' }) {
  return <span className="badge badge--green"><Check size={16} />{children}</span>
}

export function FlagIcon() {
  return <Flag size={18} aria-hidden="true" />
}
