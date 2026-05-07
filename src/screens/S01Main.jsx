import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import {
  IcoFile, IcoFolder, IcoProto, IcoLink, IcoClock, IcoComment,
  IcoPlus, IcoArrowUp, IcoAttach, IcoLines, IcoPreview,
} from '../components/Icons'

export default function S01Main() {
  const [activeTab, setActiveTab] = useState('PRD')
  const [selectedText, setSelectedText] = useState(false)
  const [activeNav, setActiveNav] = useState('prd')

  return (
    <section className="section" id="s01">
      <div className="sec-head">
        <div>
          <div className="sec-num">01 / 主界面</div>
          <h2 className="sec-title">AI 对话 + PRD 双栏编辑器</h2>
        </div>
        <div className="sec-tags">
          <span className="tag accent">P0</span>
          <span className="tag">主屏</span>
          <span className="tag ai">AI 多轮</span>
        </div>
      </div>
      <p className="sec-desc">
        左侧 AI 始终在场，右侧是 PRD 编辑区。AI 不是一个临时弹出的小框，而是工作的另一半——所有上下文（当前文档、选中段落、关联原型）都自动喂给它。
      </p>

      <div className="screen">
        <Chrome
          url="workbench.app/p/loyalty/prd/v3"
          tabs={[
            { label: '会员积分系统 · PRD' },
            { label: '原型 · 积分兑换页', muted: true },
          ]}
        />

        <div className="ws">
          {/* Left AI Sidebar */}
          <aside className="ws-left">
            <div className="ws-brand">
              <div className="brand-mark">禾</div>
              <span>工作台</span>
              <span className="proj">会员积分</span>
            </div>

            <nav className="ws-nav">
              <div className="ws-nav-h">项目</div>
              <a onClick={() => setActiveNav('space')} className={activeNav === 'space' ? 'active' : ''}>
                <IcoFolder />项目空间
              </a>
              <a onClick={() => setActiveNav('prd')} className={activeNav === 'prd' ? 'active' : ''}>
                <IcoFile />PRD 文档<span className="count">7</span>
              </a>
              <a onClick={() => setActiveNav('proto')} className={activeNav === 'proto' ? 'active' : ''}>
                <IcoProto />原型图<span className="count">14</span>
              </a>
              <a onClick={() => setActiveNav('link')} className={activeNav === 'link' ? 'active' : ''}>
                <IcoLink />关联视图
              </a>
              <a onClick={() => setActiveNav('version')} className={activeNav === 'version' ? 'active' : ''}>
                <IcoClock />版本历史<span className="count">28</span>
              </a>
              <a onClick={() => setActiveNav('review')} className={activeNav === 'review' ? 'active' : ''}>
                <IcoComment />评审与评论<span className="count">5</span>
              </a>
            </nav>

            {/* AI Chat */}
            <div className="ws-ai">
              <div className="ws-ai-h">
                <span className="pill">AI · Haiku 4.5</span>
                <div className="actions">
                  <button title="新建会话"><IcoPlus size={14} /></button>
                  <button title="历史"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 1"/></svg></button>
                </div>
              </div>

              <div className="ws-ai-stream">
                <div className="msg-row">
                  <div className="avatar user">我</div>
                  <div className="msg-bubble">
                    帮我把<span className="ctx-chip"><span className="badge prd">P</span>2.1 积分获取规则</span>这一节扩写得更专业，并补充<strong>边界条件</strong>和验收标准。
                    <div className="meta">14:02 · 包含 1 处文档锚点</div>
                  </div>
                </div>

                <div className="msg-row">
                  <div className="avatar ai">✦</div>
                  <div className="msg-bubble">
                    好的。我已经基于 <strong>2.1 积分获取规则</strong> 重写为 5 条原子规则，并补充了「跨日订单归属」「退款回收」两类边界条件。是否替换原文？
                    <div className="ai-card">
                      <div className="ai-card-h">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="var(--ai)" strokeWidth={1.5}><path d="M3 2h7l3 3v9H3z"/><path d="M5 8h6M5 10h6"/></svg>
                        <span className="lbl">建议替换</span>
                        <strong>2.1 积分获取规则</strong>
                        <span className="right">+12 -4</span>
                      </div>
                      <div className="ai-card-body">
                        <ul>
                          <li>R1 · 实付订单按 1 元 = 1 分发放，含运费不计</li>
                          <li>R2 · 退款触发 T+1 回收，已兑换不冲销</li>
                          <li>R3 · 跨日订单归属下单日，与发货日解耦</li>
                          <li>R4 · 单笔上限 5000 分，超出走人工审批</li>
                          <li>R5 · 异常：账户冻结期不发放，解冻后补发</li>
                        </ul>
                      </div>
                      <div className="ai-card-actions">
                        <button className="primary">替换原文</button>
                        <button>插入到光标处</button>
                        <button>查看 diff</button>
                      </div>
                    </div>
                    <div className="meta">14:02 · 引用：积分系统设计规范 v2</div>
                  </div>
                </div>
              </div>

              <div className="ws-ai-input">
                <div className="ai-ctx-row">
                  <span className="ctx-chip"><span className="badge prd">P</span>当前 PRD · v3</span>
                  <span className="ctx-chip"><span className="badge proto">原</span>积分兑换页</span>
                </div>
                <div className="ai-textbox">
                  <div className="placeholder">基于上下文继续提问，或输入 / 调出指令…</div>
                  <div className="ai-textbox-bar">
                    <button className="ai-icon-btn" title="附加文档"><IcoAttach /></button>
                    <button className="ai-icon-btn" title="选择上下文"><IcoLines /></button>
                    <button className="ai-icon-btn" title="生成原型"><IcoPreview /></button>
                    <button className="ai-send" title="发送"><IcoArrowUp /></button>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="ws-main">
            <div className="ws-topbar">
              <div className="crumb">
                <span>会员积分</span><span className="sep">/</span>
                <span>PRD</span><span className="sep">/</span>
                <b>会员积分系统设计</b>
              </div>
              <span className="badge-state st-review" style={{ marginLeft: 12 }}>待评审</span>
              <span className="tag" style={{ fontFamily: 'var(--font-mono)' }}>v3 · 草稿</span>
              <div className="right">
                <div className="seg">
                  {['PRD', '大纲', '关联'].map(t => (
                    <button key={t} className={activeTab === t ? 'on' : ''} onClick={() => setActiveTab(t)}>{t}</button>
                  ))}
                </div>
                <div className="avatar-stack">
                  <div className="a" style={{ background: '#d54a17' }}>林</div>
                  <div className="a" style={{ background: '#3949ab' }}>陈</div>
                  <div className="a" style={{ background: '#0369a1' }}>王</div>
                </div>
                <button className="btn"><IcoComment />5</button>
                <button className="btn primary">提交评审</button>
              </div>
            </div>

            <div style={{ padding: '36px 64px', maxWidth: 760, margin: '0 auto', width: '100%' }}>
              <div className="prd-prose">
                <div style={{ color: 'var(--ink-4)', fontSize: 12, fontFamily: 'var(--font-mono)', marginBottom: 6 }}>PRD-LOY-2026-003</div>
                <h3 style={{ fontSize: 32, lineHeight: 1.15, margin: '4px 0 16px' }}>会员积分系统设计</h3>
                <p style={{ color: 'var(--ink-3)', fontSize: 14, marginBottom: 24 }}>
                  负责人 林禾 · 迭代周期 2 周 · 目标用户 已注册会员
                </p>

                <h2>1 · 背景与目标</h2>
                <p>
                  当前会员体系仅有等级，没有可消费的积分资产。目标是建立一套
                  <span className="anchor" onClick={() => setSelectedText(true)}>闭环的积分获取与兑换机制</span>，
                  让用户产生持续回访的动机。本期上线获取、兑换、查询三大模块。
                </p>

                <h2>2 · 功能需求</h2>
                <h3 style={{ fontSize: 20 }}>2.1 积分获取规则</h3>
                <p>
                  <span
                    className={selectedText ? 'selected' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedText(!selectedText)}
                  >
                    用户在完成订单后，按订单实付金额获得积分，1 元等于 1 分；积分实时到账，订单退款时积分将按比例回收。
                  </span>
                </p>
                {selectedText && (
                  <p style={{ color: 'var(--ink-3)', fontSize: 13, fontFamily: 'var(--font-sans)', display: 'flex', gap: 10, marginTop: -2, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ color: 'var(--ai)', fontSize: 12 }}>✦ AI · 已选中 38 字</span>
                    <span style={{ color: 'var(--ink-4)' }}>·</span>
                    <button className="btn ghost" style={{ padding: '2px 8px', fontSize: 12 }}>改写</button>
                    <button className="btn ghost" style={{ padding: '2px 8px', fontSize: 12 }}>扩写</button>
                    <button className="btn ghost" style={{ padding: '2px 8px', fontSize: 12 }}>补充边界</button>
                    <button className="btn ghost" style={{ padding: '2px 8px', fontSize: 12 }}>生成原型</button>
                  </p>
                )}

                <h3 style={{ fontSize: 20 }}>2.2 积分兑换流程</h3>
                <p>
                  用户在<span className="linked">积分兑换页</span>选择心仪商品，提交兑换申请，进入待审核状态；运营审核通过后，由仓储发货，用户在物流页查看进度。
                </p>
                <ul>
                  <li>每日单账号兑换上限 3 单</li>
                  <li>积分不足时禁止提交，禁用<span className="linked">「确认兑换」按钮</span></li>
                  <li>异常：兑换失败时积分原路退回</li>
                </ul>

                <h2>3 · 异常场景</h2>
                <p style={{ color: 'var(--ink-4)', fontStyle: 'italic' }}>（AI 正在补全此节…）</p>
              </div>
            </div>
          </main>
        </div>
      </div>

      <p style={{ marginTop: 14, fontSize: 12.5, color: 'var(--ink-3)' }}>
        <strong style={{ color: 'var(--ink)' }}>关键设计点 ·</strong>{' '}
        选中文字时，文字下方<em>就地</em>出现 AI 快捷动作，不打断阅读节奏；同时左侧 AI 侧栏自动把这段文字加入上下文芯片栏。
        带下划虚线的<span className="linked" style={{ cursor: 'default' }}>链接</span>是与原型图的双向锚点。
      </p>
    </section>
  )
}
