import React, { createContext, useContext, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, GripVertical, Minus, Plus, Trash2 } from 'lucide-react'
import Editable from './Editable'
import IconSlot from './IconSlot'
import Movable from './Movable'
import { markTransformEnd } from './CanvasLayer'
import { Face, Icon } from './icons'
import { ChainBlock, ColorByBlock, MazeBlock, McqBlock, MeasureBlock, SpotFixBlock } from './NewBlocks'
import { ExprBlock, LongDivisionBlock, SegmentDiagramSvg, StatsTableBlock, VizRowBlock } from './Grade3Blocks'
import {
  AreaCompareBlock, CipherBlock, MiniMarketBlock, MulWheelBlock,
  PlaceValueBlock, ProbBoxBlock, PyramidBlock, RaceChainBlock,
  RobotQuizBlock, RomanMazeBlock, RoundMachineBlock,
} from './Grade3ActivityBlocks'
import {
  BarChartBlock, ConvenientBlock, DiscoveryBoxBlock, FracOpsBlock, PlaceClassBlock, TallyProbBlock, UnitConv4Block,
} from './Grade4Blocks'
import {
  Balance4Block, BoardRace4Block, Crossword4Block, FracWheel4Block, Invoice4Block,
  LogicQuiz4Block, Maze4Block, RobotEst4Block, SelfEval4Block, UnitStation4Block,
} from './Grade4ActivityBlocks'
import { calcVertical, computeLongMultiplication, evalExpr } from '../lib/math'

export const SheetCtx = createContext(null)
const useC = () => useContext(SheetCtx)

function useSubSelect(blockId) {
  const { selected, onSelectTarget } = useC()
  const isPart = (subId) => selected?.kind === 'blockPart' && selected?.id === blockId && selected?.subId === subId
  const isItem = (index, subId = 'item') => selected?.kind === 'blockItem' && selected?.id === blockId && selected?.subId === subId && selected?.index === index
  const pickPart = (subId) => (e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockPart', subId }) }
  const pickItem = (index, subId = 'item') => (e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockItem', subId, index }) }
  return { isPart, isItem, pickPart, pickItem }
}

function Box({ ans, wide, onAns }) {
  const { show } = useC()
  return (
    <span className={`box ${wide ? 'box-wide' : ''}`}>
      {show && ans !== '' && ans != null && (onAns
        ? <Editable value={String(ans)} onCommit={onAns} className="ans" />
        : <span className="ans">{ans}</span>)}
    </span>
  )
}

const Stepper = ({ onMinus, onPlus, label }) => (
  <span className="no-print ml-1 inline-flex items-center gap-0.5 align-middle" style={{ fontSize: '12px' }}>
    <button type="button" aria-label={`Giảm ${label}`} onClick={onMinus} className="tbtn !h-5 !w-5"><Minus size={11} /></button>
    <button type="button" aria-label={`Tăng ${label}`} onClick={onPlus} className="tbtn !h-5 !w-5"><Plus size={11} /></button>
  </span>
)

function Cell({ c, onT, onA, circle }) {
  const { show } = useC()
  if (c.a !== undefined) {
    return <span className={`box ${circle ? 'box-circle' : ''}`}>{show && <Editable value={c.a} onCommit={onA} className="ans" />}</span>
  }
  return circle
    ? <span className="box box-circle box-given"><Editable value={c.t} onCommit={onT} /></span>
    : <Editable value={c.t} onCommit={onT} className="given-num" />
}

function FillItem({ it, set }) {
  const { lineArt } = useC()
  if (it.k === 'eq') {
    const v = evalExpr(it.left)
    return (
      <span className="inline-flex items-center gap-[0.35em] whitespace-nowrap">
        <Editable value={it.left} onCommit={(t) => set({ left: t })} /> <span>=</span>
        <Box ans={v != null ? v : it.ans} />{it.unit && <span>{it.unit}</span>}
      </span>
    )
  }
  if (it.k === 'eq2') {
    return (
      <span className="inline-flex items-center gap-[0.35em]">
        <Editable value={it.pre} onCommit={(t) => set({ pre: t })} /><Box ans={it.ans} onAns={(t) => set({ ans: t })} />
        <Editable value={it.post} onCommit={(t) => set({ post: t })} />
      </span>
    )
  }
  if (it.k === 'cells') {
    const upd = (i, p) => set({ cells: it.cells.map((c, j) => (j === i ? { ...c, ...p } : c)) })
    return (
      <div className={`flex items-end gap-[0.9em] ${it.line ? 'nline' : ''}`}>
        {it.cells.map((c, i) => (
          <span key={i} className="flex flex-col items-center">
            {it.line && <span className="tick" />}
            <Cell c={c} onT={(t) => upd(i, { t })} onA={(a) => upd(i, { a })} />
          </span>
        ))}
        {it.line && <span className="arrow" />}
      </div>
    )
  }
  if (it.k === 'split') {
    const upd = (i, p) => set({ cells: it.cells.map((c, j) => (j === i ? { ...c, ...p } : c)) })
    return (
      <div className="relative" style={{ width: '9em', height: '6.6em' }}>
        <svg className="absolute inset-0" viewBox="0 0 90 66" width="100%" height="100%" aria-hidden="true">
          <path d="M45 24L22 44M45 24L68 44" stroke="#475569" strokeWidth="2" />
        </svg>
        {[['3.1em', '0em'], ['0.2em', '3.7em'], ['6em', '3.7em']].map(([l, t], i) => (
          <span key={i} className="absolute" style={{ left: l, top: t }}>
            <Cell circle c={it.cells[i]} onT={(x) => upd(i, { t: x })} onA={(a) => upd(i, { a })} />
          </span>
        ))}
      </div>
    )
  }
  if (it.k === 'count') {
    return (
      <div className="flex flex-wrap items-center gap-x-[0.3em]">
        <span className="inline-flex flex-wrap items-center gap-[0.1em]" style={{ maxWidth: '24em' }}>
          {Array.from({ length: it.n }).map((_, i) => <Icon key={i} name={it.icon} size="1.7em" lineArt={lineArt} />)}
        </span>
        <Stepper label="số hình" onMinus={() => set({ n: Math.max(1, it.n - 1) })} onPlus={() => set({ n: Math.min(20, it.n + 1) })} />
        <span className="ml-2 inline-flex items-center gap-[0.35em]">Có <Box ans={it.n} />
          <Editable value={it.label} onCommit={(t) => set({ label: t })} placeholder="" /></span>
      </div>
    )
  }
  if (it.k === 'groups') {
    const sum = Array.from({ length: it.groups }).map(() => it.per).join(' + ')
    return (
      <div>
        <div className="flex flex-wrap items-center gap-[0.5em]">
          {Array.from({ length: it.groups }).map((_, g) => (
            <span key={g} className="group-oval">{Array.from({ length: it.per }).map((__, i) => <Icon key={i} name={it.icon} size="1.5em" lineArt={lineArt} />)}</span>
          ))}
          <Stepper label="số nhóm" onMinus={() => set({ groups: Math.max(1, it.groups - 1) })} onPlus={() => set({ groups: Math.min(6, it.groups + 1) })} />
        </div>
        <div className="mt-[0.3em] flex flex-wrap items-center gap-x-[1.2em] gap-y-1">
          <span className="inline-flex items-center gap-[0.35em]">{sum} = <Box ans={it.per * it.groups} /></span>
          <span className="inline-flex items-center gap-[0.35em]">{it.per} × {it.groups} = <Box ans={it.per * it.groups} /></span>
        </div>
      </div>
    )
  }
  return null
}

const WIDTHS = { eq: '31%', eq2: '48%', count: '100%', groups: '100%', cells: '100%', split: 'auto' }

function FillBlock({ b, setItem }) {
  const { zoom, moveMode } = useC()
  const { isItem, pickItem } = useSubSelect(b.id)
  return (
    <div className="flex flex-wrap items-center gap-x-[1.2em] gap-y-[0.9em]">
      {(b.items || []).map((it, i) => (
        <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} style={{ width: WIDTHS[it.k] }} className="min-w-0">
          <div onMouseDown={pickItem(i)} className={`sel-item inline-block px-0.5 ${isItem(i) ? 'is-sel' : ''}`}>
            <FillItem it={it} set={(p) => setItem(i, p)} />
          </div>
        </Movable>
      ))}
    </div>
  )
}

function VerticalBlock({ b, setItem }) {
  const { show, zoom, moveMode, lineStyle } = useC()
  const { isItem, pickItem } = useSubSelect(b.id)
  const padDigits = (val, cols, shift = 0) => {
    const s = String(val ?? '').replace(/\s+/g, '').trim()
    const chars = s.split('')
    for (let k = 0; k < shift; k++) chars.push('')
    while (chars.length < cols) chars.unshift('')
    return chars.slice(-cols)
  }
  const cycleOp = (op) => (op === '+' ? '−' : op === '−' ? '×' : '+')
  return (
    <div className="flex flex-wrap gap-x-[2.0em] gap-y-[1.1em]">
      {(b.items || []).map((it, i) => {
        const res = calcVertical(it.a, it.b, it.op)
        const isMul2 = (it.op === '×' || it.op === '*') && String(it.b ?? '').replace(/\s+/g, '').length >= 2
        const mulInfo = isMul2 ? computeLongMultiplication(it.a, it.b) : null
        const cleanA = String(it.a ?? '').replace(/\s+/g, '')
        const cleanB = String(it.b ?? '').replace(/\s+/g, '')
        const cols = Math.max(cleanA.length, cleanB.length, res != null ? String(res).length : 0, 2)
        const dA = padDigits(cleanA, cols)
        const dB = padDigits(cleanB, cols)
        const dR = res != null ? padDigits(res, cols) : []
        const cellW = cols >= 7 ? '0.88em' : '1.0em'
        const gridCols = `1.1em repeat(${cols}, ${cellW})`
        return (
          <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} className="vcalc-grid-wrap">
            <div onMouseDown={pickItem(i)} className={`sel-item px-0.5 ${isItem(i) ? 'is-sel' : ''}`}>
            <div className="vcalc-grid" style={{ gridTemplateColumns: gridCols }}>
              {/* Cột dấu phép tính căn giữa theo chiều dọc giữa 2 số */}
              <button
                type="button"
                className="vop-cell cursor-pointer"
                style={{ gridColumn: 1, gridRow: '1 / span 2' }}
                title="Bấm để đổi dấu + / − / ×"
                onClick={() => setItem(i, { op: cycleOp(it.op) })}
              >
                {it.op}
              </button>
              {/* Hàng số thứ nhất */}
              <div className="vrow-edit" style={{ gridColumn: `2 / span ${cols}`, gridRow: 1 }}>
                <Editable value={String(it.a)} onCommit={(t) => setItem(i, { a: t })} className="sr-edit" />
                <div className="vdigits" style={{ gridTemplateColumns: `repeat(${cols}, ${cellW})` }}>
                  {dA.map((ch, ci) => <span key={ci} className="vdigit">{ch}</span>)}
                </div>
              </div>
              {/* Hàng số thứ hai */}
              <div className="vrow-edit" style={{ gridColumn: `2 / span ${cols}`, gridRow: 2 }}>
                <Editable value={String(it.b)} onCommit={(t) => setItem(i, { b: t })} className="sr-edit" />
                <div className="vdigits" style={{ gridTemplateColumns: `repeat(${cols}, ${cellW})` }}>
                  {dB.map((ch, ci) => <span key={ci} className="vdigit">{ch}</span>)}
                </div>
              </div>
            </div>
            <div className="vline" />
            {isMul2 ? (
              <div className={lineStyle === 'oly4' ? 'oly4-box' : 'grid-paper'} style={{ minHeight: '24mm' }}>
                {show && mulInfo && (
                  <>
                    {mulInfo.partials.map((pt, pi) => {
                      const dP = padDigits(pt.text, cols, pt.shift)
                      return (
                        <div key={pi} style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: '1.35em' }}>
                          {dP.map((ch, ci) => (
                            <span key={ci} className="vdigit ans" style={{ gridColumn: ci + 2 }}>{ch}</span>
                          ))}
                        </div>
                      )
                    })}
                    <div className="vline my-[1px]" />
                    <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: '1.4em' }}>
                      {dR.map((ch, ci) => (
                        <span key={ci} className="vdigit ans font-extrabold" style={{ gridColumn: ci + 2 }}>{ch}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div
                className={`vans ${lineStyle === 'oly4' ? 'oly4-box' : 'grid-paper'}`}
                style={{ minHeight: '11mm', display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center' }}
              >
                {show && res != null && dR.map((ch, ci) => (
                  <span key={ci} className="vdigit ans" style={{ gridColumn: ci + 2 }}>{ch}</span>
                ))}
              </div>
            )}
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

function CompareBlock({ b, setItem }) {
  const { show, zoom, moveMode } = useC()
  const { isItem, pickItem } = useSubSelect(b.id)
  return (
    <div className="flex flex-wrap gap-x-[1.6em] gap-y-[0.9em]">
      {(b.items || []).map((it, i) => {
        const l = evalExpr(it.l), r = evalExpr(it.r)
        const sym = l != null && r != null ? (l > r ? '>' : l < r ? '<' : '=') : ''
        return (
          <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} className="inline-flex items-center gap-[0.4em] whitespace-nowrap" style={{ width: '47%' }}>
            <span onMouseDown={pickItem(i)} className={`sel-item inline-flex items-center gap-[0.4em] px-0.5 ${isItem(i) ? 'is-sel' : ''}`}>
              <Editable value={it.l} onCommit={(t) => setItem(i, { l: t })} />
              <span className="box box-sym">{show && <span className="ans">{sym}</span>}</span>
              <Editable value={it.r} onCommit={(t) => setItem(i, { r: t })} />
            </span>
          </Movable>
        )
      })}
    </div>
  )
}

function TrueFalseBlock({ b, setItem }) {
  const { show, zoom, moveMode } = useC()
  const { isItem, pickItem } = useSubSelect(b.id)
  return (
    <div className="flex flex-col gap-[0.6em]">
      {(b.items || []).map((it, i) => {
        const [lhs, rhs] = String(it.text).split('=')
        const l = rhs !== undefined ? evalExpr(lhs) : null, r = rhs !== undefined ? evalExpr(rhs) : null
        const auto = typeof it.v !== 'boolean' && l != null && r != null
        const val = auto ? l === r : it.v
        return (
          <Movable key={i} pos={it.pos} onMove={(pos) => setItem(i, { pos })} zoom={zoom} moveMode={moveMode} className="flex items-center gap-[0.6em]">
            <div onMouseDown={pickItem(i)} className={`sel-item flex flex-1 items-center gap-[0.6em] px-0.5 ${isItem(i) ? 'is-sel' : ''}`}>
              <span className="box box-circle">
                {show && val != null && (auto
                  ? <span className="ans">{val ? 'Đ' : 'S'}</span>
                  : <button type="button" className="ans cursor-pointer" title="Đổi đáp án" onClick={() => setItem(i, { v: !it.v })}>{val ? 'Đ' : 'S'}</button>)}
              </span>
              <Editable value={it.text} onCommit={(t) => setItem(i, { text: t })} />
            </div>
          </Movable>
        )
      })}
    </div>
  )
}

function answerMap(b) {
  if (b.useMap && Array.isArray(b.map)) return b.map
  return (b.left || []).map((l, i) => {
    const v = evalExpr(l.label)
    if (v != null) { const j = (b.right || []).findIndex((r) => evalExpr(r.label) === v); if (j >= 0) return j }
    return b.map?.[i] ?? i
  })
}

function MatchBlock({ b, upd }) {
  const { show } = useC()
  const { isItem, pickItem } = useSubSelect(b.id)
  const n = Math.max((b.left || []).length, (b.right || []).length, 1)
  const map = answerMap(b)
  const setSide = (side, i, p) => upd((x) => ({ ...x, [side]: x[side].map((o, j) => (j === i ? { ...o, ...p } : o)) }))
  return (
    <div className="flex" style={{ height: `${n * 4.3}em` }}>
      <div style={{ width: '40%' }}>
        {(b.left || []).map((o, i) => (
          <div key={i} onMouseDown={pickItem(i, 'matchPair')} className={`match-cell sel-item justify-end pr-[0.9em] ${isItem(i, 'matchPair') ? 'is-sel' : ''}`} style={{ height: '4.3em' }}>
            <IconSlot name={o.icon} onChange={(icon) => setSide('left', i, { icon })} size="2.6em" />
            <Editable value={o.label} onCommit={(t) => setSide('left', i, { label: t })} className="min-w-[1.5em]" />
            <span className="dot absolute right-0" />
          </div>
        ))}
      </div>
      <svg className="pointer-events-none" style={{ width: '20%', height: '100%' }} viewBox={`0 0 100 ${n}`} preserveAspectRatio="none" aria-hidden="true">
        {show && map.map((rawJ, i) => {
          const j = Math.max(0, Math.min(n - 1, Number(rawJ) || 0))
          return (
            <line
              key={i}
              x1="0"
              y1={i + 0.5}
              x2="100"
              y2={j + 0.5}
              stroke="#e11d48"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          )
        })}
      </svg>
      <div style={{ width: '40%' }}>
        {(b.right || []).map((o, i) => (
          <div key={i} className="match-cell pl-[0.9em]" style={{ height: '4.3em' }}>
            <span className="dot absolute left-0" />
            <Editable value={o.label} onCommit={(t) => setSide('right', i, { label: t })} className="min-w-[1.5em]" />
            <IconSlot name={o.icon} onChange={(icon) => setSide('right', i, { icon })} size="2.6em" />
          </div>
        ))}
      </div>
    </div>
  )
}

function Lines({ n, texts, onText, linePos, onMoveLine }) {
  const { show, zoom, moveMode, lineStyle } = useC()
  const cls = lineStyle === 'oly4' ? 'dline dline-oly4' : 'dline'
  return (
    <div>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className={cls}>
          {show && texts?.[i] != null && (
            <Movable pos={linePos?.[`sum_${i}`]} onMove={(pos) => onMoveLine(`sum_${i}`, pos)} zoom={zoom} moveMode={moveMode}>
              <Editable value={texts[i]} onCommit={(t) => onText(i, t)} className="ans" />
            </Movable>
          )}
        </div>
      ))}
    </div>
  )
}

const WORD_MODES = [
  ['blank', 'Trống hoàn toàn'],
  ['hint', 'Gợi ý mờ (HS yếu)'],
  ['answer', 'Đáp án GV'],
]

function buildHintCalc(calc) {
  const m = String(calc || '').match(/(\([^)]+\))/)
  const unit = m ? m[1] : '(……)'
  const opM = String(calc || '').match(/[+−×÷-]/)
  const op = opM ? opM[0] : '…'
  return `……… ${op} ……… = ……… ${unit}`
}

function buildHintAnswer(ans) {
  const m = String(ans || '').match(/Đáp số:\s*\d+\s*(.+?)\.?$/i)
  const unit = m ? m[1] : '…………'
  return `Đáp số: ……… ${unit}.`
}

function WordBlock({ b, upd }) {
  const { show, zoom, moveMode, lineStyle, lineArt, selected: cCur, onSelectTarget: cSel } = useC()
  const setSum = (i, t) => upd((x) => ({ ...x, sum: (x.sum || []).map((s, j) => (j === i ? t : s)) }))
  const setLinePos = (key, pos) => upd((x) => ({ ...x, linePos: { ...(x.linePos || {}), [key]: pos } }), `lp_${key}`)

  // Hỗ trợ 1 bước tính (3 dòng), 2 bước tính (5–6 dòng) và 3 bước tính (7–8 dòng)
  const stepCount = b.steps === 3 ? 3 : b.steps === 2 ? 2 : 1
  const twoStep = stepCount >= 2
  const threeStep = stepCount === 3
  const legacySol = Array.isArray(b.sol) ? b.sol : []
  const stmt1 = b.solutionStatement ?? (legacySol.length >= 3 ? legacySol[0] : 'Số lượng cần tìm là:')
  const calc1 = b.calculation ?? (legacySol.length >= 3 ? legacySol[1] : legacySol[0] || '')
  const stmt2 = b.solutionStatement2 ?? 'Bước 2:'
  const calc2 = b.calculation2 ?? ''
  const stmt3 = b.solutionStatement3 ?? 'Bước 3:'
  const calc3 = b.calculation3 ?? ''
  const ans = b.finalAnswer ?? (legacySol.length >= 3 ? legacySol[2] : legacySol[1] || '')
  const minLines = threeStep ? 7 : twoStep ? 5 : 3
  const totalLines = Math.max(minLines, b.lines || (threeStep ? 8 : twoStep ? 6 : 4))

  const showDiagram = !!b.showDiagram
  const diag = b.diagram || { mode: 'times', label1: 'Phần 1', label2: 'Phần 2', val1: '18', val2: '6', unit: '', factor: 3, showTotal: true }
  const setDiag = (patch) => upd((x) => ({ ...x, diagram: { ...diag, ...patch } }))

  // Chế độ hiển thị Bài giải: đồng bộ 100% theo nút Đáp án GV trên Topbar
  const activeMode = show ? 'answer' : (b.displayMode === 'hint' ? 'hint' : 'blank')
  const lineCls = lineStyle === 'oly4' ? 'dline dline-oly4' : 'dline'

  return (
    <div>
      <div className="mb-[0.3em]"><Editable value={b.text} multiline onCommit={(t) => upd((x) => ({ ...x, text: t }))} /></div>
      <div className="no-print mb-1.5 flex flex-wrap items-center gap-1" style={{ fontSize: '11px' }}>
        <span className="font-bold text-slate-500">Bài giải:</span>
        {WORD_MODES.map(([m, lb]) => (
          <button
            key={m}
            type="button"
            onClick={() => upd((x) => ({ ...x, displayMode: m }))}
            className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${activeMode === m ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            {lb}
          </button>
        ))}
        <span className="mx-1 text-slate-300">|</span>
        <button
          type="button"
          onClick={() => upd((x) => ({ ...x, steps: 1, lines: Math.min(x.lines || 4, 4) }))}
          className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${stepCount === 1 ? 'border-teal-500 bg-teal-50 text-teal-800' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
        >
          1 bước
        </button>
        <button
          type="button"
          onClick={() => upd((x) => ({ ...x, steps: 2, lines: Math.max(x.lines || 6, 6) }))}
          className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${stepCount === 2 ? 'border-teal-500 bg-teal-50 text-teal-800' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
        >
          2 bước
        </button>
        <button
          type="button"
          onClick={() => upd((x) => ({ ...x, steps: 3, lines: Math.max(x.lines || 8, 8) }))}
          className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${stepCount === 3 ? 'border-teal-500 bg-teal-50 text-teal-800' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
        >
          3 bước
        </button>
        <button
          type="button"
          onClick={() => upd((x) => ({ ...x, showDiagram: !x.showDiagram }))}
          className={`cursor-pointer rounded-md border px-2 py-0.5 font-bold ${showDiagram ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
        >
          {showDiagram ? '✓ Sơ đồ đoạn thẳng' : '+ Sơ đồ đoạn thẳng'}
        </button>
      </div>

      {showDiagram && (
        <div className="no-print mb-1.5 flex flex-wrap items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/70 px-2 py-1" style={{ fontSize: '11px' }}>
          <span className="font-bold text-emerald-900">Sơ đồ:</span>
          {[['sumdiff', 'Tổng – Hiệu'], ['more', 'Nhiều hơn'], ['less', 'Ít hơn'], ['times', 'Gấp lần'], ['reduce', 'Giảm lần']].map(([m, lb]) => (
            <button key={m} type="button" onClick={() => setDiag({ mode: m })}
              className={`cursor-pointer rounded border px-1.5 py-0.5 font-bold ${diag.mode === m ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-emerald-200 bg-white text-slate-700'}`}>
              {lb}
            </button>
          ))}
          {(diag.mode === 'times' || diag.mode === 'reduce') && (
            <label className="inline-flex items-center gap-1 font-bold text-slate-700">
              Số lần:
              <select value={diag.factor || 3} onChange={(e) => setDiag({ factor: Number(e.target.value) })} className="rounded border border-slate-300 bg-white px-1 py-0.5">
                {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
          )}
          <input value={diag.label1 || ''} onChange={(e) => setDiag({ label1: e.target.value })} placeholder="Nhãn 1" className="w-16 rounded border border-slate-300 bg-white px-1 py-0.5" />
          <input value={diag.val1 ?? ''} onChange={(e) => setDiag({ val1: e.target.value })} placeholder="Số 1" className="w-12 rounded border border-slate-300 bg-white px-1 py-0.5" />
          <input value={diag.label2 || ''} onChange={(e) => setDiag({ label2: e.target.value })} placeholder="Nhãn 2" className="w-16 rounded border border-slate-300 bg-white px-1 py-0.5" />
          {(diag.mode === 'more' || diag.mode === 'less' || diag.mode === 'sumdiff') && (
            <input value={diag.val2 ?? ''} onChange={(e) => setDiag({ val2: e.target.value })} placeholder={diag.mode === 'sumdiff' ? 'Hiệu' : 'Hơn/kém'} className="w-12 rounded border border-slate-300 bg-white px-1 py-0.5" />
          )}
          <input value={diag.unit || ''} onChange={(e) => setDiag({ unit: e.target.value })} placeholder="Đơn vị" className="w-14 rounded border border-slate-300 bg-white px-1 py-0.5" />
          <label className="inline-flex cursor-pointer items-center gap-1 font-bold text-slate-700">
            <input type="checkbox" checked={diag.showTotal !== false} onChange={(e) => setDiag({ showTotal: e.target.checked })} /> Ngoặc tổng ?
          </label>
        </div>
      )}

      <div
        className="grid gap-[1em]"
        style={{ gridTemplateColumns: !b.hideSummary && !b.hideSolution ? (showDiagram ? '42% 1fr' : '38% 1fr') : '1fr' }}
      >
        {!b.hideSummary && (
          <div
            onMouseDown={(e) => { e.stopPropagation(); cSel?.({ id: b.id, kind: 'blockPart', subId: 'wordSummary' }) }}
            className={`word-box sel-item ${cCur?.kind === 'blockPart' && cCur?.id === b.id && cCur?.subId === 'wordSummary' ? 'is-sel' : ''}`}
          >
            <div className="word-label text-center font-extrabold">Tóm tắt</div>
            {showDiagram ? (
              <div className="pt-1">
                <SegmentDiagramSvg diagram={diag} lineArt={lineArt} />
              </div>
            ) : (
              <Lines n={b.sumLines || 3} texts={b.sum} onText={setSum} linePos={b.linePos} onMoveLine={setLinePos} />
            )}
          </div>
        )}
        {!b.hideSolution && (
          <div
            onMouseDown={(e) => { e.stopPropagation(); cSel?.({ id: b.id, kind: 'blockPart', subId: 'wordSolution' }) }}
            className={`word-box sel-item ${cCur?.kind === 'blockPart' && cCur?.id === b.id && cCur?.subId === 'wordSolution' ? 'is-sel' : ''}`}
          >
            <div className="word-label text-center font-extrabold">Bài giải</div>
          <div>
            {Array.from({ length: totalLines }).map((_, i) => {
              const isStmtRow = threeStep ? (i === 0 || i === 2 || i === 4) : twoStep ? (i === 0 || i === 2) : i === 0
              const ansRow = threeStep ? 6 : twoStep ? 4 : 2
              return (
                <div
                  key={i}
                  className={`${lineCls} ${isStmtRow ? 'justify-start' : 'justify-center text-center'}`}
                  style={isStmtRow ? { paddingLeft: '20px' } : undefined}
                >
                  {activeMode === 'answer' && i === 0 && (
                    <Movable pos={b.linePos?.sol_0} onMove={(pos) => setLinePos('sol_0', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={stmt1} onCommit={(t) => upd((x) => ({ ...x, solutionStatement: t }))} className="ans" />
                    </Movable>
                  )}
                  {activeMode === 'answer' && i === 1 && (
                    <Movable pos={b.linePos?.sol_1} onMove={(pos) => setLinePos('sol_1', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={calc1} onCommit={(t) => upd((x) => ({ ...x, calculation: t }))} className="ans" />
                    </Movable>
                  )}
                  {activeMode === 'answer' && twoStep && i === 2 && (
                    <Movable pos={b.linePos?.sol_2} onMove={(pos) => setLinePos('sol_2', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={stmt2} onCommit={(t) => upd((x) => ({ ...x, solutionStatement2: t }))} className="ans" />
                    </Movable>
                  )}
                  {activeMode === 'answer' && twoStep && i === 3 && (
                    <Movable pos={b.linePos?.sol_3} onMove={(pos) => setLinePos('sol_3', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={calc2} onCommit={(t) => upd((x) => ({ ...x, calculation2: t }))} className="ans" />
                    </Movable>
                  )}
                  {activeMode === 'answer' && threeStep && i === 4 && (
                    <Movable pos={b.linePos?.sol_4} onMove={(pos) => setLinePos('sol_4', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={stmt3} onCommit={(t) => upd((x) => ({ ...x, solutionStatement3: t }))} className="ans" />
                    </Movable>
                  )}
                  {activeMode === 'answer' && threeStep && i === 5 && (
                    <Movable pos={b.linePos?.sol_5} onMove={(pos) => setLinePos('sol_5', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={calc3} onCommit={(t) => upd((x) => ({ ...x, calculation3: t }))} className="ans" />
                    </Movable>
                  )}
                  {activeMode === 'answer' && i === ansRow && (
                    <Movable pos={b.linePos?.sol_ans} onMove={(pos) => setLinePos('sol_ans', pos)} zoom={zoom} moveMode={moveMode}>
                      <Editable value={ans} onCommit={(t) => upd((x) => ({ ...x, finalAnswer: t }))} className="ans" />
                    </Movable>
                  )}

                  {activeMode === 'hint' && i === 0 && <span className="hint-text">Lời giải 1: …………………………………… là:</span>}
                  {activeMode === 'hint' && i === 1 && <span className="hint-text">{buildHintCalc(calc1)}</span>}
                  {activeMode === 'hint' && twoStep && i === 2 && <span className="hint-text">Lời giải 2: …………………………………… là:</span>}
                  {activeMode === 'hint' && twoStep && i === 3 && <span className="hint-text">{buildHintCalc(calc2 || calc1)}</span>}
                  {activeMode === 'hint' && threeStep && i === 4 && <span className="hint-text">Lời giải 3: …………………………………… là:</span>}
                  {activeMode === 'hint' && threeStep && i === 5 && <span className="hint-text">{buildHintCalc(calc3 || calc2)}</span>}
                  {activeMode === 'hint' && i === ansRow && <span className="hint-text">{buildHintAnswer(ans)}</span>}
                </div>
              )
            })}
          </div>
        </div>
        )}
      </div>
    </div>
  )
}

function EvalBadge({ kind, size = '1.9em', lineArt = false }) {
  const stroke = lineArt ? '#000000' : kind === 'excellent' ? '#b45309' : kind === 'good' ? '#0369a1' : '#c2410c'
  const fill = lineArt ? '#ffffff' : kind === 'excellent' ? '#fef08a' : kind === 'good' ? '#bae6fd' : '#fed7aa'
  const inner = lineArt ? '#000000' : kind === 'excellent' ? '#d97706' : kind === 'good' ? '#0284c7' : '#ea580c'
  return (
    <svg viewBox="0 0 40 40" style={{ width: size, height: size, flex: 'none' }} aria-hidden="true">
      {kind === 'excellent' && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="20" cy="17" r="11" fill={fill} />
          <path d="M20 9.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z" fill={lineArt ? '#ffffff' : '#f59e0b'} stroke={stroke} strokeWidth="1.6" />
          <path d="M14 27l-2.5 9 6-3 2.5 3.5" fill="none" />
          <path d="M26 27l2.5 9-6-3-2.5 3.5" fill="none" />
        </g>
      )}
      {kind === 'good' && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="20" cy="20" r="14" fill={fill} />
          <path d="M13 20.5l4.8 4.8 9.2-10" fill="none" stroke={inner} strokeWidth="3.2" />
        </g>
      )}
      {kind === 'practice' && (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="20" cy="20" r="14" fill={fill} />
          <circle cx="20" cy="20" r="8" fill="#ffffff" />
          <circle cx="20" cy="20" r="3" fill={inner} />
          <path d="M20 6v4M20 30v4M6 20h4M30 20h4" stroke={stroke} strokeWidth="1.8" />
        </g>
      )}
    </svg>
  )
}

function SelfEvalCard({ blockId, title, onTitle, note, onNote, hideNote, hiddenLevels = [], lineArt, onHide, onDelete, selectableCard = false }) {
  const { selected, onSelectTarget } = useC()
  const isCardSel = selectableCard && selected?.kind === 'blockPart' && selected?.id === blockId && selected?.subId === 'evalCard'
  const isNoteSel = selected?.kind === 'blockPart' && selected?.id === blockId && selected?.subId === 'evalNote'
  const levels = [
    ['excellent', 'Hoàn thành xuất sắc'],
    ['good', 'Làm tốt'],
    ['practice', 'Cần ôn lại'],
  ].filter(([k]) => !hiddenLevels.includes(k))
  return (
    <div
      onMouseDown={selectableCard ? (e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockPart', subId: 'evalCard' }) } : undefined}
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      className={`foot-card group/card relative ${selectableCard ? 'sel-item' : ''} ${isCardSel ? 'is-sel' : ''}`}
    >
      {(onHide || onDelete) && (
        <div className="no-print absolute right-1.5 top-1 hidden items-center gap-0.5 rounded-lg border border-slate-200 bg-white/95 px-1 py-0.5 shadow group-hover/card:flex" style={{ fontSize: '11px' }}>
          {onHide && <button type="button" onClick={onHide} title="Ẩn khung này" aria-label="Ẩn khung Góc tự đánh giá" className="tbtn !h-6 !w-6"><EyeOff size={12} /></button>}
          {onDelete && <button type="button" onClick={onDelete} title="Xóa (Delete / Backspace)" aria-label="Xóa khung Góc tự đánh giá" className="tbtn !h-6 !w-6 !text-rose-600"><Trash2 size={12} /></button>}
        </div>
      )}
      <div className="flex items-center justify-between gap-2">
        <div className="font-head font-bold" style={{ color: 'var(--accent)' }}>
          <Editable value={title || 'Góc tự đánh giá & Chinh phục'} onCommit={onTitle} />
        </div>
        <span className="text-[0.68em] font-semibold italic opacity-75">Tích ✓ vào mức em đạt</span>
      </div>
      {levels.length > 0 && (
        <div className="mt-1.5 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${levels.length}, minmax(0, 1fr))` }}>
          {levels.map(([k, l]) => {
            const lvSel = selected?.kind === 'blockItem' && selected?.id === blockId && selected?.subId === 'evalLevel' && selected?.index === k
            return (
              <div
                key={k}
                onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockItem', subId: 'evalLevel', index: k }) }}
                className={`sel-item flex flex-col items-center rounded-lg border border-dashed border-slate-300/80 bg-white/75 px-1 py-1 text-[0.74em] font-bold leading-tight ${lvSel ? 'is-sel' : ''}`}
              >
                <EvalBadge kind={k} size="2.05em" lineArt={lineArt} />
                <span className="mt-0.5 text-center">{l}</span>
                <span className="box mt-1 !h-[1.25em] !w-[1.25em] !min-w-0 !rounded-[0.3em]" />
              </div>
            )
          })}
        </div>
      )}
      {!hideNote && (
        <div
          onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockPart', subId: 'evalNote' }) }}
          className={`sel-item mt-1.5 border-t border-dashed border-slate-300/80 pt-1 text-[0.75em] font-semibold text-slate-700 ${isNoteSel ? 'is-sel' : ''}`}
        >
          <Editable value={note ?? 'Bài em thấy thú vị nhất / cần hỏi thêm: …………………………'} onCommit={onNote} />
        </div>
      )}
    </div>
  )
}

function PraiseCard({ blockId, title, onTitle, praise, onPraise, stars, onStars, hideStars, lineArt, onHide, onDelete, selectableCard = false }) {
  const { selected, onSelectTarget } = useC()
  const isCardSel = selectableCard && selected?.kind === 'blockPart' && selected?.id === blockId && selected?.subId === 'praiseCard'
  const isStarSel = selected?.kind === 'blockPart' && selected?.id === blockId && selected?.subId === 'praiseStars'
  return (
    <div
      onMouseDown={selectableCard ? (e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockPart', subId: 'praiseCard' }) } : undefined}
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      className={`foot-card group/card relative ${selectableCard ? 'sel-item' : ''} ${isCardSel ? 'is-sel' : ''}`}
    >
      {(onHide || onDelete) && (
        <div className="no-print absolute right-1.5 top-1 hidden items-center gap-0.5 rounded-lg border border-slate-200 bg-white/95 px-1 py-0.5 shadow group-hover/card:flex" style={{ fontSize: '11px' }}>
          {onHide && <button type="button" onClick={onHide} title="Ẩn khung này" aria-label="Ẩn khung Nhận xét" className="tbtn !h-6 !w-6"><EyeOff size={12} /></button>}
          {onDelete && <button type="button" onClick={onDelete} title="Xóa (Delete / Backspace)" aria-label="Xóa khung Nhận xét" className="tbtn !h-6 !w-6 !text-rose-600"><Trash2 size={12} /></button>}
        </div>
      )}
      <div className="flex items-center justify-between gap-2">
        <span className="font-head font-bold" style={{ color: 'var(--accent)' }}>
          <Editable value={title || 'Lời nhận xét của thầy/cô'} onCommit={onTitle} />
        </span>
        {!hideStars && (
          <span
            onMouseDown={(e) => { e.stopPropagation(); onSelectTarget?.({ id: blockId, kind: 'blockPart', subId: 'praiseStars' }) }}
            className={`sel-item inline-flex flex-none px-0.5 ${isStarSel ? 'is-sel' : ''}`}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={`${n} sao`} className="cursor-pointer" onClick={() => onStars(stars === n ? 0 : n)}>
                <Icon name="star" size="1.55em" lineArt={lineArt} className={n <= (stars || 0) ? '' : 'star-off'} />
              </button>
            ))}
          </span>
        )}
      </div>
      <div className="min-h-[3.2em]">
        <Editable value={praise || ''} multiline onCommit={onPraise} placeholder="………………………………………………………………………………………………………" />
      </div>
    </div>
  )
}

function FooterBlock({ b, upd, lineArt, onDeleteBlock }) {
  const showEval = b.showEval !== false
  const showPraise = b.showPraise !== false
  const cols = showEval && showPraise ? '1.1fr 1.15fr' : '1fr'
  const removePart = (part) => {
    const nextEval = part === 'eval' ? false : showEval
    const nextPraise = part === 'praise' ? false : showPraise
    if (!nextEval && !nextPraise) onDeleteBlock()
    else upd((x) => ({ ...x, showEval: nextEval, showPraise: nextPraise }))
  }
  return (
    <div>
      {(!showEval || !showPraise) && (
        <div className="no-print mb-1 flex items-center gap-1.5" style={{ fontSize: '11px' }}>
          {!showEval && (
            <button type="button" onClick={() => upd((x) => ({ ...x, showEval: true }))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-600 hover:bg-amber-50">
              <Eye size={12} /> Hiện “Góc tự đánh giá &amp; Chinh phục”
            </button>
          )}
          {!showPraise && (
            <button type="button" onClick={() => upd((x) => ({ ...x, showPraise: true }))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-slate-600 hover:bg-amber-50">
              <Eye size={12} /> Hiện “Lời nhận xét của thầy/cô”
            </button>
          )}
        </div>
      )}
      <div className="grid gap-[0.8em]" style={{ gridTemplateColumns: cols }}>
        {showEval && (
          <SelfEvalCard
            blockId={b.id}
            selectableCard
            title={b.evalTitle}
            onTitle={(t) => upd((x) => ({ ...x, evalTitle: t }))}
            note={b.evalNote}
            onNote={(v) => upd((x) => ({ ...x, evalNote: v }))}
            hideNote={!!b.hideEvalNote}
            hiddenLevels={b.hiddenEvalLevels || []}
            lineArt={lineArt}
            onHide={() => upd((x) => ({ ...x, showEval: false }))}
            onDelete={() => removePart('eval')}
          />
        )}
        {showPraise && (
          <PraiseCard
            blockId={b.id}
            selectableCard
            title={b.praiseTitle}
            onTitle={(t) => upd((x) => ({ ...x, praiseTitle: t }))}
            praise={b.praise}
            onPraise={(v) => upd((x) => ({ ...x, praise: v }))}
            stars={b.stars}
            onStars={(n) => upd((x) => ({ ...x, stars: n }))}
            hideStars={!!b.hideStars}
            lineArt={lineArt}
            onHide={() => upd((x) => ({ ...x, showPraise: false }))}
            onDelete={() => removePart('praise')}
          />
        )}
      </div>
    </div>
  )
}

/* ---------- Khung bài tập + thanh công cụ nổi + menu AI nhanh ---------- */
export const BLOCK_TITLES = {
  fill: 'Điền số', vertical: 'Đặt tính', longdiv: 'Đặt tính chia', expr: 'Giá trị biểu thức',
  compare: 'So sánh', truefalse: 'Đúng / Sai', match: 'Nối hình', word: 'Toán lời văn',
  statstable: 'Bảng số liệu', vizrow: 'Hình trực quan SVG', placevalue: 'Bảng cấu tạo số',
  placeclass: 'Bảng Hàng & Lớp (Triệu)', barchart: 'Biểu đồ cột', tallyprob: 'Kiểm đếm & Xác suất',
  fracops: 'Phân số chuẩn', unitconv4: 'Đổi đơn vị Lớp 4', convenient: 'Tính thuận tiện & Biểu thức chữ',
  discovery: 'Khám phá · Quan sát mẫu',
  g4_crossword: 'Ô chữ Danh nhân', g4_unitstation: 'Trạm đổi đơn vị đa tầng', g4_fracwheel: 'Bánh xe Phân số bằng nhau',
  g4_balance: 'Cân thăng bằng Phân số', g4_robotest: 'Rô-bốt ước lượng', g4_maze4: 'Mê cung Toán 4',
  g4_boardrace: 'Đường đua số đo mini', g4_invoice: 'Hóa đơn Siêu thị Tương lai', g4_logicquiz: 'Thử thách Đố em!',
  g4_selfeval4: 'Góc Tự đánh giá Lớp 4',
  cipher: 'Giải mã mật thư', roundmachine: 'Cỗ máy làm tròn số', mulwheel: 'Vòng quay bảng nhân – chia',
  pyramid: 'Tháp số / Tam giác tích', romanmaze: 'Mê cung Số La Mã', racechain: 'Đường đua Gấp – Giảm',
  areacompare: 'Cắt – Ghép & So sánh S', minimarket: 'Quầy hàng Siêu thị mini', probbox: 'Khung Xác suất',
  robotquiz: 'Góc Rô-bốt đố em',
  chain: 'Chuỗi phép tính', maze: 'Mê cung',
  colorby: 'Tô màu', spotfix: 'Sửa lỗi Rô-bốt', measure: 'Đo lường', mcq: 'Trắc nghiệm',
  selfeval: 'Góc tự đánh giá & Chinh phục', praise: 'Lời nhận xét thầy/cô', footer: 'Chân trang đánh giá',
}

export const isEvalBlock = (type) => type === 'selfeval' || type === 'praise' || type === 'footer' || type === 'g4_selfeval4'

const FLOW_HANDLES = [
  { id: 'nw', cls: '-left-1.5 -top-1.5 cursor-nwse-resize' },
  { id: 'ne', cls: '-right-1.5 -top-1.5 cursor-nesw-resize' },
  { id: 'se', cls: '-right-1.5 -bottom-1.5 cursor-nwse-resize' },
  { id: 'sw', cls: '-left-1.5 -bottom-1.5 cursor-nesw-resize' },
  { id: 'e', cls: '-right-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
  { id: 'w', cls: '-left-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
  { id: 's', cls: 'left-1/2 -bottom-1.5 -translate-x-1/2 cursor-ns-resize' },
]
const clampBlockPt = (pt) => Math.round(Math.max(8, Math.min(36, pt)) * 10) / 10

export function BlockShell({ b, index, exerciseNo, total, freeform = false }) {
  const c = useC()
  const sectionRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const [over, setOver] = useState(false)
  const upd = (fn, key) => c.ub(b.id, fn, key)
  const setItem = (i, p, key) => upd((x) => ({ ...x, items: x.items.map((o, j) => (j === i ? { ...o, ...p } : o)) }), key)

  const startFlowResize = (dir) => (e) => {
    e.stopPropagation()
    e.preventDefault()
    c.onSelect?.(b.id, 'block')
    const el = sectionRef.current
    if (!el) return
    const z = c.zoom || 1
    const rect = el.getBoundingClientRect()
    const parentRect = el.parentElement?.getBoundingClientRect()
    const origW = Math.max(120, rect.width / z)
    const origH = Math.max(48, rect.height / z)
    const maxW = parentRect ? Math.max(origW, parentRect.width / z) : origW
    const origFontPt = Number(b.style?.fontSize) || c.baseFontPt || 13
    const sx = e.clientX
    const sy = e.clientY
    const isCorner = dir.length === 2
    const isHoriz = dir === 'e' || dir === 'w'

    const move = (ev) => {
      const dx = (ev.clientX - sx) / z
      const dy = (ev.clientY - sy) / z
      let nextW = origW
      let nextH = origH
      if (dir.includes('e')) nextW = Math.max(180, Math.min(maxW, origW + dx))
      if (dir.includes('w')) nextW = Math.max(180, Math.min(maxW, origW - dx))
      if (dir.includes('s')) nextH = Math.max(48, origH + dy)
      if (dir.includes('n')) nextH = Math.max(48, origH - dy)

      const stylePatch = {}
      if (isCorner) {
        const wRatio = nextW / origW
        const hRatio = nextH / origH
        // Khi khung đang full-width và người dùng kéo góc xuống/lên, cho phép phóng to/thu nhỏ cỡ chữ theo hướng kéo mạnh hơn
        const ratio = Math.abs(wRatio - 1) >= Math.abs(hRatio - 1) ? wRatio : hRatio
        stylePatch.fontSize = clampBlockPt(origFontPt * ratio)
        stylePatch.boxWidth = nextW >= maxW - 8 ? undefined : Math.round(nextW)
      } else if (isHoriz) {
        stylePatch.boxWidth = nextW >= maxW - 8 ? undefined : Math.round(nextW)
        const ratio = nextW / origW
        if (ratio < 0.85) {
          stylePatch.fontSize = clampBlockPt(origFontPt * (ratio / 0.85))
        }
      } else if (dir === 's') {
        stylePatch.minHeight = Math.round(nextH)
      }

      upd((x) => ({ ...x, style: { ...(x.style || {}), ...stylePatch } }), 'flow-resize')
    }

    const up = () => {
      markTransformEnd()
      c.onSelect?.(b.id, 'block')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('mouseup', up)
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('mouseup', up)
  }

  const evalType = isEvalBlock(b.type)

  const body = {
    fill: <FillBlock b={b} setItem={setItem} />,
    vertical: <VerticalBlock b={b} setItem={setItem} />,
    longdiv: <LongDivisionBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} selected={c.selected} onSelectTarget={c.onSelectTarget} />,
    expr: <ExprBlock b={b} setItem={setItem} show={c.show} lineStyle={c.lineStyle} selected={c.selected} onSelectTarget={c.onSelectTarget} />,
    compare: <CompareBlock b={b} setItem={setItem} />,
    truefalse: <TrueFalseBlock b={b} setItem={setItem} />,
    match: <MatchBlock b={b} upd={upd} />,
    word: <WordBlock b={b} upd={upd} />,
    statstable: <StatsTableBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} selected={c.selected} onSelectTarget={c.onSelectTarget} />,
    vizrow: <VizRowBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} selected={c.selected} onSelectTarget={c.onSelectTarget} />,
    placevalue: <PlaceValueBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    placeclass: <PlaceClassBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    barchart: <BarChartBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    tallyprob: <TallyProbBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    fracops: <FracOpsBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    unitconv4: <UnitConv4Block b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    convenient: <ConvenientBlock b={b} setItem={setItem} show={c.show} lineStyle={c.lineStyle} />,
    discovery: <DiscoveryBoxBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    g4_crossword: <Crossword4Block b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    g4_unitstation: <UnitStation4Block b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    g4_fracwheel: <FracWheel4Block b={b} show={c.show} lineArt={c.lineArt} />,
    g4_balance: <Balance4Block b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    g4_robotest: <RobotEst4Block b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    g4_maze4: <Maze4Block b={b} show={c.show} lineArt={c.lineArt} />,
    g4_boardrace: <BoardRace4Block b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    g4_invoice: <Invoice4Block b={b} setItem={setItem} upd={upd} show={c.show} lineArt={c.lineArt} />,
    g4_logicquiz: <LogicQuiz4Block b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    g4_selfeval4: <SelfEval4Block b={b} upd={upd} lineArt={c.lineArt} />,
    cipher: <CipherBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    roundmachine: <RoundMachineBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    mulwheel: <MulWheelBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    pyramid: <PyramidBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    romanmaze: <RomanMazeBlock b={b} show={c.show} lineArt={c.lineArt} />,
    racechain: <RaceChainBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    areacompare: <AreaCompareBlock b={b} show={c.show} lineArt={c.lineArt} />,
    minimarket: <MiniMarketBlock b={b} setItem={setItem} upd={upd} show={c.show} lineArt={c.lineArt} />,
    probbox: <ProbBoxBlock b={b} setItem={setItem} show={c.show} lineArt={c.lineArt} />,
    robotquiz: <RobotQuizBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    chain: <ChainBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    maze: <MazeBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} />,
    colorby: <ColorByBlock b={b} upd={upd} show={c.show} zoom={c.zoom} moveMode={c.moveMode} />,
    spotfix: <SpotFixBlock b={b} upd={upd} show={c.show} zoom={c.zoom} moveMode={c.moveMode} />,
    measure: <MeasureBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} zoom={c.zoom} moveMode={c.moveMode} />,
    mcq: <McqBlock b={b} upd={upd} show={c.show} lineArt={c.lineArt} zoom={c.zoom} moveMode={c.moveMode} />,
    selfeval: <SelfEvalCard blockId={b.id} title={b.prompt} onTitle={(t) => upd((x) => ({ ...x, prompt: t }))} note={b.evalNote} onNote={(v) => upd((x) => ({ ...x, evalNote: v }))} hideNote={!!b.hideEvalNote} hiddenLevels={b.hiddenEvalLevels || []} lineArt={c.lineArt} />,
    praise: <PraiseCard blockId={b.id} title={b.prompt} onTitle={(t) => upd((x) => ({ ...x, prompt: t }))} praise={b.praise} onPraise={(v) => upd((x) => ({ ...x, praise: v }))} stars={b.stars} onStars={(n) => upd((x) => ({ ...x, stars: n }))} hideStars={!!b.hideStars} lineArt={c.lineArt} />,
    footer: <FooterBlock b={b} upd={upd} lineArt={c.lineArt} onDeleteBlock={() => c.del(b.id)} />,
  }[b.type]

  const isWord = b.type === 'word'
  const canAddItem = ['fill', 'vertical', 'longdiv', 'expr', 'compare', 'truefalse', 'match', 'colorby', 'spotfix', 'chain', 'fracops', 'unitconv4', 'convenient'].includes(b.type)
  const st = b.style || {}
  const selected = c.selectedId === b.id

  const hasCustomBg = Boolean(st.bg && st.bg !== 'transparent')
  const hasCustomBorder = Boolean(st.borderColor && st.borderStyle !== 'none')

  const customStyle = {
    fontFamily: st.fontFamily || undefined,
    fontSize: st.fontSize ? `${st.fontSize}pt` : undefined,
    color: st.color || undefined,
    fontWeight: st.bold ? 700 : undefined,
    fontStyle: st.italic ? 'italic' : undefined,
    textDecoration: st.underline ? 'underline' : undefined,
    textAlign: st.align || undefined,
    lineHeight: st.lineHeight || undefined,
    backgroundColor: hasCustomBg ? st.bg : undefined,
    borderColor: hasCustomBorder ? st.borderColor : undefined,
    borderStyle: hasCustomBorder ? (st.borderStyle || 'solid') : undefined,
    borderWidth: hasCustomBorder ? `${st.borderWidth ?? 2}px` : undefined,
    borderRadius: st.radius != null ? `${st.radius}px` : undefined,
    opacity: st.opacity != null ? st.opacity : undefined,
    width: !freeform && st.boxWidth ? `${st.boxWidth}px` : undefined,
    maxWidth: !freeform ? '100%' : undefined,
    minHeight: !freeform && st.minHeight ? `${st.minHeight}px` : undefined,
    columnSpan: evalType ? 'all' : undefined,
    WebkitPrintColorAdjust: 'exact',
    printColorAdjust: 'exact',
  }

  if (b.hidden) {
    return (
      <div data-html2canvas-ignore="true" className="no-print print:hidden flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-500" style={{ columnSpan: 'all' }}>
        <span>Đang ẩn: {BLOCK_TITLES[b.type] || b.prompt} (không hiện khi in)</span>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => upd((x) => ({ ...x, hidden: false }))}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700">
            <Eye size={13} /> Hiện lại
          </button>
          <button type="button" onClick={() => c.del(b.id)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-white px-2 py-1 text-rose-600 hover:bg-rose-50">
            <Trash2 size={13} /> Xóa
          </button>
        </div>
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      data-block-id={b.id}
      onMouseDown={(e) => { e.stopPropagation(); c.onSelect?.(b.id, 'block') }}
      className={`block-shell group flex-none ${over ? 'drop-over' : ''} ${selected && !freeform ? 'is-selected' : ''} ${freeform ? 'h-full !mb-0' : ''} ${hasCustomBg ? 'has-custom-bg' : ''} ${hasCustomBorder ? 'has-custom-border' : ''}`}
      style={customStyle}
      draggable={!freeform && drag}
      onDragStart={(e) => { if (freeform) return; e.dataTransfer.setData('text/plain', b.id); c.dragId.current = b.id }}
      onDragEnd={() => setDrag(false)}
      onDragOver={(e) => { if (freeform) return; e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { if (freeform) return; e.preventDefault(); setOver(false); setDrag(false); c.reorder(c.dragId.current, b.id) }}
    >
      {/* Tay nắm kéo chỉnh kích thước (góc & cạnh) trực tiếp ngay trong chế độ Xếp gọn */}
      {!freeform && selected && (
        <div
          data-html2canvas-ignore="true"
          className="no-print print:hidden pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        >
          {FLOW_HANDLES.map((h) => (
            <span
              key={h.id}
              onPointerDown={startFlowResize(h.id)}
              title="Kéo góc để phóng to/thu nhỏ cả chữ & khung, kéo cạnh để đổi chiều rộng/cao"
              className={`pointer-events-auto absolute h-2.5 w-2.5 rounded-full border-[1.5px] border-teal-600 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.28)] transition-transform hover:scale-125 ${h.cls}`}
            />
          ))}
        </div>
      )}

      <div data-html2canvas-ignore="true" className="block-tools no-print print:hidden" style={{ fontSize: '12px' }}>
        <span className="tool-label">{BLOCK_TITLES[b.type] || b.type}</span>
        {!freeform && (
          <>
            <button type="button" className="tbtn cursor-grab" aria-label="Kéo để đổi thứ tự" title="Kéo - thả" onMouseDown={() => setDrag(true)} onMouseUp={() => setDrag(false)}><GripVertical size={14} /></button>
            <button type="button" className="tbtn" aria-label="Chuyển lên" title="Lên" disabled={index === 0} onClick={() => c.move(b.id, -1)}><ArrowUp size={14} /></button>
            <button type="button" className="tbtn" aria-label="Chuyển xuống" title="Xuống" disabled={index === total - 1} onClick={() => c.move(b.id, 1)}><ArrowDown size={14} /></button>
          </>
        )}
        {isWord ? (
          <>
            <span className="tool-label">Dòng</span>
            <button type="button" className="tbtn" aria-label="Bớt dòng" onClick={() => upd((x) => ({ ...x, lines: Math.max(1, (x.lines || 4) - 1) }), 'lines')}><Minus size={14} /></button>
            <span className="min-w-[1.2em] text-center font-bold">{b.lines || 4}</span>
            <button type="button" className="tbtn" aria-label="Thêm dòng" onClick={() => upd((x) => ({ ...x, lines: Math.min(12, (x.lines || 4) + 1) }), 'lines')}><Plus size={14} /></button>
          </>
        ) : canAddItem ? (
          <>
            <button type="button" className="tbtn" aria-label="Bớt một câu" title="Bớt câu" onClick={() => c.removeItem(b.id)}><Minus size={14} /></button>
            <span className="tool-label">câu</span>
            <button type="button" className="tbtn" aria-label="Thêm một câu" title="Thêm câu" onClick={() => c.addItem(b.id)}><Plus size={14} /></button>
          </>
        ) : null}

        <button type="button" className="tbtn" title="Ẩn khối này" aria-label="Ẩn khối" onClick={() => upd((x) => ({ ...x, hidden: true }))}>
          <EyeOff size={13} />
        </button>

        <button type="button" className="tbtn" aria-label="Nhân bản" title="Nhân bản (Ctrl+D)" onClick={() => c.dup(b.id)}><Copy size={14} /></button>
        <span className="mx-0.5 h-3.5 w-px bg-slate-200" />
        <button type="button" className="tbtn !text-rose-600 hover:!bg-rose-50" aria-label="Xóa (Delete / Backspace)" title="Xóa (Delete / Backspace)" onClick={() => c.del(b.id)}><Trash2 size={14} /></button>
      </div>

      {evalType ? (
        body
      ) : (
        <div className="flex items-start gap-[0.6em]">
          {!b.hideBadge && (
            <span
              onMouseDown={(e) => { e.stopPropagation(); c.onSelectTarget?.({ id: b.id, kind: 'blockPart', subId: 'badge' }) }}
              style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
              className={`badge sel-item cursor-pointer ${c.selected?.kind === 'blockPart' && c.selected?.id === b.id && c.selected?.subId === 'badge' ? 'is-sel' : ''}`}
            >
              {exerciseNo ?? index + 1}
            </span>
          )}
          <div className="min-w-0 flex-1">
            {(!b.hidePrompt || b.icon) && (
              <div className="mb-[0.45em] flex items-center gap-[0.5em] font-head font-bold" style={{ color: st.color || 'var(--accent)' }}>
                {!b.hidePrompt && (
                  <span
                    onMouseDown={(e) => { e.stopPropagation(); c.onSelectTarget?.({ id: b.id, kind: 'blockPart', subId: 'prompt' }) }}
                    className={`sel-item px-0.5 ${c.selected?.kind === 'blockPart' && c.selected?.id === b.id && c.selected?.subId === 'prompt' ? 'is-sel' : ''}`}
                  >
                    <Editable value={b.prompt} onCommit={(t) => upd((x) => ({ ...x, prompt: t }))} />
                  </span>
                )}
                {b.icon && (
                  <span
                    onMouseDown={(e) => { e.stopPropagation(); c.onSelectTarget?.({ id: b.id, kind: 'blockPart', subId: 'icon' }) }}
                    className={`sel-item ${c.selected?.kind === 'blockPart' && c.selected?.id === b.id && c.selected?.subId === 'icon' ? 'is-sel' : ''}`}
                  >
                    <IconSlot name={b.icon} onChange={(icon) => upd((x) => ({ ...x, icon }))} size="2em" ghost={false} />
                  </span>
                )}
              </div>
            )}
            {body}
          </div>
        </div>
      )}
    </section>
  )
}
