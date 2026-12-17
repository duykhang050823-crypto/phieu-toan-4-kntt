import React from 'react'
import Editable from './Editable'
import { MathFrac } from './MathFrac'
import { compareFractions, evalExpr, fmtVN } from '../lib/math'

/* ============================================================================
 * 1. GIẢI Ô CHỮ DANH NHÂN & DI TÍCH (KIỂU SGK TOÁN 4 – VD: LÊ VĂN THIÊM)
 * ============================================================================ */
export function Crossword4Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  return (
    <div className="flex flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-x-3 gap-y-1.5 text-[0.9em]">
        {items.map((it, i) => {
          const val = it.ans != null && it.ans !== '' ? it.ans : (evalExpr(it.expr) ?? '')
          return (
            <div key={i} className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1" style={{ borderColor: lineArt ? '#000' : undefined }}>
              <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded bg-teal-600 text-[0.85em] font-extrabold text-white" style={{ background: lineArt ? '#fff' : undefined, color: lineArt ? '#000' : undefined, border: lineArt ? '1.5px solid #000' : undefined }}>
                {it.letter}
              </span>
              <Editable value={it.expr} onCommit={(v) => setItem(i, { expr: v })} className="font-semibold" />
              <span>=</span>
              <span className="inline-block min-w-[2.4em] border-b border-dotted border-slate-600 text-center font-bold">
                {show ? <span className="ans">{val}</span> : ''}
              </span>
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
        {items.map((it, i) => {
          const val = it.ans != null && it.ans !== '' ? it.ans : (evalExpr(it.expr) ?? '')
          return (
            <div key={i} className="flex flex-col items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-slate-800 bg-white font-head text-sm font-extrabold">
                {show ? <span className="ans">{it.letter}</span> : ''}
              </div>
              <span className="mt-0.5 text-[0.76em] font-bold text-slate-600">{val}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================================
 * 2. TRẠM ĐỔI ĐƠN VỊ ĐA TẦNG (tấn → tạ → yến → kg · m² → dm² → cm² → mm²)
 * ============================================================================ */
export function UnitStation4Block({ b, upd, show, lineArt }) {
  const stations = b.stations || []
  const updSt = (i, patch) => upd((x) => ({ ...x, stations: x.stations.map((s, j) => (j === i ? { ...s, ...patch } : s)) }))
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 py-1">
      {stations.map((st, i) => (
        <React.Fragment key={i}>
          <div
            className="flex min-w-[6.2em] flex-col items-center rounded-xl border-2 px-2.5 py-1.5 text-center"
            style={{
              borderColor: lineArt ? '#000' : i === 0 ? '#0d9488' : '#0284c7',
              background: lineArt ? '#fff' : i === 0 ? '#f0fdfa' : '#ffffff',
            }}
          >
            <span className="text-[0.75em] font-extrabold uppercase tracking-wide text-slate-500">{st.unit}</span>
            <div className="mt-0.5 text-[1.02em] font-extrabold">
              {i === 0 ? (
                <Editable value={String(st.val)} onCommit={(v) => updSt(i, { val: v })} />
              ) : show ? (
                <Editable value={String(st.val)} onCommit={(v) => updSt(i, { val: v })} className="ans" />
              ) : (
                <span className="inline-block min-w-[3.4em] border-b-2 border-dotted border-slate-600">&nbsp;</span>
              )}
            </div>
          </div>
          {i < stations.length - 1 && (
            <div className="flex flex-col items-center text-[0.78em] font-extrabold text-teal-700" style={{ color: lineArt ? '#000' : undefined }}>
              <span>{st.rule || '× 10'}</span>
              <span className="text-base leading-none">→</span>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

/* ============================================================================
 * 3. BÁNH XE PHÂN SỐ BẰNG NHAU (Tâm là phân số tối giản, 6 nhánh xung quanh)
 * ============================================================================ */
export function FracWheel4Block({ b, show, lineArt }) {
  const baseN = Number(b.baseN) || 2
  const baseD = Number(b.baseD) || 3
  const spokes = b.spokes || [
    { k: 2, hide: 'n' }, { k: 3, hide: 'd' }, { k: 4, hide: 'n' },
    { k: 5, hide: 'd' }, { k: 6, hide: 'n' }, { k: 8, hide: 'd' },
  ]
  const stroke = lineArt ? '#000' : '#0f766e'
  const cx = 190, cy = 105, R = 74

  return (
    <div className="flex justify-center">
      <div className="relative h-[210px] w-[380px]">
        <svg viewBox="0 0 380 210" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {spokes.map((_, i) => {
            const a = ((i * 360) / spokes.length - 90) * (Math.PI / 180)
            const x2 = cx + R * Math.cos(a), y2 = cy + R * Math.sin(a)
            return <line key={i} x1={cx} y1={cy} x2={x2} y2={y2} stroke={stroke} strokeWidth="2" strokeDasharray="4 3" />
          })}
          <circle cx={cx} cy={cy} r="28" fill={lineArt ? '#fff' : '#ccfbf1'} stroke={stroke} strokeWidth="2.5" />
        </svg>

        {/* Phân số tâm */}
        <div className="absolute flex h-[56px] w-[56px] -translate-x-1/2 -translate-y-1/2 items-center justify-center font-extrabold" style={{ left: cx, top: cy }}>
          <MathFrac n={baseN} d={baseD} size="1.05em" />
        </div>

        {/* 6 nhánh xung quanh */}
        {spokes.map((sp, i) => {
          const a = ((i * 360) / spokes.length - 90) * (Math.PI / 180)
          const x = cx + (R + 24) * Math.cos(a)
          const y = cy + (R + 12) * Math.sin(a)
          return (
            <div
              key={i}
              className="absolute flex h-[48px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border-2 bg-white shadow-xs"
              style={{ left: x, top: y, borderColor: stroke }}
            >
              <MathFrac n={baseN * sp.k} d={baseD * sp.k} blankN={sp.hide === 'n'} blankD={sp.hide === 'd'} show={show} size="0.92em" />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ============================================================================
 * 4. CÂN THĂNG BẰNG PHÂN SỐ & ĐẠI LƯỢNG
 * ============================================================================ */
export function Balance4Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((it, i) => {
        const isFrac = it.kind === 'frac'
        const sym = isFrac ? compareFractions(it.n1, it.d1, it.n2, it.d2) : (it.sym || '=')
        return (
          <div key={i} className="flex flex-col items-center rounded-xl border border-slate-200 bg-white px-2.5 py-2" style={{ borderColor: lineArt ? '#000' : undefined }}>
            <div className="flex w-full items-center justify-around gap-1.5">
              <div className="flex min-h-[2.4em] items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-2 py-0.5 font-bold" style={{ background: lineArt ? '#fff' : undefined, borderColor: lineArt ? '#000' : undefined }}>
                {isFrac ? <MathFrac n={it.n1} d={it.d1} size="1em" /> : <Editable value={it.left} onCommit={(v) => setItem(i, { left: v })} />}
              </div>
              <span className="box box-sym">{show && <span className="ans">{sym}</span>}</span>
              <div className="flex min-h-[2.4em] items-center justify-center rounded-lg border border-slate-300 bg-slate-50 px-2 py-0.5 font-bold" style={{ background: lineArt ? '#fff' : undefined, borderColor: lineArt ? '#000' : undefined }}>
                {isFrac ? <MathFrac n={it.n2} d={it.d2} size="1em" /> : <Editable value={it.right} onCommit={(v) => setItem(i, { right: v })} />}
              </div>
            </div>
            <svg viewBox="0 0 180 22" className="mt-1 h-[18px] w-[160px]" aria-hidden="true">
              <line x1="16" y1="6" x2="164" y2="6" stroke={lineArt ? '#000' : '#0f766e'} strokeWidth="2.2" />
              <polygon points="90,6 80,20 100,20" fill={lineArt ? '#fff' : '#0d9488'} stroke="#000" strokeWidth="1.4" />
            </svg>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 5. THỬ THÁCH "RÔ-BỐT ƯỚC LƯỢNG"
 * ============================================================================ */
export function RobotEst4Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  return (
    <div className="flex flex-col gap-2">
      {items.map((it, i) => (
        <div key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200/90 bg-teal-50/40 px-3 py-2" style={{ background: lineArt ? '#fff' : undefined, borderColor: lineArt ? '#000' : undefined }}>
          <div className="font-bold text-slate-800">
            <span className="mr-1.5 font-extrabold text-teal-700" style={{ color: lineArt ? '#000' : undefined }}>🤖</span>
            <Editable value={it.question} onCommit={(v) => setItem(i, { question: v })} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(it.options || []).map((opt, oi) => {
              const isOk = show && oi === it.correct
              return (
                <span
                  key={oi}
                  className={`rounded-full border px-2.5 py-0.5 text-[0.88em] font-extrabold ${isOk ? 'border-rose-600 bg-rose-50 text-rose-700 ring-2 ring-rose-300' : 'border-slate-300 bg-white text-slate-700'}`}
                  style={{ borderColor: lineArt ? '#000' : undefined }}
                >
                  {opt}
                </span>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
 * 6. MÊ CUNG SỐ CHẴN / SỐ LẺ / PHÂN SỐ TỐI GIẢN (Tự tô đường đỏ khi bật Đáp án GV)
 * ============================================================================ */
export function Maze4Block({ b, show, lineArt }) {
  const cols = b.cols || 4
  const cells = b.cells || []
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: '420px', width: '100%' }}>
        {cells.map((c, i) => {
          const isPath = show && c.ok
          return (
            <div
              key={i}
              className={`flex min-h-[42px] items-center justify-center rounded-xl border-2 px-2 py-1 font-extrabold transition-colors ${isPath ? 'border-rose-600 bg-rose-50 text-rose-700' : 'border-slate-700 bg-white text-slate-800'}`}
              style={{ borderColor: lineArt && !isPath ? '#000' : undefined }}
            >
              {c.n != null && c.d != null ? <MathFrac n={c.n} d={c.d} size="0.95em" /> : c.text}
            </div>
          )
        })}
      </div>
      <div className="flex w-full max-w-[420px] justify-between text-[0.8em] font-extrabold text-teal-700" style={{ color: lineArt ? '#000' : undefined }}>
        <span>▶ Bắt đầu (Ô 1)</span>
        <span>Về đích ★</span>
      </div>
    </div>
  )
}

/* ============================================================================
 * 7. ĐƯỜNG ĐUA "HÁI BƯỞI / ĐƯỜNG ĐUA SỐ ĐO" MINI (8–10 ô nhóm lớp)
 * ============================================================================ */
export function BoardRace4Block({ b, setItem, show, lineArt }) {
  const tiles = b.tiles || []
  return (
    <div className="grid grid-cols-4 gap-2">
      {tiles.map((t, i) => (
        <div
          key={i}
          className="relative flex flex-col items-center justify-center rounded-xl border-2 p-2 text-center"
          style={{
            borderColor: lineArt ? '#000' : i === 0 ? '#0d9488' : i === tiles.length - 1 ? '#ea580c' : '#38bdf8',
            background: lineArt ? '#fff' : i === 0 ? '#f0fdfa' : i === tiles.length - 1 ? '#fff7ed' : '#ffffff',
          }}
        >
          <span className="absolute left-1.5 top-1 text-[0.7em] font-extrabold text-slate-400">#{i + 1}</span>
          <div className="mt-1 text-[0.86em] font-bold text-slate-800">
            <Editable value={t.q} onCommit={(v) => setItem(i, { q: v })} />
          </div>
          <div className="mt-1 min-h-[1.3em] w-full border-t border-dashed border-slate-300 pt-0.5 text-[0.84em] font-extrabold">
            {show ? <span className="ans">{t.ans}</span> : <span className="text-slate-300">?</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
 * 8. PHIẾU HÓA ĐƠN SIÊU THỊ TƯƠNG LAI (Số nhiều chữ số: trăm nghìn / triệu đồng)
 * ============================================================================ */
export function Invoice4Block({ b, setItem, upd, show, lineArt }) {
  const items = b.items || []
  const paid = Number(b.paid) || 1000000
  const grandTotal = items.reduce((s, it) => s + (Number(it.qty) || 1) * (Number(it.price) || 0), 0)
  const change = Math.max(0, paid - grandTotal)

  return (
    <div className="flex flex-col gap-1.5">
      <table className="w-full border-collapse text-[0.88em]" style={{ border: '1.5px solid #000' }}>
        <thead>
          <tr style={{ background: lineArt ? '#fff' : '#f0fdfa' }}>
            <th className="border border-slate-800 px-2 py-1 text-left font-extrabold">Mặt hàng</th>
            <th className="border border-slate-800 px-2 py-1 text-center font-extrabold">SL</th>
            <th className="border border-slate-800 px-2 py-1 text-right font-extrabold">Đơn giá (đ)</th>
            <th className="border border-slate-800 px-2 py-1 text-right font-extrabold">Thành tiền (đ)</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, i) => {
            const sub = (Number(it.qty) || 1) * (Number(it.price) || 0)
            return (
              <tr key={i}>
                <td className="border border-slate-800 px-2 py-1 font-semibold">
                  <Editable value={it.name} onCommit={(v) => setItem(i, { name: v })} />
                </td>
                <td className="border border-slate-800 px-2 py-1 text-center font-bold">{it.qty}</td>
                <td className="border border-slate-800 px-2 py-1 text-right font-bold">{fmtVN(it.price)}</td>
                <td className="border border-slate-800 px-2 py-1 text-right font-extrabold">
                  {show ? <span className="ans">{fmtVN(sub)}</span> : <span className="text-slate-400">...............</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.9em] font-bold text-slate-800">
        <span>Tổng cộng: <span className="inline-block min-w-[6em] border-b border-dotted border-slate-600 text-center">{show ? <span className="ans">{fmtVN(grandTotal)} đ</span> : ''}</span></span>
        <span>Khách đưa: <Editable value={fmtVN(paid)} onCommit={(v) => upd((x) => ({ ...x, paid: Number(v.replace(/\D/g, '')) || 0 }))} /> đ</span>
        <span>Tiền thừa: <span className="inline-block min-w-[6em] border-b border-dotted border-slate-600 text-center">{show ? <span className="ans">{fmtVN(change)} đ</span> : ''}</span></span>
      </div>
    </div>
  )
}

/* ============================================================================
 * 9. THẺ THỬ THÁCH "ĐỐ EM!" (TƯ DUY LOGIC LỚP 4)
 * ============================================================================ */
export function LogicQuiz4Block({ b, upd, show, lineArt }) {
  return (
    <div
      className="rounded-2xl border-2 p-3"
      style={{
        borderColor: lineArt ? '#000' : '#0d9488',
        background: lineArt ? '#fff' : '#f0fdfa',
      }}
    >
      <div className="mb-1 flex items-center gap-1.5 font-head text-[0.95em] font-extrabold text-teal-800" style={{ color: lineArt ? '#000' : undefined }}>
        <span>💡 THỬ THÁCH ĐỐ EM!</span>
      </div>
      <div className="text-[0.94em] font-semibold text-slate-800">
        <Editable value={b.question} multiline onCommit={(v) => upd((x) => ({ ...x, question: v }))} />
      </div>
      <div className="dline mt-2 !h-[1.8em] items-end pl-2">
        <span className="mr-1.5 text-[0.86em] font-bold text-slate-600">Trả lời:</span>
        {show && <Editable value={b.answer} onCommit={(v) => upd((x) => ({ ...x, answer: v }))} className="ans" />}
      </div>
    </div>
  )
}

/* ============================================================================
 * 10. KHUNG "GÓC TỰ ĐÁNH GIÁ & CHINH PHỤC LỚP 4" (3 mức + 1 mẹo giải nhanh)
 * ============================================================================ */
export function SelfEval4Block({ b, upd, lineArt }) {
  const levels = [
    { id: 'master', label: 'Thành thạo', icon: '★', col: '#0d9488' },
    { id: 'practice', label: 'Cần rèn thêm', icon: '▲', col: '#d97706' },
    { id: 'help', label: 'Nhờ thầy/cô hỗ trợ', icon: '●', col: '#dc2626' },
  ]
  return (
    <div
      className="rounded-2xl border-2 p-3"
      style={{
        borderColor: lineArt ? '#000' : '#0284c7',
        background: lineArt ? '#fff' : '#f0f9ff',
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-head text-[0.95em] font-extrabold text-sky-900" style={{ color: lineArt ? '#000' : undefined }}>
          GÓC TỰ ĐÁNH GIÁ &amp; CHINH PHỤC LỚP 4
        </span>
        <span className="text-[0.78em] font-bold text-slate-500">Đánh dấu ✓ vào ô phù hợp</span>
      </div>
      <div className="mb-2 grid grid-cols-3 gap-2">
        {levels.map((lv) => (
          <div key={lv.id} className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-[0.86em] font-bold text-slate-800" style={{ borderColor: lineArt ? '#000' : undefined }}>
            <span className="inline-block h-4 w-4 flex-none rounded border-2 border-slate-700 bg-white" />
            <span style={{ color: lineArt ? '#000' : lv.col }}>{lv.icon}</span>
            <span>{lv.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-1.5 text-[0.86em] font-bold text-slate-700">
        <span className="whitespace-nowrap">1 mẹo giải nhanh em rút ra hôm nay:</span>
        <span className="dline flex-1 !h-[1.5em]">
          <Editable value={b.tipNote || ''} onCommit={(v) => upd((x) => ({ ...x, tipNote: v }))} placeholder="" />
        </span>
      </div>
    </div>
  )
}
