import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import { IcoCheck } from '../components/Icons'

export default function S08Review() {
  const [comments, setComments] = useState([
    { id: 1, author: '陈', color: '#3949ab', name: '陈一航', time: '11:23 · 阻塞', anchor: '钉在 · §2.1 第 2 句', text: '「按订单实付金额」需要明确：使用券抵扣后的金额算不算？这块业务上有过争议，建议补充一条明确的规则。', quote: '"用户在完成订单后，按订单实付金额获得积分..."', state: 'st-tofix', stateLabel: '待修改', resolved: false },
    { id: 2, author: '王', color: '#0369a1', name: '王不悔', time: '10:48', anchor: '钉在 · 原型「确认兑换」按钮', text: '这个按钮在禁用态没有 hover 提示。用户可能不知道为什么点不了。要不补一个 tooltip？', state: 'st-pending', stateLabel: '待确认', resolved: false },
    { id: 3, author: '陈', color: '#3949ab', name: '陈一航', time: '昨天 · 已解决', anchor: '钉在 · v2 → v3 差异', text: 'v3 把「订单总金额」改成「实付金额」是有意为之吗？', state: 'st-final', stateLabel: '已解决', resolved: true },
  ])

  const [aiAccepted, setAiAccepted] = useState(false)

  const resolve = (id) => {
    setComments(c => c.map(x => x.id === id ? { ...x, resolved: true, state: 'st-final', stateLabel: '已解决' } : x))
  }

  return (
    <section className="section" id="s08">
      <div className="sec-head">
        <div>
          <div className="sec-num">08 / 评审</div>
          <h2 className="sec-title">评论可以钉在文字、按钮或一处差异上</h2>
        </div>
        <div className="sec-tags">
          <span className="tag">P1</span>
          <span className="tag">协作</span>
        </div>
      </div>
      <p className="sec-desc">评论锚点不止针对一段文字。可以钉在原型某个按钮、某次版本差异、AI 的某条建议——评审被组织成一份可勾选的清单。</p>

      <div className="screen">
        <Chrome url="workbench.app/p/loyalty/review/r-031" tabs={[{ label: '评审 · 会员积分系统' }]} />

        <div style={{ padding: '24px 32px' }}>
          {/* Review header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>REVIEW · R-031</div>
              <h3 style={{ margin: '2px 0', fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600 }}>v3 评审 · 会员积分系统</h3>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>林禾 发起 · 2 位评审人 · 截止明天 18:00</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
              <div className="avatar-stack">
                <div className="a" style={{ background: '#3949ab' }}>陈</div>
                <div className="a" style={{ background: '#0369a1' }}>王</div>
              </div>
              <button className="btn">导出评审纪要</button>
              <button className="btn primary">完成评审</button>
            </div>
          </div>

          {/* Progress + summary */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16, marginBottom: 22 }}>
            <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '14px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 600 }}>7<span style={{ color: 'var(--ink-3)', fontSize: 14, fontFamily: 'var(--font-sans)', fontWeight: 400 }}> / 12</span></div>
                <div style={{ flex: 1 }}>
                  <div style={{ height: 6, background: 'var(--bg-2)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: '58%', height: '100%', background: 'var(--ok)' }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>已解决 7 · 待处理 3 · 阻塞 2</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>阻塞项需在评审完成前处理</div>
            </div>
            <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '14px 18px', background: 'linear-gradient(180deg, #fbfaff 0%, var(--surface) 100%)' }}>
              <div style={{ fontSize: 11, color: 'var(--ai)', marginBottom: 6 }}>✦ AI 评审摘要</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: 'var(--ink-2)' }}>主要争议在「积分有效期」与「单笔上限」两点。建议先开 15 分钟会同步，再合并其余 8 条小修改。</p>
            </div>
          </div>

          {/* Comment list */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
            {comments.map(c => (
              <div key={c.id} style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '14px 18px', display: 'grid', gridTemplateColumns: '28px 1fr auto', gap: 12, opacity: c.resolved ? 0.65 : undefined }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: c.color, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600 }}>{c.author}</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 13 }}>{c.name}</strong>
                    <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>{c.time}</span>
                    <span style={{ fontSize: 11, background: 'var(--bg-2)', color: 'var(--ink-3)', padding: '1px 6px', borderRadius: 3 }}>{c.anchor}</span>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: 13, lineHeight: 1.6, textDecoration: c.resolved ? 'line-through' : undefined }}>{c.text}</p>
                  {c.quote && !c.resolved && (
                    <div style={{ background: 'var(--bg-2)', borderRadius: 6, padding: '8px 10px', fontSize: 12, color: 'var(--ink-2)', borderLeft: '3px solid var(--accent)', fontFamily: 'var(--font-serif)' }}>
                      {c.quote}
                    </div>
                  )}
                  {!c.resolved && (
                    <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                      <button className="btn" onClick={() => resolve(c.id)}><IcoCheck />解决</button>
                      <button className="btn">回复</button>
                      {c.id === 1 && <button className="btn ghost"><span style={{ color: 'var(--ai)' }}>✦</span> 让 AI 起草修订</button>}
                    </div>
                  )}
                </div>
                <span className={`badge-state ${c.state}`} style={{ alignSelf: 'flex-start' }}>{c.stateLabel}</span>
              </div>
            ))}

            {/* AI review suggestion */}
            {!aiAccepted && (
              <div style={{ border: '1px dashed var(--ai)', borderRadius: 'var(--r-md)', padding: '14px 18px', display: 'grid', gridTemplateColumns: '28px 1fr auto', gap: 12, background: 'linear-gradient(180deg, #fbfaff 0%, var(--surface) 100%)' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#11110f', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 13 }}>✦</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <strong style={{ fontSize: 13, color: 'var(--ai)' }}>AI 评审建议</strong>
                    <span style={{ fontSize: 11, color: 'var(--ink-4)' }}>检测到一致性问题</span>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: 13, lineHeight: 1.6 }}>PRD §2.1 提到「单笔上限 5000 分」，但<strong>验收标准 §4 中未包含上限相关测试用例</strong>。建议补一条验收标准。</p>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn primary" onClick={() => setAiAccepted(true)}>采纳 · 自动写入 §4</button>
                    <button className="btn" onClick={() => setAiAccepted(true)}>忽略</button>
                  </div>
                </div>
                <span style={{ alignSelf: 'flex-start', background: 'var(--ai)', color: '#fff', padding: '2px 8px', borderRadius: 999, fontSize: 11 }}>AI</span>
              </div>
            )}

            {aiAccepted && (
              <div style={{ border: '1px solid var(--ok)', borderRadius: 'var(--r-md)', padding: '14px 18px', background: 'var(--ok-soft)', fontSize: 13, color: 'var(--ok)', display: 'flex', gap: 8, alignItems: 'center' }}>
                <IcoCheck size={14} /> AI 建议已采纳，已自动写入 §4 验收标准
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
