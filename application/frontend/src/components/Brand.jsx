export function Enso({ size = 32, className = '' }) {
  return (
    <span className={`enso ${className}`} style={{ '--enso-size': `${size}px` }} aria-hidden="true">
      <span />
    </span>
  )
}

export function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="気づき KIZUKI">
      <Enso size={compact ? 32 : 42} />
      <div>
        <div className="brand__jp">気づき</div>
        <div className="brand__en">KIZUKI</div>
      </div>
    </div>
  )
}
