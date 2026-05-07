const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }

export const IcoFile = () => (
  <svg className="ico" viewBox="0 0 16 16" {...s}><path d="M3 2h7l3 3v9H3z"/><path d="M5 7h6M5 10h6M5 4h3"/></svg>
)
export const IcoFolder = () => (
  <svg className="ico" viewBox="0 0 16 16" {...s}><path d="M2 4h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4z"/><path d="M2 4l1.5-2h4l1 1.5h6"/></svg>
)
export const IcoProto = () => (
  <svg className="ico" viewBox="0 0 16 16" {...s}><rect x="2" y="3" width="12" height="9" rx="1"/><path d="M2 6h12M5 9h2"/></svg>
)
export const IcoLink = () => (
  <svg className="ico" viewBox="0 0 16 16" {...s}><path d="M3 8a5 5 0 0 1 10 0M5 8h6M8 5v6"/></svg>
)
export const IcoClock = () => (
  <svg className="ico" viewBox="0 0 16 16" {...s}><circle cx="8" cy="8" r="6"/><path d="M8 4v4l2.5 1.5"/></svg>
)
export const IcoComment = () => (
  <svg className="ico" viewBox="0 0 16 16" {...s}><path d="M3 4h10v8l-3-2H3z"/></svg>
)
export const IcoPlus = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}><path d="M8 3v10M3 8h10"/></svg>
)
export const IcoArrowUp = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}><path d="M8 13V3M4 7l4-4 4 4"/></svg>
)
export const IcoCheck = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}><path d="M3 8l4 4 6-8"/></svg>
)
export const IcoSearch = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="var(--ink-4)" strokeWidth={1.5}><circle cx="7" cy="7" r="4.5"/><path d="M11 11l3 3"/></svg>
)
export const IcoAttach = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M11 5l-5 5a2 2 0 1 0 3 3l6-6a3.5 3.5 0 0 0-5-5l-6 6a5 5 0 0 0 7 7l4-4"/></svg>
)
export const IcoLines = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M2 8h12M2 4h12M2 12h8"/></svg>
)
export const IcoPreview = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="3" width="10" height="10" rx="1"/><path d="M6 6h4v4H6z"/></svg>
)
export const IcoArrowRight = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M2 8h12M9 4l4 4-4 4"/></svg>
)
export const IcoCircle = () => (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2"/></svg>
)
export const IcoSquare = () => (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x="2" y="2" width="12" height="12" rx="2"/></svg>
)
export const IcoDiamond = () => (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M2 8l6-6 6 6-6 6z"/></svg>
)
export const IcoTable = () => (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M3 4h10v8H3z"/><path d="M3 7h10"/></svg>
)
export const IcoRotate = ({ size = 14, color = 'var(--ai)' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={1.5}><path d="M3 8a5 5 0 0 1 10 0M3 8h10"/></svg>
)
