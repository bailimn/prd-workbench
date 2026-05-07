const points = [
  { n: '01', title: 'AI 不是抽屉，是工作的另一半', desc: '左侧 AI 侧栏始终在场，所有上下文（当前 PRD、选中段落、关联原型）以芯片形式可见可控。' },
  { n: '02', title: '选中即对话', desc: '文字段落、原型按钮、版本差异——选中什么，AI 就懂什么。就地浮出快捷动作，深聊则去侧栏。' },
  { n: '03', title: 'PRD ↔ 原型契约图', desc: '把关联做成可视化双轨——一条线代表一处契约。失衡时自动变红，AI 给修复方案。' },
  { n: '04', title: 'PRD 与原型共享版本时间线', desc: '不再是各自一套版本号。一次提交可以同时影响两边，回滚也是一起回。' },
  { n: '05', title: '评论可以钉在任何东西上', desc: '文字、按钮、版本差异、甚至 AI 的某条建议。评审被组织成可勾选清单，AI 自动生成纪要。' },
  { n: '06', title: '克制的视觉语言', desc: '浅灰白底 · 红橙强调 · AI 紫为唯一辅助色。Serif 用于标题与正文叙事，Mono 用于编号与版本。' },
]

export default function S09Summary() {
  return (
    <section className="section" id="s09">
      <div className="sec-head">
        <div>
          <div className="sec-num">09 / 设计要点</div>
          <h2 className="sec-title">这套方案与众不同的几处</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {points.map(p => (
          <div key={p.n} style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: 20 }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: 'var(--accent)', fontWeight: 600, lineHeight: 1 }}>{p.n}</div>
            <div style={{ fontWeight: 500, marginTop: 12, fontSize: 15 }}>{p.title}</div>
            <p style={{ fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.6, margin: '6px 0 0' }}>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
