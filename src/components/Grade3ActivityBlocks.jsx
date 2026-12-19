import React from 'react'
import Editable from './Editable'
import { evalExpr } from '../lib/math'
import { roundSgk } from '../lib/grade3Vol2'
import { AreaGridSvg } from './Grade3Visualizers'

const fmtSp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

/* ============================================================================
 * 0. BẢNG CẤU TẠO SỐ 4–5 CHỮ SỐ (ĐẾN 100 000) — Khối sư phạm #4
 * ============================================================================ */
export function PlaceValueBlock({ b, upd, show, lineArt }) {
  const rows = b.rows || [
    { num: '42815', hide: 'read', read: 'Bốn mươi hai nghìn tám trăm mười lăm' },
    { num: '60530', hide: 'num', read: 'Sáu mươi nghìn năm trăm ba mươi' },
    { num: '9407', hide: 'digits', read: 'Chín nghìn bốn trăm linh bảy' },
  ]
  const setRow = (i, patch) => upd((x) => ({ ...x, rows: rows.map((r, j) => (j === i ? { ...r, ...patch } : r)) }))
  const pad5 = (s) => {
    const clean = String(s || '').replace(/\D/g, '').slice(0, 5)
    const arr = clean.split('')
    while (arr.length < 5) arr.unshift('')
    return arr
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-center text-[0.88em]" style={{ border: '1.5px solid #1f2937' }}>
        <thead>
          <tr style={{ background: lineArt ? '#ffffff' : 'var(--soft)' }}>
            {['Chục nghìn', 'Nghìn', 'Trăm', 'Chục', 'Đơn vị', 'Viết số', 'Đọc số'].map((h) => (
              <th key={h} className="border border-slate-800 px-1.5 py-1 font-extrabold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const d = pad5(r.num)
            return (
              <tr key={i}>
                {d.map((ch, ci) => (
                  <td key={ci} className="border border-slate-800 px-1 py-1 font-bold">
                    {r.hide === 'digits' ? (show ? <span className="ans">{ch || '0'}</span> : '?') : (ch || '')}
                  </td>
                ))}
                <td className="border border-slate-800 px-1.5 py-1 font-extrabold">
                  {r.hide === 'num' ? (
                    show ? <span className="ans">{fmtSp(r.num)}</span> : '?'
                  ) : (
                    <Editable value={fmtSp(r.num)} onCommit={(v) => setRow(i, { num: v.replace(/\D/g, '') || '1000' })} />
                  )}
                </td>
                <td className="border border-slate-800 px-2 py-1 text-left font-semibold">
                  {r.hide === 'read' ? (
                    show ? <Editable value={r.read} onCommit={(v) => setRow(i, { read: v })} className="ans" /> : '………………………………'
                  ) : (
                    <Editable value={r.read} onCommit={(v) => setRow(i, { read: v })} />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ============================================================================
 * 1. GIẢI MÃ MẬT THƯ / TÊN DI TÍCH VIỆT NAM
 * ============================================================================ */
export function CipherBlock({ b, setItem, show, lineArt }) {
  const items = b.items || [
    { letter: 'H', expr: '120 × 3' },
    { letter: 'Ạ', expr: '450 − 180' },
    { letter: 'L', expr: '84 : 4' },
    { letter: 'O', expr: '25 × 4' },
    { letter: 'N', expr: '630 : 7' },
    { letter: 'G', expr: '150 + 250' },
  ]
  const vals = items.map((it) => ({ ...it, val: evalExpr(it.expr) ?? '?' }))
  return (
    <div className="flex flex-col gap-[0.65em]">
      <div className="grid grid-cols-3 gap-[0.6em]">
        {vals.map((it, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border border-slate-700 px-2 py-1"
            style={{ background: lineArt ? '#fff' : 'var(--soft)' }}
          >
            <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-800 bg-white font-head font-extrabold">
              <Editable value={it.letter} onCommit={(v) => setItem(i, { letter: v.slice(0, 2) })} />
            </span>
            <span className="mx-1 font-bold">
              <Editable value={it.expr} onCommit={(v) => setItem(i, { expr: v })} /> =
            </span>
            <span className="box !h-[1.6em] !min-w-[2.4em]">{show && <span className="ans">{it.val}</span>}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
        <span className="mr-1 font-head font-extrabold" style={{ color: 'var(--accent)' }}>Từ khóa:</span>
        {vals.map((it, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="box !h-[1.8em] !min-w-[2em] font-head font-extrabold">{show && <span className="ans">{it.letter}</span>}</span>
            <span className="mt-0.5 text-[0.75em] font-extrabold text-slate-600">{it.val}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * 2. CỖ MÁY LÀM TRÒN SỐ (SVG)
 * ============================================================================ */
export function RoundMachineBlock({ b, setItem, show, lineArt }) {
  const items = b.items || [
    { input: 3468, unit: 100, label: 'Làm tròn đến hàng trăm' },
    { input: 47250, unit: 1000, label: 'Làm tròn đến hàng nghìn' },
  ]
  return (
    <div className="grid grid-cols-2 gap-[0.8em]">
      {items.map((it, i) => {
        const res = roundSgk(Number(it.input) || 0, Number(it.unit) || 100)
        return (
          <div key={i} className="flex flex-col items-center">
            <svg viewBox="0 0 280 96" className="w-full" aria-label="Cỗ máy làm tròn số">
              {/* Cửa vào */}
              <rect x="4" y="28" width="70" height="38" rx="8" fill={lineArt ? '#fff' : '#dbeafe'} stroke="#000" strokeWidth="2" />
              <text x="39" y="51" textAnchor="middle" fontSize={String(it.input).length >= 6 ? '9.5' : '13'} fontWeight="800" fill="#000">{fmtSp(it.input)}</text>
              <line x1="74" y1="47" x2="92" y2="47" stroke="#000" strokeWidth="2.4" />
              <polygon points="96,47 88,42 88,52" fill="#000" />
              {/* Thân máy */}
              <rect x="96" y="14" width="88" height="66" rx="12" fill={lineArt ? '#fff' : '#fef3c7'} stroke="#000" strokeWidth="2.4" />
              <text x="140" y="39" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#000">CỖ MÁY</text>
              <text x="140" y="54" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={lineArt ? '#000' : '#b45309'}>{it.label}</text>
              {/* Cửa ra */}
              <line x1="184" y1="47" x2="202" y2="47" stroke="#000" strokeWidth="2.4" />
              <polygon points="206,47 198,42 198,52" fill="#000" />
              <rect x="206" y="28" width="70" height="38" rx="8" fill="#fff" stroke="#000" strokeWidth="2" />
              <text x="241" y="51" textAnchor="middle" fontSize={String(res).length >= 6 ? '9.5' : '13'} fontWeight="800" fill={show ? '#e11d48' : '#94a3b8'}>
                {show ? fmtSp(res) : '?'}
              </text>
            </svg>
            <div className="no-print flex items-center gap-1 text-[10px]">
              <input type="number" value={it.input} onChange={(e) => setItem(i, { input: Number(e.target.value) })} className="w-16 rounded border border-slate-300 px-1 py-0.5" />
              <select
                value={it.unit}
                onChange={(e) => {
                  const u = Number(e.target.value)
                  const lb = u === 10 ? 'Làm tròn hàng chục' : u === 100 ? 'Làm tròn hàng trăm' : u === 1000 ? 'Làm tròn hàng nghìn' : u === 10000 ? 'Làm tròn chục nghìn' : 'Làm tròn trăm nghìn'
                  setItem(i, { unit: u, label: lb })
                }}
                className="rounded border border-slate-300 px-1 py-0.5"
              >
                <option value={10}>Hàng chục</option>
                <option value={100}>Hàng trăm</option>
                <option value={1000}>Hàng nghìn</option>
                <option value={10000}>Chục nghìn</option>
                <option value={100000}>Trăm nghìn</option>
              </select>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 3. VÒNG QUAY / BÁNH RĂNG BẢNG NHÂN – CHIA (6, 7, 8, 9)
 * ============================================================================ */
export function MulWheelBlock({ b, setItem, show, lineArt }) {
  const wheels = b.items || [
    { op: '×', factor: 7, nums: [3, 5, 6, 8, 9, 4] },
    { op: ':', factor: 8, nums: [24, 40, 56, 72, 64, 32] },
  ]
  return (
    <div className="grid grid-cols-2 gap-[1em]">
      {wheels.map((w, wi) => {
        const nums = w.nums || [3, 5, 6, 8, 9, 4]
        const n = nums.length
        return (
          <div key={wi} className="flex flex-col items-center">
            <svg viewBox="0 0 210 210" className="h-[168px] w-[168px]" aria-label={`Vòng quay ${w.op} ${w.factor}`}>
              {nums.map((val, idx) => {
                const a = (idx * 2 * Math.PI) / n - Math.PI / 2
                const x1 = 105 + 32 * Math.cos(a), y1 = 105 + 32 * Math.sin(a)
                const x2 = 105 + 62 * Math.cos(a), y2 = 105 + 62 * Math.sin(a)
                const x3 = 105 + 84 * Math.cos(a), y3 = 105 + 84 * Math.sin(a)
                const res = w.op === ':' ? Math.round((val / w.factor) * 100) / 100 : val * w.factor
                return (
                  <g key={idx}>
                    <line x1={x1} y1={y1} x2={x3} y2={y3} stroke="#000" strokeWidth="1.8" />
                    <circle cx={x2 - 8 * Math.cos(a)} cy={y2 - 8 * Math.sin(a)} r="13" fill={lineArt ? '#fff' : '#dbeafe'} stroke="#000" strokeWidth="1.6" />
                    <text x={x2 - 8 * Math.cos(a)} y={y2 - 8 * Math.sin(a) + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#000">{val}</text>
                    <circle cx={x3} cy={y3} r="15" fill="#fff" stroke="#000" strokeWidth="1.8" />
                    <text x={x3} y={y3 + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={show ? '#e11d48' : '#94a3b8'}>
                      {show ? res : '?'}
                    </text>
                  </g>
                )
              })}
              <circle cx="105" cy="105" r="28" fill={lineArt ? '#fff' : '#fef08a'} stroke="#000" strokeWidth="2.4" />
              <text x="105" y="111" textAnchor="middle" fontSize="17" fontWeight="800" fill="#000">{w.op} {w.factor}</text>
            </svg>
            <div className="no-print flex items-center gap-1 text-[11px]">
              <button type="button" onClick={() => setItem(wi, { op: w.op === '×' ? ':' : '×', nums: w.op === '×' ? [2, 4, 5, 7, 8, 9].map((k) => k * w.factor) : [3, 5, 6, 8, 9, 4] })} className="cursor-pointer rounded border border-slate-200 px-1.5 py-0.5 font-bold">
                Đổi × / :
              </button>
              {[6, 7, 8, 9].map((f) => (
                <button key={f} type="button" onClick={() => setItem(wi, { factor: f, nums: w.op === ':' ? [2, 4, 5, 7, 8, 9].map((k) => k * f) : [3, 5, 6, 8, 9, 4] })}
                  className={`cursor-pointer rounded border px-1.5 py-0.5 font-bold ${w.factor === f ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 4. TAM GIÁC TÍCH SỐ & THÁP CỘNG/NHÂN 4 TẦNG
 * ============================================================================ */
export function PyramidBlock({ b, upd, show, lineArt }) {
  const mode = b.mode || 'pyramid' // 'pyramid' | 'triangle'
  const base = b.base || [12, 18, 15, 25]
  const r2 = [base[0] + base[1], base[1] + base[2], base[2] + base[3]]
  const r3 = [r2[0] + r2[1], r2[1] + r2[2]]
  const top = r3[0] + r3[1]

  const tri = b.tri || [4, 6, 5] // 3 đỉnh -> 3 cạnh bằng tích 2 đỉnh kề
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="no-print flex gap-1.5 text-[11px]">
        <button type="button" onClick={() => upd((x) => ({ ...x, mode: 'pyramid' }))} className={`cursor-pointer rounded border px-2 py-0.5 font-bold ${mode === 'pyramid' ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>Tháp cộng 4 tầng</button>
        <button type="button" onClick={() => upd((x) => ({ ...x, mode: 'triangle' }))} className={`cursor-pointer rounded border px-2 py-0.5 font-bold ${mode === 'triangle' ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>Tam giác tích 3 đỉnh</button>
      </div>
      {mode === 'pyramid' ? (
        <div className="flex flex-col items-center gap-1">
          {[[{ v: top, hide: true }], r3.map((v, i) => ({ v, hide: i === 1 })), r2.map((v, i) => ({ v, hide: i !== 1 })), base.map((v) => ({ v, hide: false }))].map((row, ri) => (
            <div key={ri} className="flex gap-1.5">
              {row.map((cell, ci) => (
                <div
                  key={ci}
                  className="flex h-9 w-16 items-center justify-center rounded-lg border-2 border-slate-800 font-head font-extrabold"
                  style={{ background: cell.hide ? '#ffffff' : (lineArt ? '#ffffff' : 'var(--soft)') }}
                >
                  {cell.hide ? (show ? <span className="ans">{cell.v}</span> : '?') : cell.v}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 240 165" className="h-[150px] w-[220px]" aria-label="Tam giác tích số">
          <polygon points="120,24 44,140 196,140" fill="none" stroke="#000" strokeWidth="2.4" />
          {/* 3 đỉnh */}
          {[[120, 24, tri[0]], [44, 140, tri[1]], [196, 140, tri[2]]].map(([cx, cy, v], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="19" fill={lineArt ? '#fff' : '#dbeafe'} stroke="#000" strokeWidth="2.2" />
              <text x={cx} y={cy + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#000">{v}</text>
            </g>
          ))}
          {/* 3 trung điểm cạnh = tích 2 đỉnh kề */}
          {[[82, 82, tri[0] * tri[1]], [158, 82, tri[0] * tri[2]], [120, 140, tri[1] * tri[2]]].map(([cx, cy, v], i) => (
            <g key={`m${i}`}>
              <rect x={cx - 18} y={cy - 14} width="36" height="28" rx="6" fill="#fff" stroke="#000" strokeWidth="2" />
              <text x={cx} y={cy + 5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={show ? '#e11d48' : '#94a3b8'}>
                {show ? v : '?'}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  )
}

/* ============================================================================
 * 5. MÊ CUNG SỐ LA MÃ / BIỂU THỨC
 * ============================================================================ */
export function RomanMazeBlock({ b, show, lineArt }) {
  const steps = b.steps || [
    { q: 'I', ok: true }, { q: 'IV', ok: true }, { q: 'VI', ok: false },
    { q: 'IX', ok: true }, { q: 'XI', ok: false }, { q: 'XIV', ok: true },
    { q: 'XV', ok: false }, { q: 'XIX', ok: true }, { q: 'XX', ok: true },
  ]
  return (
    <div className="grid grid-cols-3 gap-2">
      {steps.map((st, i) => (
        <div
          key={i}
          className="flex h-11 items-center justify-center rounded-xl border-2 font-head text-[1.05em] font-extrabold"
          style={{
            borderColor: show && st.ok ? '#e11d48' : '#1f2937',
            background: show && st.ok ? (lineArt ? '#f1f5f9' : '#ffe4e6') : '#ffffff',
            color: show && st.ok ? '#e11d48' : '#0f172a',
          }}
        >
          {st.q} {show && st.ok ? '✓' : ''}
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
 * 6. ĐƯỜNG ĐUA GẤP – GIẢM LIÊN HOÀN (4 CHẶNG)
 * ============================================================================ */
export function RaceChainBlock({ b, upd, show, lineArt }) {
  const start = Number(b.start) || 12
  const hops = b.hops || [
    { label: 'gấp 4 lần', op: 'mul', val: 4 },
    { label: 'giảm 2 lần', op: 'div', val: 2 },
    { label: 'thêm 16', op: 'add', val: 16 },
    { label: 'giảm 4 lần', op: 'div', val: 4 },
  ]
  let cur = start
  const results = hops.map((h) => {
    if (h.op === 'mul') cur = cur * h.val
    else if (h.op === 'div') cur = Math.round((cur / h.val) * 100) / 100
    else if (h.op === 'add') cur = cur + h.val
    else cur = cur - h.val
    return cur
  })
  return (
    <div className="flex flex-wrap items-center justify-between gap-1.5">
      <div className="flex h-11 min-w-[3em] items-center justify-center rounded-full border-2 border-slate-900 px-2 font-head font-extrabold" style={{ background: lineArt ? '#fff' : '#dbeafe' }}>
        <Editable value={String(start)} onCommit={(v) => upd((x) => ({ ...x, start: Number(v) || 12 }))} />
      </div>
      {hops.map((h, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center">
            <span className="rounded-full border border-slate-400 px-2 py-0.5 text-[0.75em] font-extrabold" style={{ background: lineArt ? '#fff' : '#fef3c7' }}>{h.label}</span>
            <span className="font-extrabold leading-none">───▶</span>
          </div>
          <div className="flex h-11 min-w-[3.2em] items-center justify-center rounded-xl border-2 border-slate-900 bg-white px-2 font-head font-extrabold">
            {show ? <span className="ans">{results[i]}</span> : '?'}
          </div>
        </React.Fragment>
      ))}
    </div>
  )
}

/* ============================================================================
 * 7. THỬ THÁCH CẮT – GHÉP & SO SÁNH DIỆN TÍCH
 * ============================================================================ */
export function AreaCompareBlock({ b, show, lineArt }) {
  const left = b.left || { shape: 'L', w: 5, h: 4, cutW: 2, cutH: 2 } // area = 16
  const right = b.right || { shape: 'rect', w: 4, h: 4 } // area = 16
  const areaOf = (s) => (s.shape === 'L' ? s.w * s.h - s.cutW * s.cutH : s.w * s.h)
  const aL = areaOf(left), aR = areaOf(right)
  const sym = aL > aR ? '>' : aL < aR ? '<' : '='
  return (
    <div className="grid items-center gap-2" style={{ gridTemplateColumns: '1fr auto 1fr' }}>
      <div className="flex flex-col items-center">
        <div className="h-[135px] w-full"><AreaGridSvg p={left} lineArt={lineArt} show={show} /></div>
        <span className="text-[0.82em] font-bold">Hình A</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="text-[0.75em] font-extrabold text-slate-500">So sánh S</span>
        <span className="box box-sym !h-[2.2em] !w-[2.2em]">{show && <span className="ans">{sym}</span>}</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="h-[135px] w-full"><AreaGridSvg p={right} lineArt={lineArt} show={show} /></div>
        <span className="text-[0.82em] font-bold">Hình B</span>
      </div>
    </div>
  )
}

/* ============================================================================
 * 8. QUẦY HÀNG SIÊU THỊ MINI (TIỀN VIỆT NAM)
 * ============================================================================ */
export function MiniMarketBlock({ b, setItem, upd, show, lineArt }) {
  const items = b.items || [
    { name: 'Quyển truyện tranh', price: 18000 },
    { name: 'Hộp bút màu 12 cây', price: 24000 },
    { name: 'Chiếc thước ê ke', price: 8000 },
  ]
  const paid = Number(b.paid) || 100000
  const total = items.reduce((s, it) => s + (Number(it.price) || 0), 0)
  const change = Math.max(0, paid - total)
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-3 gap-2">
        {items.map((it, i) => (
          <div key={i} className="flex flex-col items-center rounded-xl border-2 border-slate-800 p-2 text-center" style={{ background: lineArt ? '#fff' : 'var(--soft)' }}>
            <div className="font-bold"><Editable value={it.name} onCommit={(v) => setItem(i, { name: v })} /></div>
            <div className="mt-1 rounded-full border border-slate-800 bg-white px-2.5 py-0.5 font-head font-extrabold text-rose-700" style={{ color: lineArt ? '#000' : undefined }}>
              <Editable value={fmtSp(it.price)} onCommit={(v) => setItem(i, { price: Number(v.replace(/\D/g, '')) || 1000 })} /> đ
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-dashed border-slate-500 px-3 py-1.5 text-[0.9em] font-semibold">
        <span>Đưa cô bán hàng: <strong>{fmtSp(paid)} đ</strong></span>
        <span>Tổng tiền mua: <span className="inline-block min-w-[5.5em] border-b border-dotted border-slate-700 text-center">{show ? <span className="ans">{fmtSp(total)} đ</span> : ''}</span></span>
        <span>Tiền thừa: <span className="inline-block min-w-[5.5em] border-b border-dotted border-slate-700 text-center">{show ? <span className="ans">{fmtSp(change)} đ</span> : ''}</span></span>
      </div>
    </div>
  )
}

/* ============================================================================
 * 9. KHUNG XÁC SUẤT (CHẮC CHẮN – CÓ THỂ – KHÔNG THỂ)
 * ============================================================================ */
export function ProbBoxBlock({ b, setItem, show, lineArt }) {
  const items = b.items || [
    { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có số chấm nhỏ hơn 7.', ans: 'Chắc chắn' },
    { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có 5 chấm.', ans: 'Có thể' },
    { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có 8 chấm.', ans: 'Không thể' },
  ]
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 64 64" className="h-16 w-16 flex-none" aria-label="Xúc xắc 6 mặt">
        <rect x="6" y="6" width="52" height="52" rx="10" fill={lineArt ? '#fff' : '#fef9c3'} stroke="#000" strokeWidth="2.6" />
        {[[20, 20], [44, 20], [32, 32], [20, 44], [44, 44]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.6" fill={lineArt ? '#000' : '#dc2626'} />
        ))}
      </svg>
      <div className="flex flex-1 flex-col gap-1.5">
        {items.map((it, i) => (
          <div key={i} className="flex flex-wrap items-center justify-between gap-2 border-b border-dotted border-slate-300 pb-1">
            <span className="font-semibold"><Editable value={it.text} onCommit={(v) => setItem(i, { text: v })} /></span>
            <span className="inline-flex gap-2 text-[0.84em] font-bold">
              {['Chắc chắn', 'Có thể', 'Không thể'].map((opt) => (
                <button key={opt} type="button" onClick={() => setItem(i, { ans: opt })} className="inline-flex cursor-pointer items-center gap-1">
                  <span className={`box !h-[1.15em] !w-[1.15em] !min-w-0 !rounded-[0.25em] ${show && it.ans === opt ? 'ans' : ''}`}>
                    {show && it.ans === opt ? '✓' : ''}
                  </span>
                  <span className={show && it.ans === opt ? 'ans' : ''}>{opt}</span>
                </button>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * 10. THẺ "GÓC RÔ-BỐT ĐỐ EM" (TƯ DUY MỞ RỘNG)
 * ============================================================================ */
export function RobotQuizBlock({ b, upd, show, lineArt }) {
  return (
    <div
      className="flex items-start gap-3 rounded-xl border-2 border-dashed p-3"
      style={{ borderColor: lineArt ? '#000' : '#4f46e5', background: lineArt ? '#fff' : '#eef2ff' }}
    >
      <svg viewBox="0 0 56 56" className="h-12 w-12 flex-none" aria-label="Rô-bốt đố em">
        <line x1="28" y1="4" x2="28" y2="12" stroke="#000" strokeWidth="2.4" />
        <circle cx="28" cy="4" r="3" fill={lineArt ? '#fff' : '#ef4444'} stroke="#000" strokeWidth="1.6" />
        <rect x="10" y="12" width="36" height="30" rx="8" fill={lineArt ? '#fff' : '#38bdf8'} stroke="#000" strokeWidth="2.2" />
        <circle cx="21" cy="25" r="3.5" fill={lineArt ? '#000' : '#fef08a'} />
        <circle cx="35" cy="25" r="3.5" fill={lineArt ? '#000' : '#fef08a'} />
        <path d="M20 34h16" stroke="#000" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <div className="flex-1">
        <div className="font-head text-[0.95em] font-extrabold" style={{ color: lineArt ? '#000' : '#3730a3' }}>
          GÓC RÔ-BỐT ĐỐ EM (Thử thách tư duy)
        </div>
        <div className="mt-0.5 font-semibold">
          <Editable
            value={b.question || 'Từ bốn thẻ số 0, 3, 5, 8, hãy lập số lớn nhất có 4 chữ số khác nhau và số bé nhất có 4 chữ số khác nhau.'}
            multiline
            onCommit={(v) => upd((x) => ({ ...x, question: v }))}
          />
        </div>
        <div className="mt-1.5 border-b border-dotted border-slate-600 pb-0.5 font-bold">
          Trả lời: {show ? <Editable value={b.answer || 'Số lớn nhất: 8 530 · Số bé nhất: 3 058.'} onCommit={(v) => upd((x) => ({ ...x, answer: v }))} className="ans" /> : ''}
        </div>
      </div>
    </div>
  )
}
