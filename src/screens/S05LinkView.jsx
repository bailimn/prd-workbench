import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import { IcoRotate } from '../components/Icons'

const prdNodes = [
  { id: 'l1', num: '§1', title: '背景与目标', sub: '闭环获取与兑换', info: '2 个功能点 · 已关联 2', y: 40 },
  { id: 'l2', num: '§2.1', title: '积分获取规则', sub: '订单实付 1:1 累积', info: '5 条规则 · 5 已关联', accent: true, y: 120 },
  { id: 'l3', num: '§2.2', title: '积分兑换流程', sub: '选品 → 提交 → 审核 → 发货', info: '4 个节点 · 1 失衡', danger: true, y: 200 },
  { id: 'l4', num: '§2.3', title: '积分查询页', sub: '明细 · 余额 · 即将过期', info: '3 个区块 · 已关联 3', y: 290 },
  { id: 'l5', num: '§3', title: '异常场景', sub: '积分不足 · 库存售罄 · 网络异常', info: '3 个场景 · 1 未关联', warn: true, y: 380 },
  { id: 'l6', num: '§4', title: '验收标准', sub: '7 条验收用例', info: '已关联 5 / 7', y: 490 },
]

const protoNodes = [
  { title: '主页 / Hero', sub: 'v2 · 已定稿', state: 'st-final', grad: 'linear-gradient(135deg,#e9e5dc,#cfc8b9)', y: 60 },
  { title: '订单完成页 / Toast', sub: 'v3 · 已关联 5 处规则', grad: 'linear-gradient(135deg,#e8dcdc,#c89a9a)', y: 160 },
  { title: '积分兑换页', sub: '⚠ PRD 已改 v3，原型仍是 v4', danger: true, grad: 'linear-gradient(135deg,#dde6e0,#b5c8bd)', y: 240 },
  { title: '兑换确认弹窗', sub: 'v1 · 待评审', grad: 'linear-gradient(135deg,#e0d8e8,#a896c0)', y: 310 },
  { title: '积分查询页', sub: 'v2 · 已定稿', grad: 'linear-gradient(135deg,#dce5e8,#96b0c0)', y: 390 },
  { title: '异常态：积分不足', sub: 'v1 · 待评审', warn: true, grad: 'linear-gradient(135deg,#fbe9e0,#f0c0a0)', y: 460 },
  { title: '建议新建：网络异常 Toast', sub: 'AI 检测到 §3 缺少对应原型', ai: true, y: 520 },
  { title: '兑换成功页', sub: 'v2 · 已定稿', grad: 'linear-gradient(135deg,#e2e0dc,#b8b3a8)', y: 530 },
]

export default function S05LinkView() {
  const [filter, setFilter] = useState('全部')

  return (
    <section className="section" id="s05">
      <div className="sec-head">
        <div>
          <div className="sec-num">05 / 核心创新</div>
          <h2 className="sec-title">PRD ↔ 原型 · 双轨链路视图</h2>
        </div>
        <div className="sec-tags">
          <span className="tag accent">P0</span>
          <span className="tag ai">novel</span>
          <span className="tag">关联</span>
        </div>
      </div>
      <p className="sec-desc">
        把 PRD 的章节大纲铺在左轨，把对应原型页面铺在右轨，<strong>用细线连接两边的功能点</strong>。一条线代表一处「文档说了 → 原型实现了」的契约。线变红了，说明一边动了、契约失衡，AI 会建议同步修复。
      </p>

      <div className="screen">
        <Chrome url="workbench.app/p/loyalty/links" tabs={[{ label: '关联视图' }]} />

        <div style={{ background: 'var(--bg)', padding: '24px 32px', minHeight: 700 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 22 }}>会员积分系统 · 契约图</h3>
            <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>14 条关联 · <span style={{ color: 'var(--danger)' }}>2 条失衡</span> · <span style={{ color: 'var(--ai)' }}>3 条 AI 建议</span></span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>显示</span>
              <div style={{ display: 'inline-flex', background: 'var(--bg-2)', border: '1px solid var(--line)', borderRadius: 5, padding: 2 }}>
                {['全部', '失衡', '未关联'].map(f => (
                  <button key={f} onClick={() => setFilter(f)} style={{ fontSize: 11.5, padding: '3px 8px', background: filter === f ? 'var(--surface)' : 'transparent', color: filter === f ? 'var(--ink)' : 'var(--ink-3)', border: 'none', borderRadius: 3, boxShadow: filter === f ? 'var(--shadow-1)' : undefined, cursor: 'pointer' }}>{f}</button>
                ))}
              </div>
              <button className="btn"><IcoRotate size={13} color="currentColor" />AI 自动建议关联</button>
            </div>
          </div>

          {/* Dual track */}
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 280px 1fr', gap: 0, minHeight: 580 }}>
            {/* Left: PRD nodes */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
                PRD · 会员积分系统设计 v3
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {prdNodes.map(n => (
                  <div key={n.id} style={{
                    background: 'var(--surface)',
                    border: `1px solid ${n.accent ? 'var(--accent)' : n.warn ? 'var(--warn)' : n.danger ? 'var(--danger)' : 'var(--line)'}`,
                    borderStyle: n.warn ? 'dashed' : 'solid',
                    boxShadow: n.accent ? '0 0 0 3px var(--accent-soft)' : undefined,
                    borderRadius: 8, padding: '10px 12px',
                  }}>
                    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: n.accent ? 'var(--accent)' : n.warn ? 'var(--warn)' : n.danger ? 'var(--danger)' : 'var(--ink-4)' }}>{n.num} · {n.title}</div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginTop: 2 }}>{n.sub}</div>
                    <div style={{ fontSize: 11.5, color: n.danger ? 'var(--danger)' : n.warn ? 'var(--warn)' : n.accent ? 'var(--ok)' : 'var(--ink-3)', marginTop: 4 }}>{n.info}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center SVG lines */}
            <div style={{ position: 'relative' }}>
              <svg viewBox="0 0 280 580" preserveAspectRatio="none" style={{ width: '100%', height: '100%', minHeight: 580 }}>
                <defs>
                  <marker id="dot-ok2" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6"><circle cx="3" cy="3" r="2.5" fill="#2f7a4d"/></marker>
                  <marker id="dot-bad2" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6"><circle cx="3" cy="3" r="2.5" fill="#b22e2e"/></marker>
                  <marker id="dot-ai2" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6"><circle cx="3" cy="3" r="2.5" fill="#5b3df5"/></marker>
                  <marker id="dot-warn2" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6"><circle cx="3" cy="3" r="2.5" fill="#b46a00"/></marker>
                </defs>
                <path d="M0,40 C100,40 180,60 280,60" stroke="#2f7a4d" strokeWidth="1.5" fill="none" markerStart="url(#dot-ok2)" markerEnd="url(#dot-ok2)" opacity="0.7"/>
                <path d="M0,120 C120,120 160,160 280,160" stroke="#d54a17" strokeWidth="2" fill="none" markerStart="url(#dot-bad2)" markerEnd="url(#dot-bad2)" opacity="0.95"/>
                <text x="140" y="138" fontSize="10" fontFamily="JetBrains Mono" fill="#d54a17" textAnchor="middle">5 条规则</text>
                <path d="M0,200 C100,200 180,240 280,240" stroke="#b22e2e" strokeWidth="2" strokeDasharray="5 4" fill="none" markerStart="url(#dot-bad2)" markerEnd="url(#dot-bad2)"/>
                <text x="140" y="218" fontSize="10" fontFamily="JetBrains Mono" fill="#b22e2e" textAnchor="middle">⚠ 失衡</text>
                <path d="M0,210 C100,250 180,300 280,310" stroke="#2f7a4d" strokeWidth="1.5" fill="none" markerStart="url(#dot-ok2)" markerEnd="url(#dot-ok2)" opacity="0.6"/>
                <path d="M0,290 C120,290 160,380 280,390" stroke="#2f7a4d" strokeWidth="1.5" fill="none" markerStart="url(#dot-ok2)" markerEnd="url(#dot-ok2)" opacity="0.7"/>
                <path d="M0,380 C100,400 180,440 280,460" stroke="#b46a00" strokeWidth="1.5" strokeDasharray="3 3" fill="none" markerStart="url(#dot-warn2)" markerEnd="url(#dot-warn2)"/>
                <path d="M0,400 C120,420 160,500 280,520" stroke="#5b3df5" strokeWidth="1.5" strokeDasharray="2 4" fill="none" markerStart="url(#dot-ai2)" markerEnd="url(#dot-ai2)"/>
                <text x="140" y="465" fontSize="10" fontFamily="JetBrains Mono" fill="#5b3df5" textAnchor="middle">✦ AI 建议</text>
                <path d="M0,490 C100,500 180,520 280,530" stroke="#2f7a4d" strokeWidth="1" fill="none" markerStart="url(#dot-ok2)" markerEnd="url(#dot-ok2)" opacity="0.5"/>
              </svg>
            </div>

            {/* Right: Prototype nodes */}
            <div>
              <div style={{ fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ai)', display: 'inline-block' }} />
                原型 · Web · 14 张
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {protoNodes.slice(0, 7).map((n, i) => (
                  <div key={i} style={{
                    background: n.ai ? 'var(--bg-2)' : 'var(--surface)',
                    border: `1px ${n.ai ? 'dashed var(--ai)' : n.danger ? 'solid var(--accent)' : 'solid var(--line)'}`,
                    boxShadow: n.danger ? '0 0 0 3px var(--accent-soft)' : undefined,
                    borderRadius: 8, padding: '10px 12px', display: 'flex', gap: 10, alignItems: 'center',
                  }}>
                    {n.ai ? (
                      <div style={{ width: 46, height: 32, background: 'var(--ai-soft)', borderRadius: 4, flex: 'none', display: 'grid', placeItems: 'center', color: 'var(--ai)', fontSize: 14 }}>✦</div>
                    ) : (
                      <div style={{ width: 46, height: 32, background: n.grad, borderRadius: 4, flex: 'none' }} />
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: n.ai ? 'var(--ai)' : undefined }}>{n.title}</div>
                      <div style={{ fontSize: 11, color: n.danger ? 'var(--danger)' : n.warn ? 'var(--warn)' : n.ai ? 'var(--ink-3)' : 'var(--ink-3)' }}>{n.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Imbalance alert */}
          <div style={{ marginTop: 24, background: 'var(--surface)', border: '1px solid var(--danger)', borderLeft: '3px solid var(--danger)', borderRadius: 'var(--r-md)', padding: '14px 18px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--danger-soft)', color: 'var(--danger)', display: 'grid', placeItems: 'center', flex: 'none', fontSize: 14, fontWeight: 700 }}>!</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 4 }}>检测到 1 处失衡</div>
              <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                PRD §2.2 在 14:02 加入了「单笔上限 5000 分」规则，但原型「积分兑换页」未呈现上限提示。AI 已生成 2 个修复方案。
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn">忽略</button>
              <button className="btn primary">查看修复方案 →</button>
            </div>
          </div>
        </div>
      </div>

      <p style={{ marginTop: 14, fontSize: 12.5, color: 'var(--ink-3)' }}>
        <strong style={{ color: 'var(--ink)' }}>为什么这个有用 ·</strong>{' '}
        传统方式下，PRD 与原型的关联藏在文档里的「见图 X」。这里把它做成<em>可视化的契约</em>——一眼看出哪边欠债。AI 在两边持续扫描，谁动了就提示对面同步。
      </p>
    </section>
  )
}
