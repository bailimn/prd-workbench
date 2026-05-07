import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import { IcoArrowUp } from '../components/Icons'

export default function S02NewPRD() {
  const [answered, setAnswered] = useState(false)

  return (
    <section className="section" id="s02">
      <div className="sec-head">
        <div>
          <div className="sec-num">02 / 起点</div>
          <h2 className="sec-title">从一句话开始，AI 生成 PRD</h2>
        </div>
        <div className="sec-tags">
          <span className="tag accent">P0</span>
          <span className="tag ai">从想法生成</span>
        </div>
      </div>
      <p className="sec-desc">
        新建文档时不直接给一个空白页。我们给一个对话窗，配 4 张「写在卡片上」的常见起点，降低空白页焦虑。AI 边问边生成大纲，用户随时介入。
      </p>

      <div className="screen">
        <Chrome
          url="workbench.app/p/loyalty/prd/new"
          tabs={[{ label: '新建 PRD' }]}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 640 }}>
          {/* Left: AI conversation */}
          <div style={{ borderRight: '1px solid var(--line)', padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: 18, background: 'var(--bg)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div className="brand-mark" style={{ width: 28, height: 28, borderRadius: 8, fontSize: 15 }}>禾</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>AI 产品经理 · 张三</div>
                <div style={{ fontSize: 12, color: 'var(--ink-4)' }}>协助你把想法整理成 PRD</div>
              </div>
            </div>

            <div className="msg-row">
              <div className="avatar ai">✦</div>
              <div className="msg-bubble">
                想做点什么？可以说一两句业务背景，也可以丢给我一段聊天记录或会议纪要。
              </div>
            </div>

            <div className="msg-row">
              <div className="avatar user">我</div>
              <div className="msg-bubble" style={{ background: 'var(--surface)', border: '1px solid var(--line)', padding: '10px 12px', borderRadius: 'var(--r-md)' }}>
                想做一个会员积分系统。复购率最近从 22% 掉到 15%，需要给老用户一点回头的理由。预算不大，2 周上线 v1。
              </div>
            </div>

            <div className="msg-row">
              <div className="avatar ai">✦</div>
              <div className="msg-bubble">
                收到。我整理出 3 个关键问题先和你对齐——
                <div className="ai-card" style={{ marginTop: 8 }}>
                  <div className="ai-card-h"><span className="lbl">需要确认</span> <strong>3 个关键问题</strong></div>
                  <div className="ai-card-body">
                    <ol>
                      <li>积分获取：仅订单消费，还是含签到、评价等行为？</li>
                      <li>兑换品类：实物、券、还是会员特权？</li>
                      <li>有效期：永久 / 自然年清零 / 滚动 12 个月？</li>
                    </ol>
                  </div>
                  <div className="ai-card-actions">
                    <button onClick={() => setAnswered(false)}>逐个回答</button>
                    <button className="primary" onClick={() => setAnswered(true)}>让 AI 先按经验默认值生成</button>
                  </div>
                </div>
              </div>
            </div>

            {answered && (
              <div className="msg-row">
                <div className="avatar ai">✦</div>
                <div className="msg-bubble" style={{ color: 'var(--ai)' }}>
                  好的，我按行业惯例默认值起草大纲，你可以随时调整任何章节…
                </div>
              </div>
            )}

            {!answered && (
              <div className="msg-row" style={{ opacity: 0.6 }}>
                <div className="avatar ai">✦</div>
                <div className="msg-bubble" style={{ fontStyle: 'italic', color: 'var(--ink-4)' }}>正在生成 PRD 大纲…</div>
              </div>
            )}

            <div style={{ marginTop: 'auto' }}>
              <div className="ai-textbox">
                <div className="placeholder">回答 AI 的问题，或继续描述…</div>
                <div className="ai-textbox-bar">
                  <span style={{ fontSize: 11, color: 'var(--ink-4)', marginLeft: 'auto' }}>⌘↵ 发送</span>
                  <button className="ai-send"><IcoArrowUp /></button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Outline preview + templates */}
          <div style={{ padding: '32px 40px' }}>
            <div style={{ fontSize: 12, letterSpacing: '0.06em', color: 'var(--ink-4)', textTransform: 'uppercase', marginBottom: 12 }}>实时大纲预览 · AI 边聊边写</div>
            <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '22px 28px', background: 'var(--surface)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-4)', marginBottom: 6 }}>PRD-LOY-2026-003 · 草稿</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 600, lineHeight: 1.2, marginBottom: 18 }}>会员积分系统设计</div>
              <div style={{ fontSize: 13, lineHeight: 2 }}>
                <div><span style={{ color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>1 ·</span> 背景与目标 <span style={{ color: 'var(--ok)', fontSize: 11 }}>✓ 已生成</span></div>
                <div><span style={{ color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>2 ·</span> 功能需求 <span style={{ color: 'var(--ok)', fontSize: 11 }}>✓ 已生成</span></div>
                <div style={{ paddingLeft: 20, color: 'var(--ink-3)' }}>
                  <div>2.1 积分获取规则</div>
                  <div>2.2 积分兑换流程</div>
                  <div>2.3 积分查询页</div>
                </div>
                <div><span style={{ color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>3 ·</span> 异常场景 <span style={{ color: 'var(--ai)', fontSize: 11 }}>✦ 生成中…</span></div>
                <div style={{ opacity: 0.4 }}><span style={{ color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>4 ·</span> 验收标准</div>
                <div style={{ opacity: 0.4 }}><span style={{ color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>5 ·</span> 数据指标</div>
              </div>

              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--line)', display: 'flex', gap: 8 }}>
                <button className="btn primary">打开编辑器</button>
                <button className="btn">同时生成原型</button>
                <button className="btn ghost">取消并回首页</button>
              </div>
            </div>

            <div style={{ fontSize: 12, letterSpacing: '0.06em', color: 'var(--ink-4)', textTransform: 'uppercase', margin: '28px 0 12px' }}>或从模板开始</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { title: '空白文档', desc: '从零开始' },
                { title: '从聊天记录', desc: '粘贴对话，AI 抽取需求' },
                { title: '会议纪要', desc: '录音 / 文本' },
                { title: '仿写已有 PRD', desc: '引用项目里的范例' },
              ].map(t => (
                <div key={t.title} className="empty-art" style={{ height: 64, flexDirection: 'column', gap: 2, padding: 10, cursor: 'pointer' }}>
                  <b style={{ color: 'var(--ink)', fontSize: 13 }}>{t.title}</b>
                  <span>{t.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
