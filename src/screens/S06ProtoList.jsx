import { useState } from 'react'
import { Chrome } from '../components/Chrome'
import { IcoSearch, IcoPlus } from '../components/Icons'

const statuses = [
  { label: '全部 · 14', key: 'all', dark: true },
  { label: '草稿 · 3', key: 'st-draft' },
  { label: 'AI 生成中 · 1', key: 'st-gen' },
  { label: '待确认 · 2', key: 'st-pending' },
  { label: '待评审 · 2', key: 'st-review' },
  { label: '已评审 · 1', key: 'st-reviewed' },
  { label: '待修改 · 2', key: 'st-tofix' },
  { label: '已定稿 · 2', key: 'st-final' },
  { label: '已废弃 · 1', key: 'st-archived' },
]

const rows = [
  { grad: 'linear-gradient(135deg,#e9e5dc,#cfc8b9)', name: '主页 / Hero', meta: '· Web · 1280×800', prd: '§1 · 背景与目标', state: 'st-final', stateLabel: '已定稿', ver: 'v2', time: '2 天前 · 林', comments: 3 },
  { grad: 'linear-gradient(135deg,#dde6e0,#b5c8bd)', name: '积分兑换页', meta: '· Web · 4 状态', warn: true, prd: '§2.2 · 积分兑换流程', state: 'st-tofix', stateLabel: '待修改', ver: 'v4', time: '11:38 · 陈', comments: 5 },
  { grad: 'linear-gradient(135deg,#e0d8e8,#a896c0)', name: '兑换确认弹窗', meta: '· Modal', prd: '§2.2 · 积分兑换流程', state: 'st-review', stateLabel: '待评审', ver: 'v1', time: '昨天 · 林', comments: 2 },
  { grad: 'linear-gradient(135deg,#fbe9e0,#f0c0a0)', name: '异常态：积分不足', meta: '· Toast + 灰态', prd: '§3 · 异常场景', state: 'st-pending', stateLabel: '待确认', ver: 'v1', time: '11:02 · ✦ AI', comments: 0 },
  { grad: 'linear-gradient(135deg,#dce5e8,#96b0c0)', name: '积分查询页', meta: '· 移动端', prd: '§2.3 · 积分查询页', state: 'st-final', stateLabel: '已定稿', ver: 'v2', time: '3 天前 · 王', comments: 7 },
  { ai: true, name: '网络异常 Toast', meta: '· AI 草稿', prd: '未关联', prdGray: true, state: 'st-gen', stateLabel: 'AI 生成中', ver: 'v0', time: '刚刚 · ✦', comments: 0 },
  { grad: 'linear-gradient(135deg,#d8d6d2,#a8a6a0)', name: '兑换页 · 旧版（金币方案）', strike: true, prd: '—', prdGray: true, state: 'st-archived', stateLabel: '已废弃', ver: 'v1', time: '3 周前', comments: 12, faded: true },
]

export default function S06ProtoList() {
  const [activeStatus, setActiveStatus] = useState('all')
  const [activeView, setActiveView] = useState('表格')

  return (
    <section className="section" id="s06">
      <div className="sec-head">
        <div>
          <div className="sec-num">06 / 原型管理</div>
          <h2 className="sec-title">所有状态原型，一表掌握</h2>
        </div>
        <div className="sec-tags">
          <span className="tag">P0</span>
          <span className="tag">8 状态</span>
        </div>
      </div>
      <p className="sec-desc">列表视图，按状态、所属 PRD、版本筛选；右侧抽屉直接看缩略与历史。状态可拖拽流转，像看板一样。</p>

      <div className="screen">
        <Chrome url="workbench.app/p/loyalty/proto" tabs={[{ label: '原型 · 全部' }]} />

        <div style={{ padding: '22px 28px' }}>
          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 600 }}>原型图</h3>
            <span style={{ fontSize: 12, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>14 项</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="搜索原型 / 关联 PRD…" style={{ width: 220, padding: '5px 10px 5px 28px', border: '1px solid var(--line)', borderRadius: 5, fontSize: 12, outline: 'none' }} />
                <span style={{ position: 'absolute', left: 8, top: 7, pointerEvents: 'none' }}><IcoSearch /></span>
              </div>
              <div style={{ display: 'inline-flex', background: 'var(--bg-2)', border: '1px solid var(--line)', borderRadius: 5, padding: 2 }}>
                {['表格', '看板', '画廊'].map(v => (
                  <button key={v} onClick={() => setActiveView(v)} style={{ fontSize: 11.5, padding: '3px 10px', background: activeView === v ? 'var(--surface)' : 'transparent', color: activeView === v ? 'var(--ink)' : 'var(--ink-3)', border: 'none', borderRadius: 3, cursor: 'pointer' }}>{v}</button>
                ))}
              </div>
              <button className="btn primary"><IcoPlus size={12} />新建原型</button>
            </div>
          </div>

          {/* Status filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {statuses.map(s => (
              <span
                key={s.key}
                onClick={() => setActiveStatus(s.key)}
                style={{
                  cursor: 'pointer',
                  background: activeStatus === s.key ? (s.dark ? 'var(--ink)' : undefined) : (s.dark ? 'var(--bg-2)' : undefined),
                  color: activeStatus === s.key && s.dark ? '#fff' : undefined,
                  padding: '3px 10px',
                  borderRadius: 4,
                  fontSize: 11,
                }}
                className={s.dark ? undefined : `badge-state ${s.key}`}
              >
                {s.label}
              </span>
            ))}
          </div>

          {/* Table */}
          <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '36px 2fr 1.4fr 110px 70px 1fr 90px 36px', padding: '9px 14px', background: 'var(--bg-2)', fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.04em', textTransform: 'uppercase', borderBottom: '1px solid var(--line)' }}>
              <span /><span>原型名称</span><span>关联 PRD</span><span>状态</span><span>版本</span><span>更新</span><span>评论</span><span />
            </div>
            <div style={{ fontSize: 13 }}>
              {rows.map((r, i) => (
                <div key={i} className="ws-row" style={{ display: 'grid', gridTemplateColumns: '36px 2fr 1.4fr 110px 70px 1fr 90px 36px', padding: '11px 14px', alignItems: 'center', borderBottom: i < rows.length - 1 ? '1px solid var(--line)' : undefined, opacity: r.faded ? 0.55 : undefined, background: r.warn ? 'rgba(213,74,23,0.03)' : undefined }}>
                  {r.ai ? (
                    <div style={{ width: 24, height: 24, borderRadius: 4, background: 'var(--ai-soft)', display: 'grid', placeItems: 'center', color: 'var(--ai)', fontSize: 14 }}>✦</div>
                  ) : (
                    <div style={{ width: 24, height: 24, borderRadius: 4, background: r.grad }} />
                  )}
                  <span>
                    <strong style={{ textDecoration: r.strike ? 'line-through' : undefined }}>{r.name}</strong>{' '}
                    <span style={{ color: 'var(--ink-4)', fontSize: 12 }}>{r.meta}</span>
                    {r.warn && <span style={{ color: 'var(--danger)', fontSize: 11 }}> ⚠ 与 PRD 失衡</span>}
                  </span>
                  <span style={{ color: r.prdGray ? 'var(--ink-4)' : 'var(--accent)' }}>{r.prd}</span>
                  <span><span className={`badge-state ${r.state}`}>{r.stateLabel}</span></span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: r.faded ? 'var(--ink-4)' : 'var(--ink-3)' }}>{r.ver}</span>
                  <span style={{ color: r.faded ? 'var(--ink-4)' : 'var(--ink-3)' }}>{r.time}</span>
                  <span style={{ color: r.faded ? 'var(--ink-4)' : 'var(--ink-3)' }}>{r.comments}</span>
                  <span style={{ color: 'var(--ink-4)', cursor: 'pointer' }}>⋯</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
