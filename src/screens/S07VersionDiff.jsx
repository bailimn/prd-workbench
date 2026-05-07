import { useState } from 'react'
import { Chrome } from '../components/Chrome'

const versions = [
  { id: 'v1', label: 'v1', sub: '3 周前', x: '5%', muted: true },
  { id: 'v2', label: 'v2', sub: 'v2 · 评审稿', x: '25%', accent: true },
  { id: 'ai', label: '✦', sub: 'AI 批量改写', x: '50%', ai: true },
  { id: 'mid', label: '·', sub: '5 天前', x: '65%', muted: true },
  { id: 'v3', label: 'v3', sub: 'v3 · 当前', x: '90%', accent: true },
]

export default function S07VersionDiff() {
  const [fromVer, setFromVer] = useState('v2')
  const [toVer, setToVer] = useState('v3')

  return (
    <section className="section" id="s07">
      <div className="sec-head">
        <div>
          <div className="sec-num">07 / 版本</div>
          <h2 className="sec-title">两个版本，并排比对</h2>
        </div>
        <div className="sec-tags">
          <span className="tag">P1</span>
          <span className="tag">PRD + 原型 同时</span>
        </div>
      </div>
      <p className="sec-desc">PRD 和原型共用同一个版本时间线。任意两个时间点可以并排比对，左右各显示当时的文档与对应原型——「文档变成这样的同时，原型变成了那样」。</p>

      <div className="screen">
        <Chrome
          url="workbench.app/p/loyalty/version/diff?from=v2&to=v3"
          tabs={[{ label: `版本对比 · ${fromVer} ↔ ${toVer}` }]}
        />

        <div style={{ padding: 0 }}>
          {/* Timeline */}
          <div style={{ padding: '16px 28px', borderBottom: '1px solid var(--line)', background: 'var(--bg)' }}>
            <div style={{ fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>版本时间线 · 会员积分系统</div>
            <div style={{ position: 'relative', height: 60 }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 29, height: 2, background: 'var(--line)' }} />
              {fromVer !== toVer && (
                <div style={{
                  position: 'absolute',
                  left: versions.find(v => v.id === fromVer)?.x ?? '25%',
                  right: `calc(100% - ${versions.find(v => v.id === toVer)?.x ?? '90%'})`,
                  top: 25, height: 10,
                  background: 'var(--accent-soft)', borderRadius: 5, zIndex: 0,
                }} />
              )}
              {versions.map(v => (
                <div key={v.id} style={{ position: 'absolute', left: v.x }}>
                  <div
                    onClick={() => {
                      if (v.muted) return
                      if (fromVer === v.id) { setFromVer(toVer); setToVer(v.id) }
                      else { setToVer(v.id) }
                    }}
                    style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: v.ai ? 'var(--ai-soft)' : v.muted ? 'var(--bg-2)' : 'var(--surface)',
                      border: `2px solid ${v.ai ? 'var(--ai)' : v.accent ? 'var(--accent)' : 'var(--line)'}`,
                      display: 'grid', placeItems: 'center', fontSize: 10,
                      fontFamily: 'var(--font-mono)',
                      color: v.ai ? 'var(--ai)' : v.accent ? 'var(--accent)' : 'var(--ink-3)',
                      fontWeight: 600, cursor: v.muted ? 'default' : 'pointer',
                      position: 'relative', zIndex: 1,
                      transform: 'translateX(-50%)',
                      top: 18,
                      boxShadow: (v.id === fromVer || v.id === toVer) ? '0 0 0 3px var(--accent-soft)' : undefined,
                    }}
                  >
                    {v.label}
                  </div>
                  <div style={{ position: 'absolute', top: 44, fontSize: 11, color: v.ai ? 'var(--ai)' : v.accent ? 'var(--accent)' : 'var(--ink-4)', whiteSpace: 'nowrap', transform: 'translateX(-30%)', fontWeight: v.accent ? 500 : undefined }}>
                    {v.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side-by-side diff */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 480 }}>
            <div style={{ borderRight: '1px solid var(--line)', padding: '20px 24px', background: 'var(--bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span className="tag" style={{ fontFamily: 'var(--font-mono)', background: 'var(--accent-soft)', color: 'var(--accent-ink)', borderColor: 'transparent' }}>{fromVer} · 评审稿</span>
                <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>8 天前 · 林禾</span>
              </div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8, padding: '18px 22px', marginBottom: 14 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>§2.1</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600, marginBottom: 8 }}>积分获取规则</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14, lineHeight: 1.7 }}>
                  用户在完成订单后，<span style={{ background: '#fbe2e0', padding: '0 2px' }}>按订单总金额获得积分</span>，1 元等于 1 分。
                </div>
              </div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '10px 14px', fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>关联原型 · 积分兑换页 v3</div>
                <div style={{ padding: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  <div style={{ height: 42, background: 'linear-gradient(135deg,#e9e5dc,#cfc8b9)', borderRadius: 3 }} />
                  <div style={{ height: 42, background: 'linear-gradient(135deg,#dde6e0,#b5c8bd)', borderRadius: 3 }} />
                  <div style={{ height: 42, background: 'linear-gradient(135deg,#e8dcdc,#c89a9a)', borderRadius: 3 }} />
                </div>
                <div style={{ padding: '10px 14px', fontSize: 12, color: 'var(--ink-3)' }}>无积分上限提示</div>
              </div>
            </div>

            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span className="tag" style={{ fontFamily: 'var(--font-mono)', background: 'var(--ok-soft)', color: 'var(--ok)', borderColor: 'transparent' }}>{toVer} · 当前</span>
                <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>14:02 · 林禾 · ✦ AI 协助</span>
              </div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8, padding: '18px 22px', marginBottom: 14 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>§2.1</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600, marginBottom: 8 }}>积分获取规则</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14, lineHeight: 1.7 }}>
                  用户在完成订单后，<span style={{ background: '#e3f1e8', padding: '0 2px' }}>按订单实付金额获得积分（含运费不计）</span>，1 元等于 1 分；<span style={{ background: '#e3f1e8', padding: '0 2px' }}>单笔上限 5000 分，超出走人工审批</span>。
                </div>
              </div>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--danger)', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '10px 14px', fontSize: 11, color: 'var(--danger)', fontFamily: 'var(--font-mono)', background: 'var(--danger-soft)', borderBottom: '1px solid var(--danger)' }}>关联原型 · 积分兑换页 v4 · ⚠ 需同步</div>
                <div style={{ padding: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  <div style={{ height: 42, background: 'linear-gradient(135deg,#e9e5dc,#cfc8b9)', borderRadius: 3 }} />
                  <div style={{ height: 42, background: 'linear-gradient(135deg,#dde6e0,#b5c8bd)', borderRadius: 3 }} />
                  <div style={{ height: 42, background: 'linear-gradient(135deg,#e8dcdc,#c89a9a)', borderRadius: 3 }} />
                </div>
                <div style={{ padding: '10px 14px', fontSize: 12, color: 'var(--danger)' }}>原型未呈现「单笔上限 5000」提示</div>
              </div>
            </div>
          </div>

          {/* Change summary */}
          <div style={{ padding: '16px 28px', borderTop: '1px solid var(--line)', background: 'linear-gradient(180deg, #fbfaff 0%, var(--surface) 100%)', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <span style={{ background: 'var(--ai-soft)', color: 'var(--ai)', padding: '3px 10px', borderRadius: 4, fontSize: 11, fontWeight: 500, flex: 'none' }}>✦ AI 总结此次变更</span>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>
              v2 → v3 共修改 <strong>3 处规则</strong>：明确实付金额口径、加入单笔上限、补充冻结期处理。<strong>原型「积分兑换页」需要更新 1 处</strong>（上限提示）。其他 PRD 章节未受影响。
            </p>
            <button className="btn">回滚到 v2</button>
            <button className="btn primary">同步到原型</button>
          </div>
        </div>
      </div>
    </section>
  )
}
