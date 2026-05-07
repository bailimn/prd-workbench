import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import { IcoCircle, IcoSquare, IcoDiamond, IcoTable, IcoComment, IcoPlus, IcoArrowRight } from '../components/Icons'

const rows = [
  { icon: 'prd', name: '会员积分系统设计', sub: '· 主 PRD', type: 'PRD', state: 'st-review', stateLabel: '待评审', ver: 'v3', time: '14:02 · 林' },
  { icon: 'proto', name: '积分兑换页', sub: '· Web · 已关联 PRD §2.2', type: '原型', state: 'st-tofix', stateLabel: '待修改', ver: 'v4', time: '11:38 · 陈' },
  { icon: 'proto2', name: '积分查询页', sub: '· 移动端', type: '原型', state: 'st-final', stateLabel: '已定稿', ver: 'v2', time: '昨天 · 王' },
  { icon: 'prd', name: '异常场景与回滚策略', sub: '· 子文档', type: 'PRD', state: 'st-gen', stateLabel: 'AI 生成中', ver: 'v1', time: '11:02 · ✦' },
  { icon: 'proto2', name: '会员等级页', sub: '· 移动端', type: '原型', state: 'st-draft', stateLabel: '草稿', ver: 'v1', time: '3 天前 · 林' },
]

export default function S03ProjectHome() {
  const [activeProj, setActiveProj] = useState('loyalty')

  return (
    <section className="section" id="s03">
      <div className="sec-head">
        <div>
          <div className="sec-num">03 / 项目空间</div>
          <h2 className="sec-title">所有产物，按项目归口</h2>
        </div>
        <div className="sec-tags">
          <span className="tag">P0</span>
          <span className="tag">导航</span>
        </div>
      </div>
      <p className="sec-desc">每个产品项目一个独立空间。PRD、原型、AI 会话、版本、评审都收在一起；首页强调「我现在该看什么」，而不是无限的列表。</p>

      <div className="screen">
        <Chrome
          url="workbench.app/p/loyalty"
          tabs={[{ label: '会员积分 · 项目空间' }]}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: 640 }}>
          <aside className="ws-left">
            <div className="ws-brand">
              <div className="brand-mark">禾</div>工作台
            </div>
            <nav className="ws-nav">
              <div className="ws-nav-h">我的项目</div>
              {[
                { id: 'loyalty', label: '会员积分', Icon: IcoCircle },
                { id: 'merchant', label: '商家工作台 v2', Icon: IcoSquare },
                { id: 'risk', label: '风控规则中心', Icon: IcoDiamond },
                { id: 'inbox', label: '客服 Inbox 重构', Icon: IcoTable },
              ].map(({ id, label, Icon }) => (
                <a key={id} className={activeProj === id ? 'active' : ''} onClick={() => setActiveProj(id)}>
                  <Icon />{label}
                </a>
              ))}
              <div className="ws-nav-h" style={{ marginTop: 8 }}>最近</div>
              <a style={{ color: 'var(--ink-3)' }}><span className="ico" />2.1 积分获取规则</a>
              <a style={{ color: 'var(--ink-3)' }}><span className="ico" />积分兑换页 · v4</a>
              <a style={{ color: 'var(--ink-3)' }}><span className="ico" />异常场景补充</a>
            </nav>
          </aside>

          <main style={{ padding: '28px 40px' }}>
            {/* Project header */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: 'linear-gradient(135deg, #d54a17, #f49b6e)', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 600, flex: 'none' }}>积</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>LOYALTY · 2026 Q2</div>
                <h2 style={{ margin: '2px 0 4px', fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 600 }}>会员积分系统</h2>
                <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>让老用户有回头的理由 · 林禾、陈一航、王不悔</div>
              </div>
              <div className="avatar-stack">
                <div className="a" style={{ background: '#d54a17' }}>林</div>
                <div className="a" style={{ background: '#3949ab' }}>陈</div>
                <div className="a" style={{ background: '#0369a1' }}>王</div>
                <div className="a" style={{ background: 'var(--bg-2)', color: 'var(--ink-3)', border: '1px dashed var(--line)' }}>+</div>
              </div>
              <button className="btn primary"><IcoPlus size={12} />新建</button>
            </div>

            {/* AI summary + progress */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18, marginBottom: 24 }}>
              <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '18px 20px', background: 'linear-gradient(180deg, #fbfaff 0%, var(--surface) 100%)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--ai-soft)', color: 'var(--ai)', padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 500 }}>
                    <span>✦</span> AI 项目简报
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>每日 09:00 自动更新</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--ink)', margin: '0 0 10px' }}>
                  本项目共 <strong>7 篇 PRD、14 张原型</strong>。<strong>积分兑换流程</strong> 是当前热点，过去 3 天有 12 次 AI 修改建议、5 条评论；<strong>异常场景章节缺失</strong>，AI 已生成草稿等待你确认。
                </p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button className="btn"><IcoComment />看 5 条评论</button>
                  <button className="btn"><IcoArrowRight />处理 AI 草稿（3）</button>
                  <button className="btn ghost">完整周报 →</button>
                </div>
              </div>

              <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '18px 20px' }}>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>迭代进度 · Sprint 7</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div style={{ fontSize: 32, fontFamily: 'var(--font-serif)', fontWeight: 600 }}>68<span style={{ fontSize: 14, color: 'var(--ink-3)', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>%</span></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 6, background: 'var(--bg-2)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: '68%', height: '100%', background: 'var(--ink)' }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>距离评审还有 4 天</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>已定稿 <strong style={{ color: 'var(--ink)' }}>5</strong></span>
                  <span>评审中 <strong style={{ color: 'var(--ink)' }}>2</strong></span>
                  <span>待修改 <strong style={{ color: 'var(--ink)' }}>3</strong></span>
                  <span>未开始 <strong style={{ color: 'var(--ink)' }}>4</strong></span>
                </div>
              </div>
            </div>

            {/* Recent docs */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 18 }}>最近</h3>
              <span style={{ fontSize: 12, color: 'var(--ink-4)' }}>PRD · 原型 · 评审</span>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--accent)', cursor: 'pointer' }}>查看全部 →</span>
            </div>
            <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr 100px 90px 90px 110px 30px', padding: '8px 14px', background: 'var(--bg-2)', fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.04em', textTransform: 'uppercase', borderBottom: '1px solid var(--line)' }}>
                <span /><span>名称</span><span>类型</span><span>状态</span><span>版本</span><span>更新</span><span />
              </div>
              <div style={{ fontSize: 13 }}>
                {rows.map((r, i) => (
                  <div key={i} className="ws-row" style={{ display: 'grid', gridTemplateColumns: '28px 1fr 100px 90px 90px 110px 30px', padding: '10px 14px', alignItems: 'center', borderBottom: i < rows.length - 1 ? '1px solid var(--line)' : undefined }}>
                    <RowIcon type={r.icon} />
                    <span><strong>{r.name}</strong> <span style={{ color: 'var(--ink-4)' }}>{r.sub}</span></span>
                    <span style={{ color: 'var(--ink-3)' }}>{r.type}</span>
                    <span><span className={`badge-state ${r.state}`}>{r.stateLabel}</span></span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>{r.ver}</span>
                    <span style={{ color: 'var(--ink-3)' }}>{r.time}</span>
                    <span style={{ color: 'var(--ink-4)' }}>⋯</span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  )
}

function RowIcon({ type }) {
  if (type === 'prd') return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--accent)" strokeWidth={1.5}><path d="M3 2h7l3 3v9H3z"/><path d="M5 7h6M5 10h4"/></svg>
  if (type === 'proto') return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--ai)" strokeWidth={1.5}><rect x="2" y="3" width="12" height="9" rx="1"/><path d="M2 6h12M5 9h2"/></svg>
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--ai)" strokeWidth={1.5}><rect x="2" y="3" width="12" height="9" rx="1"/></svg>
}
