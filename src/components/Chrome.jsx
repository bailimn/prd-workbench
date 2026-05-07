export function Chrome({ url, tabs = [] }) {
  return (
    <div className="chrome">
      <div className="chrome-dots"><i /><i /><i /></div>
      <div className="chrome-tabs">
        {tabs.map((t, i) => (
          <span key={i} className={`chrome-tab${t.muted ? ' muted' : ''}`}>
            {!t.muted && <span className="dot" />}
            {t.label}
          </span>
        ))}
      </div>
      <div className="chrome-url">{url}</div>
    </div>
  )
}
