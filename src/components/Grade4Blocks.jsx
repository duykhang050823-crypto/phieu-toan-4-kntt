import React from 'react'
import Editable from './Editable'
import { MathFrac, RichMathText } from './MathFrac'
import { BarChart4Svg, Prob4Svg } from './Grade4Visualizers'
import { calcFractionOp, compareFractions, fmtVN, readNumberVi } from '../lib/math'

/* ============================================================================
 * 1. BẢNG HÀNG VÀ LỚP ĐẾN LỚP TRIỆU (9 CỘT: LỚP TRIỆU | LỚP NGHÌN | LỚP ĐƠN VỊ)
 * ============================================================================ */
export function PlaceClassBlock({ b, upd, show, lineArt }) {
  const rows = b.rows || []
  const updRow = (idx, patch) => upd((x) => ({ ...x, rows: x.rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)) }))
  const cols = ['Trăm triệu', 'Chục triệu', 'Triệu', 'Trăm nghìn', 'Chục nghìn', 'Nghìn', 'Trăm', 'Chục', 'Đơn vị']
  const thBg = lineArt ? '#ffffff' : '#f0fdfa'

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-center text-[0.78em]" style={{ border: '1.5px solid #000' }}>
        <thead>
          <tr style={{ background: thBg }}>
            <th rowSpan={2} className="border border-slate-800 px-1.5 py-1 font-extrabold">Viết số</th>
            <th colSpan={3} className="border border-slate-800 px-1 py-0.5 font-extrabold text-teal-800" style={{ color: lineArt ? '#000' : undefined }}>Lớp triệu</th>
            <th colSpan={3} className="border border-slate-800 px-1 py-0.5 font-extrabold text-sky-800" style={{ color: lineArt ? '#000' : undefined }}>Lớp nghìn</th>
            <th colSpan={3} className="border border-slate-800 px-1 py-0.5 font-extrabold text-amber-800" style={{ color: lineArt ? '#000' : undefined }}>Lớp đơn vị</th>
            <th rowSpan={2} className="border border-slate-800 px-1.5 py-1 font-extrabold">Đọc số</th>
          </tr>
          <tr style={{ background: lineArt ? '#fff' : '#f8fafc' }}>
            {cols.map((c) => (
              <th key={c} className="border border-slate-800 px-0.5 py-0.5 text-[0.82em] font-bold leading-tight">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const clean = String(r.num || '').replace(/\D/g, '').slice(0, 9)
            const digits = clean.padStart(9, ' ').split('')
            const readStr = r.read || readNumberVi(clean)
            const hideNum = r.hide === 'num'
            const hideDigits = r.hide === 'digits'
            const hideRead = r.hide === 'read'
            return (
              <tr key={i}>
                <td className="border border-slate-800 px-1.5 py-1.5 font-extrabold whitespace-nowrap">
                  {hideNum ? (
                    show ? <span className="ans">{fmtVN(clean)}</span> : <span className="text-slate-400">?</span>
                  ) : (
                    <Editable value={fmtVN(clean)} onCommit={(v) => updRow(i, { num: v.replace(/\D/g, '').slice(0, 9), read: '' })} />
                  )}
                </td>
                {digits.map((d, ci) => (
                  <td key={ci} className="border border-slate-800 px-0.5 py-1.5 font-bold">
                    {hideDigits ? (
                      d.trim() ? (show ? <span className="ans">{d}</span> : <span className="text-slate-400">?</span>) : ''
                    ) : d}
                  </td>
                ))}
                <td className="border border-slate-800 px-1.5 py-1.5 text-left text-[0.92em] font-semibold">
                  {hideRead ? (
                    show ? <span className="ans">{readStr}</span> : <span className="text-slate-400">........................................</span>
                  ) : (
                    <Editable value={readStr} onCommit={(v) => updRow(i, { read: v })} />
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
 * 2. KHỐI BIỂU ĐỒ CỘT THỐNG KÊ TỰ SINH + CÂU HỎI PHÂN TÍCH
 * ============================================================================ */
export function BarChartBlock({ b, upd, show, lineArt }) {
  const bars = b.bars || []
  const questions = b.questions || []
  const updBar = (i, patch) => upd((x) => ({ ...x, bars: x.bars.map((it, j) => (j === i ? { ...it, ...patch } : it)) }))
  const updQ = (i, patch) => upd((x) => ({ ...x, questions: x.questions.map((it, j) => (j === i ? { ...it, ...patch } : it)) }))

  return (
    <div className="flex flex-col gap-2">
      {/* Thanh chỉnh nhanh số liệu biểu đồ (chỉ hiện khi thiết kế) */}
      <div className="no-print flex flex-wrap items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50/60 px-2 py-1 text-[11px]">
        <span className="font-bold text-teal-900">Số liệu cột:</span>
        {bars.map((bar, i) => (
          <span key={i} className="inline-flex items-center gap-0.5 rounded border border-slate-200 bg-white px-1 py-0.5">
            <input value={bar.label} onChange={(e) => updBar(i, { label: e.target.value })} className="w-12 text-[10.5px] font-bold outline-none" />
            <input type="number" min={0} value={bar.value} onChange={(e) => updBar(i, { value: Number(e.target.value) })} className="w-10 border-l border-slate-200 pl-1 text-[10.5px] font-bold text-teal-700 outline-none" />
          </span>
        ))}
        {bars.length < 6 && (
          <button type="button" onClick={() => upd((x) => ({ ...x, bars: [...x.bars, { label: `Cột ${x.bars.length + 1}`, value: 25 }] }))} className="cursor-pointer rounded border border-teal-400 bg-white px-1.5 py-0.5 font-bold text-teal-700 hover:bg-teal-100">+ Cột</button>
        )}
        {bars.length > 2 && (
          <button type="button" onClick={() => upd((x) => ({ ...x, bars: x.bars.slice(0, -1) }))} className="cursor-pointer rounded border border-rose-300 bg-white px-1.5 py-0.5 font-bold text-rose-600 hover:bg-rose-50">− Cột</button>
        )}
        <label className="ml-auto inline-flex cursor-pointer items-center gap-1 font-bold text-slate-700">
          <input type="checkbox" checked={!!b.hideValues} onChange={(e) => upd((x) => ({ ...x, hideValues: e.target.checked }))} /> Ẩn số đỉnh (?)
        </label>
      </div>

      <div className="grid items-center gap-3" style={{ gridTemplateColumns: questions.length ? '54% 1fr' : '1fr' }}>
        <div className="h-[175px] w-full rounded-xl border border-slate-200 bg-white p-1.5" style={{ borderColor: lineArt ? '#000' : undefined }}>
          <BarChart4Svg p={{ title: b.chartTitle, unit: b.unit, bars, hideValues: b.hideValues }} lineArt={lineArt} show={show} />
        </div>
        {questions.length > 0 && (
          <div className="flex flex-col gap-2 text-[0.92em]">
            {questions.map((q, i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <div className="font-semibold text-slate-800">
                  <span className="mr-1 font-extrabold" style={{ color: 'var(--accent)' }}>{String.fromCharCode(97 + i)})</span>
                  <Editable value={q.q} onCommit={(v) => updQ(i, { q: v })} />
                </div>
                <div className="dline !h-[1.6em] items-end pl-3">
                  {show && <Editable value={q.ans} onCommit={(v) => updQ(i, { ans: v })} className="ans" />}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
 * 3. BẢNG KIỂM ĐẾM & VÒNG QUAY XÁC SUẤT (SỐ LẦN XUẤT HIỆN SỰ KIỆN)
 * ============================================================================ */
function TallyMarksSvg({ count = 5 }) {
  const n = Math.max(0, Math.min(25, Number(count) || 0))
  const groups = Math.floor(n / 5)
  const rem = n % 5
  const totalW = Math.max(24, groups * 28 + rem * 5 + 6)
  return (
    <svg width={totalW} height={18} viewBox={`0 0 ${totalW} 18`} className="inline-block align-middle">
      {Array.from({ length: groups }).map((_, g) => {
        const ox = 4 + g * 28
        return (
          <g key={g} stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round">
            <line x1={ox} y1="3" x2={ox} y2="15" />
            <line x1={ox + 5} y1="3" x2={ox + 5} y2="15" />
            <line x1={ox + 10} y1="3" x2={ox + 10} y2="15" />
            <line x1={ox + 15} y1="3" x2={ox + 15} y2="15" />
            <line x1={ox - 2} y1="13" x2={ox + 17} y2="5" stroke="#0d9488" strokeWidth="1.8" />
          </g>
        )
      })}
      {Array.from({ length: rem }).map((_, r) => {
        const x = 4 + groups * 28 + r * 5
        return <line key={r} x1={x} y1="3" x2={x} y2="15" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
      })}
    </svg>
  )
}

export function TallyProbBlock({ b, upd, show, lineArt }) {
  const rows = b.rows || []
  const updRow = (i, patch) => upd((x) => ({ ...x, rows: x.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)) }))
  const total = rows.reduce((s, r) => s + (Number(r.count) || 0), 0)

  return (
    <div className="grid items-center gap-3" style={{ gridTemplateColumns: b.showSpinner ? '42% 1fr' : '1fr' }}>
      {b.showSpinner && (
        <div className="h-[135px] rounded-xl border border-slate-200 bg-white p-1" style={{ borderColor: lineArt ? '#000' : undefined }}>
          <Prob4Svg p={{ sectors: b.sectors }} lineArt={lineArt} show={show} />
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <table className="w-full border-collapse text-center text-[0.86em]" style={{ border: '1.5px solid #000' }}>
          <thead>
            <tr style={{ background: lineArt ? '#fff' : '#f0fdfa' }}>
              <th className="border border-slate-800 px-2 py-1 font-extrabold">Sự kiện / Kết quả</th>
              <th className="border border-slate-800 px-2 py-1 font-extrabold">Kiểm đếm</th>
              <th className="border border-slate-800 px-2 py-1 font-extrabold">Số lần xuất hiện</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="border border-slate-800 px-2 py-1 font-bold">
                  <Editable value={r.label} onCommit={(v) => updRow(i, { label: v })} />
                </td>
                <td className="border border-slate-800 px-2 py-1">
                  <TallyMarksSvg count={r.count} />
                </td>
                <td className="border border-slate-800 px-2 py-1 font-extrabold">
                  {show ? <span className="ans">{r.count}</span> : <span className="text-slate-400">?</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="text-[0.88em] font-semibold text-slate-700">
          Tổng số lần thực hiện: <span className="inline-block min-w-[3em] border-b border-dotted border-slate-600 text-center">{show ? <span className="ans">{total}</span> : ''}</span> lần.
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 4. KHỐI PHÂN SỐ CHUẨN TOÁN 4: RÚT GỌN, QUY ĐỒNG, SO SÁNH & PHÉP TÍNH (+ − × :)
 * ============================================================================ */
export function FracOpsBlock({ b, setItem, show, lineArt }) {
  const mode = b.mode || 'arith' // 'reduce' | 'common' | 'arith' | 'compare'
  const items = b.items || []
  const cols = mode === 'compare' ? Math.min(4, Math.max(2, items.length)) : 2

  return (
    <div className="grid gap-x-[1.4em] gap-y-[0.9em]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it, i) => {
        if (mode === 'reduce' || mode === 'common') {
          const opSym = mode === 'reduce' ? ':' : '×'
          const factor = Math.max(1, Number(it.factor) || 2)
          const resN = mode === 'reduce' ? Math.round(it.n / factor) : it.n * factor
          const resD = mode === 'reduce' ? Math.round(it.d / factor) : it.d * factor
          return (
            <div key={i} className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-2.5 py-2" style={{ borderColor: lineArt ? '#000' : undefined }}>
              {it.label && <span className="mr-0.5 font-extrabold" style={{ color: 'var(--accent)' }}>{it.label}</span>}
              <MathFrac n={it.n} d={it.d} size="1.05em" />
              <span className="font-bold">=</span>
              <span className="inline-flex flex-col items-center justify-center align-middle leading-none">
                <span className="flex items-center gap-0.5 pb-1 text-[0.95em] font-bold">
                  <span>{it.n}</span>
                  <span>{opSym}</span>
                  <span className="inline-flex h-[1.35em] min-w-[1.4em] items-center justify-center rounded border border-slate-700 bg-white px-0.5">
                    {show ? <span className="ans">{factor}</span> : ''}
                  </span>
                </span>
                <span className="w-full" style={{ borderTop: '1.6px solid currentColor' }} />
                <span className="flex items-center gap-0.5 pt-1 text-[0.95em] font-bold">
                  <span>{it.d}</span>
                  <span>{opSym}</span>
                  <span className="inline-flex h-[1.35em] min-w-[1.4em] items-center justify-center rounded border border-slate-700 bg-white px-0.5">
                    {show ? <span className="ans">{factor}</span> : ''}
                  </span>
                </span>
              </span>
              <span className="font-bold">=</span>
              <MathFrac n={resN} d={resD} blankN blankD show={show} size="1.05em" />
            </div>
          )
        }

        if (mode === 'compare') {
          const sym = compareFractions(it.n1, it.d1, it.n2, it.d2)
          return (
            <div key={i} className="flex items-center justify-center gap-2 py-1">
              {it.label && <span className="font-extrabold" style={{ color: 'var(--accent)' }}>{it.label}</span>}
              <MathFrac n={it.n1} d={it.d1} size="1.08em" />
              <span className="box box-sym">{show && <span className="ans">{sym}</span>}</span>
              <MathFrac n={it.n2} d={it.d2} size="1.08em" />
            </div>
          )
        }

        // mode === 'arith' (+, −, ×, :)
        const calc = calcFractionOp({ n: it.n1, d: it.d1 }, it.op, { n: it.n2, d: it.d2 })
        const needSimp = calc.raw.n !== calc.ans.n || calc.raw.d !== calc.ans.d
        return (
          <div key={i} className="flex items-center gap-1.5 rounded-xl border border-slate-200/70 bg-white/75 px-2.5 py-1.5" style={{ borderColor: lineArt ? '#000' : undefined }}>
            {it.label && <span className="font-extrabold" style={{ color: 'var(--accent)' }}>{it.label}</span>}
            {it.d1 === 1 ? <span className="font-bold">{it.n1}</span> : <MathFrac n={it.n1} d={it.d1} size="1.05em" />}
            <span className="font-extrabold">{it.op}</span>
            {it.d2 === 1 ? <span className="font-bold">{it.n2}</span> : <MathFrac n={it.n2} d={it.d2} size="1.05em" />}
            <span className="font-extrabold">=</span>
            <span className="inline-flex min-w-[5.2em] flex-1 items-center gap-1 border-b-[0.12em] border-dotted border-slate-600 pb-0.5">
              {show && (
                <>
                  {needSimp && (
                    <>
                      <MathFrac n={calc.raw.n} d={calc.raw.d} ans size="0.95em" />
                      <span className="ans font-bold">=</span>
                    </>
                  )}
                  {calc.isWhole ? (
                    <span className="ans font-extrabold">{calc.ans.n}</span>
                  ) : (
                    <MathFrac n={calc.ans.n} d={calc.ans.d} ans size="1.02em" />
                  )}
                </>
              )}
            </span>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 5. BẢNG ĐỔI ĐƠN VỊ ĐẠI LƯỢNG LỚP 4 (Yến-Tạ-Tấn, mm²-cm²-dm²-m², Giây-Thế kỉ)
 * ============================================================================ */
export function UnitConv4Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  return (
    <div className="grid grid-cols-2 gap-x-[1.6em] gap-y-[0.75em]">
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-1.5 whitespace-nowrap">
          {it.label && <span className="font-extrabold" style={{ color: 'var(--accent)' }}>{it.label}</span>}
          <Editable value={it.left} onCommit={(v) => setItem(i, { left: v })} className="font-semibold" />
          <span className="font-bold">=</span>
          <span className="box box-wide" style={{ borderColor: lineArt ? '#000' : undefined }}>
            {show && <Editable value={String(it.ans ?? '')} onCommit={(v) => setItem(i, { ans: v })} className="ans" />}
          </span>
          <Editable value={it.unit || ''} onCommit={(v) => setItem(i, { unit: v })} className="font-semibold" />
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
 * 6. KHỐI TÍNH BẰNG CÁCH THUẬN TIỆN & BIỂU THỨC CHỮ (a, b, c) — 3 DÒNG DẤU =
 * ============================================================================ */
export function ConvenientBlock({ b, setItem, show, lineStyle }) {
  const items = b.items || []
  const cols = items.length <= 1 ? 1 : 2
  const lineCls = lineStyle === 'oly4' ? 'dline dline-oly4' : 'dline'
  return (
    <div className="grid gap-x-[1.6em] gap-y-[0.85em]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it, i) => (
        <div key={i} className="flex flex-col">
          <div className="flex items-baseline gap-1.5 font-bold">
            {it.label && <span className="font-extrabold" style={{ color: 'var(--accent)' }}>{it.label}</span>}
            <Editable value={it.expr} onCommit={(v) => setItem(i, { expr: v })} />
          </div>
          {it.given && (
            <div className="pl-4 text-[0.86em] italic text-slate-600">
              <Editable value={it.given} onCommit={(v) => setItem(i, { given: v })} />
            </div>
          )}
          {[0, 1, 2].map((rowIdx) => {
            const key = `step${rowIdx + 1}`
            return (
              <div key={rowIdx} className={`${lineCls} !h-[1.75em] items-end gap-[0.4em] pl-[1.1em]`}>
                <span className="font-extrabold text-slate-800">=</span>
                {show && it[key] && (
                  <Editable value={String(it[key])} onCommit={(v) => setItem(i, { [key]: v })} className="ans" />
                )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export function DiscoveryBoxBlock({ b, upd, show, lineArt }) {
  const steps = Array.isArray(b.steps) ? b.steps : []
  const blanks = Array.isArray(b.blanks) ? b.blanks : []
  const updStep = (i, v) => upd((x) => ({ ...x, steps: (x.steps || []).map((s, j) => (j === i ? v : s)) }))
  const updBlank = (i, patch) => upd((x) => ({ ...x, blanks: (x.blanks || []).map((bl, j) => (j === i ? { ...bl, ...patch } : bl)) }))

  return (
    <div
      className="flex flex-col gap-2 rounded-2xl border-2 px-3 py-2.5"
      style={{
        borderColor: lineArt ? '#000000' : '#0d9488',
        background: lineArt ? '#ffffff' : 'linear-gradient(135deg, #f0fdfa 0%, #fffbeb 100%)',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center rounded-full px-2 py-0.5 text-[0.74em] font-extrabold uppercase tracking-wide"
          style={{
            background: lineArt ? '#ffffff' : '#0d9488',
            color: lineArt ? '#000000' : '#ffffff',
            border: lineArt ? '1.5px solid #000000' : 'none',
          }}
        >
          {b.badge || 'QUAN SÁT MẪU'}
        </span>
        {b.exampleTitle && (
          <div className="font-head text-[0.96em] font-extrabold text-slate-900">
            <Editable value={b.exampleTitle} onCommit={(v) => upd((x) => ({ ...x, exampleTitle: v }))} />
          </div>
        )}
      </div>

      {steps.length > 0 && (
        <div
          className="flex flex-col gap-1 rounded-xl border bg-white/95 px-2.5 py-2 text-[0.9em] font-semibold text-slate-800"
          style={{ borderColor: lineArt ? '#000000' : '#99f6e4' }}
        >
          {steps.map((st, i) => (
            <div key={i} className="flex items-start gap-1.5 leading-snug">
              <span className="mt-0.5 flex-none font-extrabold text-teal-700" style={{ color: lineArt ? '#000000' : undefined }}>•</span>
              <div className="min-w-0 flex-1">
                <Editable value={st} multiline onCommit={(v) => updStep(i, v)} />
              </div>
            </div>
          ))}
        </div>
      )}

      {b.formula && (
        <div
          className="rounded-xl border border-dashed px-2.5 py-1.5 text-[0.88em] font-extrabold"
          style={{
            borderColor: lineArt ? '#000000' : '#f59e0b',
            background: lineArt ? '#ffffff' : '#fffbeb',
            color: lineArt ? '#000000' : '#92400e',
          }}
        >
          <Editable value={b.formula} multiline onCommit={(v) => upd((x) => ({ ...x, formula: v }))} />
        </div>
      )}

      {blanks.length > 0 && (
        <div className="flex flex-col gap-1.5 pt-0.5 text-[0.92em] font-semibold text-slate-800">
          {blanks.map((bl, i) => (
            <div key={i} className="flex flex-wrap items-center gap-1.5">
              <Editable value={bl.pre || ''} onCommit={(v) => updBlank(i, { pre: v })} />
              <span
                className="box box-wide !h-[1.85em] px-2"
                style={{ borderColor: lineArt ? '#000000' : undefined }}
              >
                {show && <Editable value={String(bl.ans ?? '')} onCommit={(v) => updBlank(i, { ans: v })} className="ans" />}
              </span>
              {bl.post && <Editable value={bl.post} onCommit={(v) => updBlank(i, { post: v })} />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { RichMathText }
