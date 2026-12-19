import React from 'react'
import Editable from './Editable'
import { computeLongDivision, evalExpressionStep } from '../lib/math'
import {
  AngleGeoSvg, AreaGridSvg, CalendarSvg, CircleGeoSvg, FlowCalcSvg, FractionSvg,
  Geo3dMidSvg, Measure3Svg, VnMoneySvg,
} from './Grade3Visualizers'
import { ClockSvg, MathParamControl } from './MathVisualizers'
import {
  Abacus4Svg, BarChart4Svg, FracModel4Svg, Geo4Svg, Prob4Svg, ProtractorSvg,
} from './Grade4Visualizers'

/* ============================================================================
 * 1. KHUNG ĐẶT TÍNH CHIA CỘT DỌC CHUẨN TIỂU HỌC VIỆT NAM (2–5 chữ số : 1 chữ số)
 * ============================================================================ */
export function LongDivisionBlock({ b, setItem, show, lineArt, selected, onSelectTarget }) {
  const items = b.items || []
  const cols = Math.min(4, Math.max(1, items.length))
  return (
    <div className="grid gap-[0.9em]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it, i) => {
        const div = computeLongDivision(it.dividend, it.divisor)
        const n = div.digits.length
        const qCols = Math.max(div.quotient.length, 2)
        const rowCount = Math.max(div.rows.length, n - 1, 2)
        const gridBg = lineArt
          ? 'none'
          : 'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)'
        const isSel = selected?.kind === 'blockItem' && selected?.id === b.id && selected?.subId === 'item' && selected?.index === i

        return (
          <div
            key={i}
            onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: b.id, kind: 'blockItem', subId: 'item', index: i }) }}
            className={`sel-item flex flex-col items-center p-1 ${isSel ? 'is-sel' : ''}`}
          >
            <div
              className="vcalc-grid-wrap inline-grid items-start"
              style={{
                gridTemplateColumns: `auto auto`,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {/* Cột trái: Số bị chia + các lượt chia & số dư */}
              <div
                className="pr-[0.35em]"
                style={{ borderRight: '2px solid #000000' }}
              >
                {/* Hàng số bị chia (sửa trực tiếp) */}
                <div className="vrow-edit" style={{ height: '1.35em' }}>
                  <div
                    className="vdigits"
                    style={{ gridTemplateColumns: `repeat(${n}, 0.86em)` }}
                  >
                    {div.digits.map((d, k) => (
                      <span key={k} className="vdigit font-extrabold">{d}</span>
                    ))}
                  </div>
                  <Editable
                    value={String(it.dividend ?? '')}
                    onCommit={(v) => setItem(i, { dividend: v.replace(/\D/g, '').slice(0, 8) || '84' })}
                    className="sr-edit"
                  />
                </div>

                {/* Các dòng bên dưới số bị chia */}
                <div
                  className="mt-[0.08em]"
                  style={{
                    minHeight: `${rowCount * 1.28}em`,
                    backgroundImage: show ? 'none' : gridBg,
                    backgroundSize: '0.86em 1.28em',
                  }}
                >
                  {show && div.rows.map((r, rIdx) => {
                    const chars = r.text.split('')
                    const startCol = Math.max(0, r.colEnd - chars.length + 1)
                    return (
                      <div
                        key={rIdx}
                        className="vdigits ans"
                        style={{
                          gridTemplateColumns: `repeat(${n}, 0.86em)`,
                          height: '1.28em',
                          alignItems: 'center',
                        }}
                      >
                        {Array.from({ length: n }).map((_, cIdx) => {
                          const ch = cIdx >= startCol && cIdx <= r.colEnd ? chars[cIdx - startCol] : ''
                          return (
                            <span
                              key={cIdx}
                              className={`vdigit ${r.isFinal && ch ? 'underline decoration-2 underline-offset-2' : ''}`}
                            >
                              {ch}
                            </span>
                          )
                        })}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Cột phải: Số chia + vạch ngang + Thương */}
              <div className="pl-[0.35em]">
                {/* Số chia */}
                <div
                  className="flex items-center justify-start px-[0.2em] font-extrabold"
                  style={{
                    height: '1.35em',
                    minWidth: `${qCols * 0.86}em`,
                    borderBottom: '2px solid #000000',
                  }}
                >
                  <Editable
                    value={String(it.divisor ?? '2')}
                    onCommit={(v) => setItem(i, { divisor: v.replace(/\D/g, '').slice(0, 2) || '2' })}
                  />
                </div>

                {/* Thương */}
                <div
                  className="flex items-center justify-start px-[0.2em]"
                  style={{
                    height: '1.4em',
                    minWidth: `${qCols * 0.86}em`,
                    backgroundImage: show ? 'none' : gridBg,
                    backgroundSize: '0.86em 1.28em',
                  }}
                >
                  {show ? (
                    <span className="ans tracking-[0.06em]">{div.quotient}</span>
                  ) : (
                    <span>&nbsp;</span>
                  )}
                </div>

                {/* Ghi chú số dư ở chế độ Đáp án GV */}
                {show && div.remainder > 0 && (
                  <div className="ans mt-[0.15em] text-[0.68em] font-bold">
                    (dư {div.remainder})
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 2. KHUNG TÍNH GIÁ TRỊ BIỂU THỨC SỐ (2 bước = căn thẳng hàng)
 * ============================================================================ */
export function ExprBlock({ b, setItem, show, lineStyle, selected, onSelectTarget }) {
  const items = b.items || []
  const cols = items.length <= 1 ? 1 : 2
  const lineCls = lineStyle === 'oly4' ? 'dline dline-oly4' : 'dline'
  return (
    <div className="grid gap-x-[1.6em] gap-y-[0.8em]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it, i) => {
        const { step1, finalVal } = evalExpressionStep(it.expr)
        const s1 = it.step1Override || step1
        const fin = it.finalOverride || finalVal
        const isSel = selected?.kind === 'blockItem' && selected?.id === b.id && selected?.subId === 'item' && selected?.index === i
        return (
          <div
            key={i}
            onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: b.id, kind: 'blockItem', subId: 'item', index: i }) }}
            className={`sel-item flex flex-col p-1 ${isSel ? 'is-sel' : ''}`}
          >
            <div className="flex items-baseline gap-[0.35em] font-bold">
              {it.label && <span className="text-[0.92em] font-extrabold" style={{ color: 'var(--accent)' }}>{it.label}</span>}
              <Editable value={it.expr} onCommit={(v) => setItem(i, { expr: v, step1Override: '', finalOverride: '' })} />
            </div>
            {/* Dòng 1: Bước trung gian */}
            <div className={`${lineCls} !h-[1.85em] items-end gap-[0.4em] pl-[1.1em]`}>
              <span className="font-extrabold text-slate-800">=</span>
              {show && (
                <Editable
                  value={s1 || fin}
                  onCommit={(v) => setItem(i, { step1Override: v })}
                  className="ans"
                />
              )}
            </div>
            {/* Dòng 2: Kết quả cuối */}
            <div className={`${lineCls} !h-[1.85em] items-end gap-[0.4em] pl-[1.1em]`}>
              <span className="font-extrabold text-slate-800">=</span>
              {show && (
                <Editable
                  value={s1 ? fin : ''}
                  onCommit={(v) => setItem(i, { finalOverride: v })}
                  className="ans"
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 3. SƠ ĐỒ ĐOẠN THẲNG SVG CHO TÓM TẮT TOÁN LỜI VĂN (Nhiều hơn, Ít hơn, Gấp, Giảm)
 * ============================================================================ */
export function SegmentDiagramSvg({ diagram = {}, lineArt = false }) {
  const mode = diagram.mode || 'times' // 'more' | 'less' | 'times' | 'reduce'
  const label1 = diagram.label1 || 'Đoạn 1'
  const label2 = diagram.label2 || 'Đoạn 2'
  const val1 = diagram.val1 ?? '24'
  const val2 = diagram.val2 ?? '3'
  const unit = diagram.unit || ''
  const factor = Math.max(2, Math.min(5, Number(diagram.factor) || 3))
  const showTotal = diagram.showTotal !== false

  const stroke = '#000000'
  const accent = lineArt ? '#000000' : '#0369a1'
  const accent2 = lineArt ? '#000000' : '#c2410c'
  const x0 = 66
  const y1 = 28
  const y2 = 68

  // Tính chiều dài 2 thanh theo dạng bài
  const segW = 36
  let w1 = 96, w2 = 148, ticks1 = 1, ticks2 = 1
  if (mode === 'more') { w1 = 92; w2 = 148 }
  else if (mode === 'less') { w1 = 148; w2 = 92 }
  else if (mode === 'sumdiff') { w1 = 146; w2 = 96 }
  else if (mode === 'times') { w1 = segW; w2 = segW * factor; ticks1 = 1; ticks2 = factor }
  else if (mode === 'reduce') { w1 = segW * factor; w2 = segW; ticks1 = factor; ticks2 = 1 }

  const maxX = x0 + Math.max(w1, w2)
  const drawBar = (y, w, ticks, color) => (
    <g>
      <line x1={x0} y1={y} x2={x0 + w} y2={y} stroke={color} strokeWidth="2.6" />
      {Array.from({ length: ticks + 1 }).map((_, k) => {
        const tx = x0 + (w / ticks) * k
        return <line key={k} x1={tx} y1={y - 5} x2={tx} y2={y + 5} stroke={color} strokeWidth="2" />
      })}
    </g>
  )

  return (
    <svg viewBox="0 0 285 96" className="w-full" aria-label="Sơ đồ đoạn thẳng tóm tắt">
      {/* Nhãn 2 đại lượng */}
      <text x={x0 - 6} y={y1 + 4} textAnchor="end" fontSize="11.5" fontWeight="700" fill={stroke}>{label1}:</text>
      <text x={x0 - 6} y={y2 + 4} textAnchor="end" fontSize="11.5" fontWeight="700" fill={stroke}>{label2}:</text>

      {/* Thanh 1 & Thanh 2 */}
      {drawBar(y1, w1, ticks1, accent)}
      {drawBar(y2, w2, ticks2, accent2)}

      {/* Ghi số trị trên Thanh 1 (hoặc ? nếu dạng Tổng – Hiệu) */}
      <text x={x0 + w1 / 2} y={y1 - 9} textAnchor="middle" fontSize="11" fontWeight="800" fill={accent}>
        {mode === 'sumdiff' ? `? ${unit}` : `${val1}${unit ? ` ${unit}` : ''}`}
      </text>

      {/* Nét gióng dọc phần hơn / kém / hiệu */}
      {(mode === 'more' || mode === 'less' || mode === 'sumdiff') && (
        <>
          <line
            x1={x0 + Math.min(w1, w2)} y1={y1}
            x2={x0 + Math.min(w1, w2)} y2={y2}
            stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3"
          />
          <path
            d={`M${x0 + Math.min(w1, w2) + 2} ${(mode === 'more' ? y2 : y1) + 8} q${Math.abs(w2 - w1) / 2 - 2} 7 ${Math.abs(w2 - w1) - 4} 0`}
            fill="none" stroke={accent2} strokeWidth="1.4"
          />
          <text
            x={x0 + Math.min(w1, w2) + Math.abs(w2 - w1) / 2}
            y={(mode === 'more' ? y2 : y1) + 23}
            textAnchor="middle" fontSize="10.5" fontWeight="800" fill={accent2}
          >
            {mode === 'sumdiff' ? `${val2}` : mode === 'more' ? `+ ${val2}` : `− ${val2}`}{unit ? ` ${unit}` : ''}
          </text>
        </>
      )}

      {/* Dấu ? cho đoạn 2 */}
      {(!showTotal || mode === 'sumdiff') && (
        <text x={x0 + w2 / 2} y={y2 + 19} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={accent2}>
          ? {unit}
        </text>
      )}

      {/* Dấu ngoặc nhọn tổng cả hai */}
      {(showTotal || mode === 'sumdiff') && (
        <g>
          <path
            d={`M${maxX + 8} ${y1 - 4} C${maxX + 18} ${y1 - 4} ${maxX + 14} ${(y1 + y2) / 2} ${maxX + 22} ${(y1 + y2) / 2} C${maxX + 14} ${(y1 + y2) / 2} ${maxX + 18} ${y2 + 4} ${maxX + 8} ${y2 + 4}`}
            fill="none" stroke={stroke} strokeWidth="1.8"
          />
          <text x={maxX + 27} y={(y1 + y2) / 2 + 4} fontSize="11.5" fontWeight="800" fill={stroke}>
            {mode === 'sumdiff' ? `${val1}` : '?'} {unit}
          </text>
        </g>
      )}
    </svg>
  )
}

/* ============================================================================
 * 4. KHỐI BẢNG SỐ LIỆU THỐNG KÊ & XÁC SUẤT TOÁN 3
 * ============================================================================ */
export function StatsTableBlock({ b, upd, show, lineArt, selected, onSelectTarget }) {
  const headers = b.headers || ['Tổ', 'Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4']
  const rows = b.rows || [['Số quyển sách', '18', '24', '20', '26']]
  const questions = b.questions || [
    { q: 'Tổ nào đọc được nhiều sách nhất?', ans: 'Tổ 4' },
    { q: 'Cả 4 tổ đọc được tất cả bao nhiêu quyển sách?', ans: '88 quyển' },
  ]
  const prob = b.prob || null

  const setHeader = (c, v) => upd((x) => ({ ...x, headers: headers.map((h, j) => (j === c ? v : h)) }))
  const setCell = (r, c, v) => upd((x) => ({
    ...x,
    rows: rows.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? v : cell)) : row)),
  }))
  const setQ = (idx, patch) => upd((x) => ({
    ...x,
    questions: questions.map((item, j) => (j === idx ? { ...item, ...patch } : item)),
  }))

  const toggleProb = () => upd((x) => ({
    ...x,
    prob: x.prob
      ? null
      : {
          text: 'Trong hộp có 3 bi xanh và 2 bi đỏ. Lấy ngẫu nhiên 1 viên bi. Khả năng lấy được bi vàng là:',
          answer: 'Không thể',
        },
  }))

  return (
    <div className="flex flex-col gap-[0.55em]">
      <div className="no-print flex flex-wrap items-center gap-1.5" style={{ fontSize: '11px' }}>
        <button
          type="button"
          onClick={() => upd((x) => ({
            ...x,
            headers: [...headers, `Cột ${headers.length}`],
            rows: rows.map((r) => [...r, '0']),
          }))}
          className="cursor-pointer rounded border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-700 hover:bg-amber-50"
        >
          + Thêm cột
        </button>
        <button
          type="button"
          onClick={() => upd((x) => ({
            ...x,
            rows: [...rows, headers.map((_, ci) => (ci === 0 ? 'Dòng mới' : '0'))],
          }))}
          className="cursor-pointer rounded border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-700 hover:bg-amber-50"
        >
          + Thêm hàng
        </button>
        <button
          type="button"
          onClick={toggleProb}
          className={`cursor-pointer rounded border px-2 py-0.5 font-bold ${prob ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-amber-50'}`}
        >
          {prob ? '✓ Đang hiện câu Xác suất' : '+ Thêm câu Xác suất (Chắc chắn/Có thể/Không thể)'}
        </button>
      </div>

      {/* Bảng số liệu */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center text-[0.94em]" style={{ border: '1.5px solid #1f2937' }}>
          <thead>
            <tr style={{ background: lineArt ? '#ffffff' : 'var(--soft)' }}>
              {headers.map((h, ci) => (
                <th key={ci} className="border border-slate-800 px-2 py-1 font-extrabold">
                  <Editable value={h} onCommit={(v) => setHeader(ci, v)} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci} className={`border border-slate-800 px-2 py-1 ${ci === 0 ? 'text-left font-bold' : 'font-semibold'}`}>
                    <Editable value={cell} onCommit={(v) => setCell(ri, ci, v)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Câu hỏi phân tích bảng số liệu */}
      <div className="flex flex-col gap-[0.35em]">
        {questions.map((item, idx) => {
          const qSel = selected?.kind === 'blockItem' && selected?.id === b.id && selected?.subId === 'tableQ' && selected?.index === idx
          return (
            <div
              key={idx}
              onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: b.id, kind: 'blockItem', subId: 'tableQ', index: idx }) }}
              className={`sel-item flex flex-wrap items-baseline gap-x-2 px-0.5 ${qSel ? 'is-sel' : ''}`}
            >
              <span className="font-bold" style={{ color: 'var(--accent)' }}>{String.fromCharCode(97 + idx)})</span>
              <Editable value={item.q} onCommit={(v) => setQ(idx, { q: v })} className="font-semibold" />
              <span className="inline-flex min-w-[7em] flex-1 items-end border-b-[0.13em] border-dotted border-slate-600 px-1">
                {show ? (
                  <Editable value={item.ans} onCommit={(v) => setQ(idx, { ans: v })} className="ans" />
                ) : (
                  <span>&nbsp;</span>
                )}
              </span>
            </div>
          )
        })}
      </div>

      {/* Câu Xác suất: Chắc chắn – Có thể – Không thể */}
      {prob && (
        <div
          onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: b.id, kind: 'blockPart', subId: 'prob' }) }}
          className={`sel-item rounded-xl border border-dashed px-3 py-2 ${selected?.kind === 'blockPart' && selected?.id === b.id && selected?.subId === 'prob' ? 'is-sel' : ''}`}
          style={{ borderColor: lineArt ? '#000' : 'var(--accent)', background: lineArt ? '#fff' : 'var(--soft)' }}
        >
          <div className="mb-1.5 font-semibold">
            <Editable value={prob.text} onCommit={(v) => upd((x) => ({ ...x, prob: { ...prob, text: v } }))} />
          </div>
          <div className="flex flex-wrap items-center gap-3 font-bold">
            {['Chắc chắn', 'Có thể', 'Không thể'].map((opt) => {
              const isAns = show && prob.answer === opt
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => upd((x) => ({ ...x, prob: { ...prob, answer: opt } }))}
                  className="inline-flex cursor-pointer items-center gap-1.5"
                >
                  <span
                    className={`box !h-[1.25em] !w-[1.25em] !min-w-0 !rounded-[0.3em] ${isAns ? 'ans !border-rose-600' : ''}`}
                  >
                    {isAns ? '✓' : ''}
                  </span>
                  <span className={isAns ? 'ans' : ''}>{opt}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 5. KHỐI HÌNH TOÁN TRỰC QUAN SVG NHÚNG TRONG PHIẾU (Tự động đổi khi sinh đề mới)
 * ============================================================================ */
export function VizRowBlock({ b, setItem, show, lineArt, selected, onSelectTarget }) {
  const items = b.items || []
  const cols = Math.min(3, Math.max(1, items.length))
  const handleParamChange = (i, it, nextParams, fieldKey) => {
    const patch = { params: nextParams }
    if (it.vizType === 'angleGeo' && it.answerText) {
      const map = { right: 'Góc vuông', acute: 'Góc nhọn', obtuse: 'Góc tù' }
      patch.answerText = map[nextParams.angleType] || it.answerText
    }
    if (it.vizType === 'circleGeo' && it.answerText && nextParams.radiusVal) {
      const m = String(nextParams.radiusVal).match(/([\d.,]+)\s*(.*)/)
      if (m) {
        const r = parseFloat(m[1].replace(',', '.'))
        if (Number.isFinite(r)) patch.answerText = `${r * 2}${m[2] ? ' ' + m[2] : ''}`
      }
    }
    setItem(i, patch, fieldKey ? `viz-${b.id}-${i}-${fieldKey}` : `viz-${b.id}-${i}`)
  }
  const renderSvg = (it) => {
    const p = it.params || {}
    switch (it.vizType) {
      case 'clock': return <ClockSvg p={p} lineArt={lineArt} show={show} />
      case 'fraction': return <FractionSvg p={p} lineArt={lineArt} show={show} />
      case 'flowCalc': return <FlowCalcSvg p={p} lineArt={lineArt} show={show} />
      case 'circleGeo': return <CircleGeoSvg p={p} lineArt={lineArt} />
      case 'angleGeo': return <AngleGeoSvg p={p} lineArt={lineArt} />
      case 'areaGrid': return <AreaGridSvg p={p} lineArt={lineArt} show={show} />
      case 'geo3dMid': return <Geo3dMidSvg p={p} lineArt={lineArt} show={show} />
      case 'measure3': return <Measure3Svg p={p} lineArt={lineArt} show={show} />
      case 'calendar': return <CalendarSvg p={p} lineArt={lineArt} />
      case 'vnMoney': return <VnMoneySvg p={p} lineArt={lineArt} show={show} />
      case 'protractor': return <ProtractorSvg p={p} lineArt={lineArt} show={show} />
      case 'abacus4': return <Abacus4Svg p={p} lineArt={lineArt} show={show} />
      case 'geo4': return <Geo4Svg p={p} lineArt={lineArt} show={show} />
      case 'fracModel4': return <FracModel4Svg p={p} lineArt={lineArt} show={show} />
      case 'prob4': return <Prob4Svg p={p} lineArt={lineArt} show={show} />
      case 'barChart4': return <BarChart4Svg p={p} lineArt={lineArt} show={show} />
      default: return null
    }
  }
  return (
    <div className="grid gap-[0.8em]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it, i) => {
        const isSel = selected?.kind === 'blockItem' && selected?.id === b.id && selected?.subId === 'item' && selected?.index === i
        return (
          <div
            key={i}
            onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: b.id, kind: 'blockItem', subId: 'item', index: i }) }}
            className={`sel-item relative flex flex-col items-center rounded-xl border border-slate-200/90 bg-white/85 px-2 py-1.5 ${isSel ? 'is-sel' : ''}`}
            style={{ borderColor: lineArt ? '#000000' : undefined }}
          >
            {isSel && it.vizType && (
              <div
                data-html2canvas-ignore="true"
                onMouseDown={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                style={{ opacity: 1, pointerEvents: 'auto' }}
                className="no-print print:hidden pointer-events-auto absolute bottom-full right-0 z-40 pb-1.5"
              >
                <MathParamControl
                  vizType={it.vizType}
                  params={it.params || {}}
                  selected={isSel}
                  compact
                  onChange={(nextParams, fieldKey) => handleParamChange(i, it, nextParams, fieldKey)}
                />
              </div>
            )}
          <div className="flex w-full items-center justify-center" style={{ height: `${it.h || 115}px` }}>
            {renderSvg(it)}
          </div>
          {it.caption && (
            <div className="mt-1 text-center text-[0.86em] font-bold text-slate-800">
              <Editable value={it.caption} onCommit={(v) => setItem(i, { caption: v })} />
            </div>
          )}
          {it.answerText && (
            <div className="mt-0.5 text-center text-[0.84em] font-semibold">
              {it.answerPrefix && <span>{it.answerPrefix} </span>}
              <span className="inline-block min-w-[4.5em] border-b-[0.12em] border-dotted border-slate-600 px-1">
                {show ? <span className="ans">{it.answerText}</span> : <span>&nbsp;</span>}
              </span>
            </div>
          )}
        </div>
        )
      })}
    </div>
  )
}
