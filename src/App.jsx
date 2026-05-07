import S01Main from './screens/S01Main'
import S02NewPRD from './screens/S02NewPRD'
import S03ProjectHome from './screens/S03ProjectHome'
import S04Prototype from './screens/S04Prototype'
import S05LinkView from './screens/S05LinkView'
import S06ProtoList from './screens/S06ProtoList'
import S07VersionDiff from './screens/S07VersionDiff'
import S08Review from './screens/S08Review'
import S09Summary from './screens/S09Summary'

const NAV = [
  { id: 's01', label: '01 主界面' },
  { id: 's02', label: '02 生成 PRD' },
  { id: 's03', label: '03 项目空间' },
  { id: 's04', label: '04 原型编辑' },
  { id: 's05', label: '05 关联视图' },
  { id: 's06', label: '06 原型列表' },
  { id: 's07', label: '07 版本对比' },
  { id: 's08', label: '08 评审评论' },
  { id: 's09', label: '09 设计要点' },
]

export default function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Sticky top nav */}
      <nav className="top-nav">
        <div className="top-nav-brand">
          <div className="brand-mark" style={{ width: 22, height: 22, fontSize: 12 }}>禾</div>
          <span>AI 产品经理工作台</span>
        </div>
        {NAV.map(n => (
          <a key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</a>
        ))}
      </nav>

      {/* Cover */}
      <header className="doc-header">
        <div className="doc-eyebrow">低保真原型 · v0.1 · 2026 Q2</div>
        <h1 className="doc-title">面向产品经理的 <em>AI 工作台</em><br />把想法变成 PRD 与原型，一次到位。</h1>
        <p className="doc-sub">
          一个网页端协作平台。产品经理在这里写 PRD、生成原型、与 AI 多轮对话；选中段落或选中按钮，就能让 AI 围绕「这一处」继续讨论。PRD 与原型双向关联，任何一边的改动都会被另一边感知到。
        </p>
        <dl className="doc-meta">
          <div><dt>覆盖屏幕</dt><dd><strong>9 个</strong> 核心界面</dd></div>
          <div><dt>主交互</dt><dd>左侧 AI · 右侧产物 · 选中即对话</dd></div>
          <div><dt>视觉系统</dt><dd>克制专业 · 单一强调色</dd></div>
          <div><dt>状态</dt><dd><span className="badge-state st-pending">待评审</span></dd></div>
        </dl>
      </header>

      {/* Screens */}
      <S01Main />
      <S02NewPRD />
      <S03ProjectHome />
      <S04Prototype />
      <S05LinkView />
      <S06ProtoList />
      <S07VersionDiff />
      <S08Review />
      <S09Summary />

      <footer className="doc-footer">
        <span>© 2026 · 内部低保真原型</span>
        <span>v0.1 · 2026/05/07 · 9 屏幕</span>
      </footer>
    </>
  )
}
