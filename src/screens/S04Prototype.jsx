import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import { IcoArrowUp } from '../components/Icons'

export default function S04Prototype() {
  const [selectedLayer, setSelectedLayer] = useState('btn-confirm')

  return (
    <section className="section" id="s04">
      <div className="sec-head">
        <div>
          <div className="sec-num">04 / 原型编辑</div>
          <h2 className="sec-title">选中按钮，AI 就懂你在说哪个</h2>
        </div>
        <div className="sec-tags">
          <span className="tag accent">P0</span>
          <span className="tag ai">元素级上下文</span>
        </div>
      </div>
      <p className="sec-desc">原型图里点中「确认兑换」按钮，AI 知道这是 §2.2 流程里的关键节点；它能解释、能改样式、能生成 PRD 里对应的校验规则——所有改动都带版本记录。</p>

      <div className="screen">
        <Chrome
          url="workbench.app/p/loyalty/proto/redeem-page"
          tabs={[{ label: 'PRD', muted: true }, { label: '原型 · 积分兑换页' }]}
        />

        <div className="ws with-right">
          {/* Left: Layer panel */}
          <aside className="ws-left">
            <div className="ws-brand"><div className="brand-mark">禾</div>积分兑换页</div>
            <div style={{ padding: '12px 8px' }}>
              <div className="ws-nav-h">页面</div>
              {[
                { id: 'main', label: '积分兑换页 · 主页', active: true },
                { id: 'modal', label: '兑换确认弹窗' },
                { id: 'success', label: '兑换成功页' },
                { id: 'empty', label: '异常态：积分不足', accent: true },
              ].map(p => (
                <a key={p.id} style={{
                  display: 'flex', gap: 8, padding: '5px 8px', borderRadius: 5, fontSize: 12.5,
                  background: p.active ? 'var(--ink)' : p.accent ? 'var(--accent-soft)' : 'transparent',
                  color: p.active ? '#fff' : p.accent ? 'var(--accent-ink)' : 'var(--ink-2)',
                  cursor: 'pointer',
                }}>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    {p.accent ? <><circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 1"/></> : <rect x="2" y="3" width="12" height="9" rx="1"/>}
                  </svg>
                  {p.label}
                </a>
              ))}
            </div>

            <div style={{ padding: '12px 8px', borderTop: '1px solid var(--line)', flex: 1 }}>
              <div className="ws-nav-h">图层 · 已选中 1</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-3)' }}>
                <div style={{ padding: '3px 8px' }}>▾ Frame · 1280×800</div>
                <div style={{ padding: '3px 8px 3px 22px' }}>▾ Header</div>
                <div style={{ padding: '3px 8px 3px 22px' }}>▾ Hero</div>
                <div style={{ padding: '3px 8px 3px 22px' }}>▾ Goods Grid</div>
                <div style={{ padding: '3px 8px 3px 38px' }}>Card · 智能音箱</div>
                <div
                  onClick={() => setSelectedLayer(selectedLayer === 'btn-confirm' ? null : 'btn-confirm')}
                  style={{
                    padding: '3px 8px 3px 38px',
                    background: selectedLayer === 'btn-confirm' ? 'var(--ai-soft)' : 'transparent',
                    color: selectedLayer === 'btn-confirm' ? 'var(--ai)' : 'inherit',
                    borderRadius: 4, margin: '2px 4px', fontWeight: 500, cursor: 'pointer',
                  }}
                >
                  ⌖ Btn · 确认兑换
                </div>
                <div style={{ padding: '3px 8px 3px 22px' }}>▸ Footer</div>
              </div>
            </div>
          </aside>

          {/* Center: Canvas */}
          <main className="ws-main grid-bg" style={{ backgroundColor: 'var(--bg-2)' }}>
            <div className="ws-topbar">
              <div className="crumb"><span>原型</span><span className="sep">/</span><b>积分兑换页</b></div>
              <span className="badge-state st-tofix" style={{ marginLeft: 12 }}>待修改</span>
              <span className="tag" style={{ fontFamily: 'var(--font-mono)' }}>v4 · 草稿</span>
              <div className="right">
                <div className="seg">
                  {['桌面 Web', '移动', '线框'].map((t, i) => (
                    <button key={t} className={i === 0 ? 'on' : ''}>{t}</button>
                  ))}
                </div>
                <button className="btn">预览</button>
                <button className="btn primary">流转评审</button>
              </div>
            </div>

            <div style={{ flex: 1, padding: 36, overflow: 'hidden', position: 'relative' }}>
              {/* Mock prototype card */}
              <div style={{ margin: '0 auto', maxWidth: 720, background: 'var(--surface)', borderRadius: 10, boxShadow: 'var(--shadow-2)', overflow: 'hidden', position: 'relative' }}>
                <div style={{ background: '#f4f4f2', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <i style={{ width: 9, height: 9, borderRadius: '50%', background: '#fc615d', display: 'block' }} />
                    <i style={{ width: 9, height: 9, borderRadius: '50%', background: '#fdbc40', display: 'block' }} />
                    <i style={{ width: 9, height: 9, borderRadius: '50%', background: '#34c84a', display: 'block' }} />
                  </div>
                  <div style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 5, padding: '3px 10px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-4)' }}>shop.example.com/redeem</div>
                </div>

                <div style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 18, borderBottom: '1px solid var(--line)' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 18 }}>禾市</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', display: 'flex', gap: 14 }}>
                    <span>商城</span><span>积分专区</span><span>会员中心</span>
                  </div>
                  <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--ink-3)' }}>
                    <span>积分 <strong style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>2,480</strong></span>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--bg-2)' }} />
                  </div>
                </div>

                <div style={{ padding: '22px 24px 14px' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 600, lineHeight: 1.2 }}>用积分兑换好物</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>每月新增 30+ 商品，库存有限</div>
                </div>

                <div style={{ padding: '4px 24px 24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  <ProductCard title="智能音箱 mini" pts="2,000" stock={12} grad="linear-gradient(135deg,#e9e5dc,#cfc8b9)" />
                  <ProductCard title="无线充电板" pts="1,200" stock={41} grad="linear-gradient(135deg,#dde6e0,#b5c8bd)" />
                  <ProductCard
                    title="真无线耳机" pts="3,500" stock={3}
                    grad="linear-gradient(135deg,#e8dcdc,#c89a9a)"
                    selected={selectedLayer === 'btn-confirm'}
                    onSelect={() => setSelectedLayer(selectedLayer === 'btn-confirm' ? null : 'btn-confirm')}
                  />
                </div>
              </div>

              {/* Floating AI toolbar */}
              {selectedLayer === 'btn-confirm' && (
                <div style={{ position: 'absolute', right: 80, top: 240, width: 230, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', boxShadow: 'var(--shadow-2)', padding: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 6px', fontSize: 11, color: 'var(--ai)', fontWeight: 500 }}>
                    <span>✦ AI · Btn「确认兑换」</span>
                    <span style={{ marginLeft: 'auto', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>esc</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)', padding: '4px 6px 8px', borderBottom: '1px solid var(--line)' }}>
                    主按钮 · 关联 PRD §2.2「积分兑换流程」
                  </div>
                  <div style={{ paddingTop: 6, display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {[
                      { icon: '↻', label: '改成主按钮样式' },
                      { icon: '+', label: '加二次确认弹窗' },
                      { icon: '?', label: '应该有哪些校验？' },
                      { icon: '↑', label: '同步到 PRD 校验规则' },
                    ].map(a => (
                      <button key={a.label} style={{ textAlign: 'left', padding: '5px 8px', background: 'transparent', border: 'none', borderRadius: 5, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-2)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <span style={{ color: 'var(--ai)', fontFamily: 'var(--font-mono)', fontSize: 10 }}>{a.icon}</span>
                        {a.label}
                      </button>
                    ))}
                    <div style={{ borderTop: '1px solid var(--line)', margin: '4px 0' }} />
                    <div style={{ fontSize: 11, color: 'var(--ink-4)', padding: '4px 6px 0' }}>或继续与 AI 多轮 →</div>
                  </div>
                </div>
              )}
            </div>
          </main>

          {/* Right: Properties + AI chat */}
          <aside style={{ background: 'var(--surface)', borderLeft: '1px solid var(--line)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--ai-soft)', color: 'var(--ai)', padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 500 }}>
                ✦ 元素 AI
              </span>
              <span style={{ fontSize: 11, color: 'var(--ink-4)', marginLeft: 'auto' }}>Btn / Primary</span>
            </div>

            <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line)', fontSize: 12 }}>
              {[
                { label: '类型', value: 'Button · Primary', mono: true },
                { label: '位置', value: 'Goods Grid › Card #3', mono: true },
                { label: '关联 PRD', value: '§2.2 兑换流程 ↗', accent: true },
                { label: '状态', value: '默认 / 禁用 / 加载中' },
                { label: '校验', value: '2 条 · 待补', warn: true },
              ].map(p => (
                <div key={p.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', color: 'var(--ink-3)' }}>
                  <span>{p.label}</span>
                  <span style={{ color: p.accent ? 'var(--accent)' : p.warn ? 'var(--warn)' : 'var(--ink)', fontFamily: p.mono ? 'var(--font-mono)' : undefined }}>{p.value}</span>
                </div>
              ))}
            </div>

            <div style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 12, overflow: 'auto' }}>
              <div className="msg-row">
                <div className="avatar user">我</div>
                <div className="msg-bubble">
                  这个按钮点击后应该有哪些校验？
                  <div className="meta">已绑定上下文：<span className="ctx-chip"><span className="badge elem">元</span>Btn 确认兑换</span></div>
                </div>
              </div>
              <div className="msg-row">
                <div className="avatar ai">✦</div>
                <div className="msg-bubble">
                  基于 PRD §2.2 与现有兑换业务，建议 <strong>4 条校验</strong>：
                  <div className="ai-card">
                    <div className="ai-card-h"><strong>校验规则建议</strong> <span className="right">前端 + 后端</span></div>
                    <div className="ai-card-body">
                      <ol>
                        <li>积分余额 ≥ 商品所需积分（前端 + 后端）</li>
                        <li>当日兑换数 &lt; 3（后端）</li>
                        <li>商品库存 &gt; 0 时才可点（前端禁用 + 后端兜底）</li>
                        <li>账户非冻结状态（后端）</li>
                      </ol>
                    </div>
                    <div className="ai-card-actions">
                      <button className="primary">写入 PRD §2.2</button>
                      <button>同步到原型禁用态</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="ws-ai-input">
              <div className="ai-textbox">
                <div className="placeholder">围绕选中元素继续提问…</div>
                <div className="ai-textbox-bar">
                  <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>已选中 1 个元素</span>
                  <button className="ai-send" style={{ marginLeft: 'auto' }}><IcoArrowUp /></button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ title, pts, stock, grad, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      style={{
        border: selected ? '2px solid var(--ai)' : '1px solid var(--line)',
        borderRadius: 8, overflow: 'hidden',
        boxShadow: selected ? '0 0 0 4px var(--ai-soft)' : undefined,
        position: 'relative', cursor: onSelect ? 'pointer' : undefined,
      }}
    >
      {selected && (
        <span style={{ position: 'absolute', top: -9, left: 8, background: 'var(--ai)', color: '#fff', padding: '1px 6px', borderRadius: 3, fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 500, zIndex: 2 }}>⌖ 已选中</span>
      )}
      <div style={{ height: 84, background: grad, position: 'relative' }}>
        {title === '智能音箱 mini' && (
          <span style={{ position: 'absolute', top: 6, left: 6, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 3, padding: '1px 5px', fontSize: 10, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>缺图</span>
        )}
      </div>
      <div style={{ padding: '8px 10px' }}>
        <div style={{ fontSize: 12, lineHeight: 1.3 }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 4, marginBottom: selected ? 6 : 0 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>{pts} 分</span>
          <span style={{ fontSize: 10, color: 'var(--ink-4)' }}>库存 {stock}</span>
        </div>
        {selected && (
          <button style={{ width: '100%', background: 'var(--accent)', color: '#fff', border: 'none', padding: '6px 0', borderRadius: 4, fontSize: 11.5, fontWeight: 500, cursor: 'pointer' }}>确认兑换</button>
        )}
      </div>
    </div>
  )
}
