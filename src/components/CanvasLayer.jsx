import React, { useRef } from 'react'
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, Lock, RotateCw, Trash2 } from 'lucide-react'
import Editable from './Editable'
import { Icon } from './icons'
import MathVisualizer from './MathVisualizers'
import { G3StickerSvg } from '../data/grade3Stickers'
import { G3FrameContent } from './Grade3Frames'
import { G4StickerSvg } from '../data/grade4Stickers'
import { G4FrameContent } from './Grade4Frames'

const HANDLES = [
  { id: 'nw', cls: '-left-1.5 -top-1.5 cursor-nwse-resize' },
  { id: 'n', cls: 'left-1/2 -top-1.5 -translate-x-1/2 cursor-ns-resize' },
  { id: 'ne', cls: '-right-1.5 -top-1.5 cursor-nesw-resize' },
  { id: 'e', cls: '-right-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
  { id: 'se', cls: '-right-1.5 -bottom-1.5 cursor-nwse-resize' },
  { id: 's', cls: 'left-1/2 -bottom-1.5 -translate-x-1/2 cursor-ns-resize' },
  { id: 'sw', cls: '-left-1.5 -bottom-1.5 cursor-nesw-resize' },
  { id: 'w', cls: '-left-1.5 top-1/2 -translate-y-1/2 cursor-ew-resize' },
]

const SNAP = 6

function computeSnap(rect, others, sheetW, sheetH) {
  let { x, y, w, h } = rect
  const guides = []
  const cx = x + w / 2, cy = y + h / 2, rx = x + w, by = y + h

  // Snap to page center
  if (Math.abs(cx - sheetW / 2) < SNAP) {
    x = sheetW / 2 - w / 2
    guides.push({ type: 'v', pos: sheetW / 2, color: '#ec4899' })
  }
  if (Math.abs(cy - sheetH / 2) < SNAP) {
    y = sheetH / 2 - h / 2
    guides.push({ type: 'h', pos: sheetH / 2, color: '#ec4899' })
  }

  // Snap to other elements
  let snappedX = guides.some((g) => g.type === 'v')
  let snappedY = guides.some((g) => g.type === 'h')
  for (const o of others) {
    const oxs = [o.x, o.x + o.w / 2, o.x + o.w]
    const oys = [o.y, o.y + o.h / 2, o.y + o.h]
    if (!snappedX) {
      for (const tx of oxs) {
        if (Math.abs(x - tx) < SNAP) { x = tx; guides.push({ type: 'v', pos: tx, color: '#06b6d4' }); snappedX = true; break }
        if (Math.abs(cx - tx) < SNAP) { x = tx - w / 2; guides.push({ type: 'v', pos: tx, color: '#06b6d4' }); snappedX = true; break }
        if (Math.abs(rx - tx) < SNAP) { x = tx - w; guides.push({ type: 'v', pos: tx, color: '#06b6d4' }); snappedX = true; break }
      }
    }
    if (!snappedY) {
      for (const ty of oys) {
        if (Math.abs(y - ty) < SNAP) { y = ty; guides.push({ type: 'h', pos: ty, color: '#06b6d4' }); snappedY = true; break }
        if (Math.abs(cy - ty) < SNAP) { y = ty - h / 2; guides.push({ type: 'h', pos: ty, color: '#06b6d4' }); snappedY = true; break }
        if (Math.abs(by - ty) < SNAP) { y = ty - h; guides.push({ type: 'h', pos: ty, color: '#06b6d4' }); snappedY = true; break }
      }
    }
  }
  return { x: Math.round(x), y: Math.round(y), guides }
}

// Cờ dùng chung ngăn sự kiện click/mousedown dư thừa ngay sau khi thả chuột kéo/xoay/đổi cỡ làm mất chọn
let _lastTransformEndTs = 0
export const markTransformEnd = () => { _lastTransformEndTs = performance.now() }
export const wasJustTransforming = () => performance.now() - _lastTransformEndTs < 120

const clampFontPt = (pt) => Math.round(Math.max(8, Math.min(36, pt)) * 10) / 10

export function CanvasBox({
  item, selected, zoom, sheetW, sheetH, otherRects, baseFontPt = 13,
  onSelect, onChange, onGuides, onDelete, onDuplicate, onLayer, onToggleHide, onUnlock, toolbarExtra = null, children,
}) {
  const boxRef = useRef(null)

  const startDrag = (e) => {
    if (e.button !== 0) return
    if (e.target.isContentEditable || e.target.closest('button, input, select, textarea, .is-editing')) return
    e.stopPropagation()
    e.preventDefault()
    onSelect()
    if (item.locked) return
    const sx = e.clientX, sy = e.clientY
    const orig = { x: item.x, y: item.y, w: item.w, h: item.h }
    let moved = false
    const move = (ev) => {
      if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 2) moved = true
      const nx = orig.x + (ev.clientX - sx) / zoom
      const ny = orig.y + (ev.clientY - sy) / zoom
      const { x, y, guides } = computeSnap({ x: nx, y: ny, w: orig.w, h: orig.h }, otherRects, sheetW, sheetH)
      onGuides(guides)
      onChange({ x, y }, 'drag')
    }
    const up = () => {
      if (moved) markTransformEnd()
      onGuides([])
      onSelect()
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

  const startResize = (dir) => (e) => {
    e.stopPropagation(); e.preventDefault()
    onSelect()
    if (item.locked) return
    const sx = e.clientX, sy = e.clientY
    const orig = { x: item.x, y: item.y, w: item.w, h: item.h }
    const isCorner = dir.length === 2
    const isHoriz = dir === 'e' || dir === 'w'
    const hasScalableText = !['sticker', 'g3sticker', 'image', 'mathviz'].includes(item.kind)
    const origFontPt = Number(item.style?.fontSize) || (item.kind === 'shape' && item.shape === 'ribbon' ? 16 : baseFontPt)

    const move = (ev) => {
      const dx = (ev.clientX - sx) / zoom
      const dy = (ev.clientY - sy) / zoom
      let { x, y, w, h } = orig
      if (dir.includes('e')) w = Math.max(48, orig.w + dx)
      if (dir.includes('s')) h = Math.max(32, orig.h + dy)
      if (dir.includes('w')) { const nw = Math.max(48, orig.w - dx); x = orig.x + (orig.w - nw); w = nw }
      if (dir.includes('n')) { const nh = Math.max(32, orig.h - dy); y = orig.y + (orig.h - nh); h = nh }

      const patch = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) }
      if (hasScalableText && orig.w > 0) {
        const ratio = w / orig.w
        if (isCorner) {
          patch.style = { ...(item.style || {}), fontSize: clampFontPt(origFontPt * ratio) }
        } else if (isHoriz && ratio < 0.85) {
          patch.style = { ...(item.style || {}), fontSize: clampFontPt(origFontPt * (ratio / 0.85)) }
        }
      }
      onChange(patch, 'resize')
    }
    const up = () => {
      markTransformEnd()
      onSelect()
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

  const startRotate = (e) => {
    e.stopPropagation(); e.preventDefault()
    onSelect()
    if (item.locked || !boxRef.current) return
    const r = boxRef.current.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const move = (ev) => {
      let deg = (Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI - 90
      for (const snap of [-180, -90, 0, 90, 180]) {
        if (Math.abs(deg - snap) < 4) { deg = snap; break }
      }
      onChange({ rotate: Math.round(deg) }, 'rotate')
    }
    const up = () => {
      markTransformEnd()
      onSelect()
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

  if (item.hidden) {
    return (
      <div
        data-html2canvas-ignore="true"
        className="no-print print:hidden absolute flex items-center gap-1.5 rounded-full border border-dashed border-slate-300 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-600 shadow-sm backdrop-blur-sm"
        style={{ left: `${item.x}px`, top: `${item.y}px`, zIndex: Math.max(25, item.z ?? 25) }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <span>Đang ẩn</span>
        <button type="button" onClick={() => onToggleHide?.(false)} className="inline-flex cursor-pointer items-center gap-0.5 rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700 transition-colors hover:bg-indigo-100">
          <Eye size={11} /> Hiện lại
        </button>
        {onDelete && (
          <button type="button" onClick={onDelete} className="inline-flex cursor-pointer items-center rounded-full bg-rose-50 p-1 text-rose-600 transition-colors hover:bg-rose-100" title="Xóa">
            <Trash2 size={11} />
          </button>
        )}
      </div>
    )
  }

  return (
    <div
      ref={boxRef}
      onPointerDown={startDrag}
      onMouseDown={(e) => { e.stopPropagation(); onSelect() }}
      onClick={(e) => e.stopPropagation()}
      className={`canvas-box select-none ${selected ? 'canvas-selected' : 'hover:outline hover:outline-[1.5px] hover:outline-dashed hover:outline-blue-400/70'} ${item.locked ? 'cursor-default' : 'cursor-move'}`}
      style={{
        position: 'absolute',
        left: `${item.x}px`,
        top: `${item.y}px`,
        width: `${item.w}px`,
        height: item.autoHeight ? 'auto' : `${item.h}px`,
        minHeight: item.autoHeight ? `${item.h}px` : undefined,
        transform: item.rotate ? `rotate(${item.rotate}deg)` : undefined,
        transformOrigin: 'center center',
        touchAction: 'none',
        zIndex: Math.max(25, item.z ?? 25),
      }}
    >
      {children}

      {selected && (
        <div
          data-html2canvas-ignore="true"
          className="no-print print:hidden pointer-events-none absolute inset-0 z-20 rounded-[3px] border-[1.5px] border-indigo-600"
        >
          {/* Thanh công cụ nổi liền mạch (nút Thông số + 5 nút: Lên, Xuống, Ẩn, Nhân bản | Xóa) — luôn hiện cố định khi đang chọn, có vùng đệm chống khe hở chết & z-index cao hơn chấm resize */}
          <div
            data-html2canvas-ignore="true"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            style={{ opacity: 1, pointerEvents: 'auto' }}
            className={`no-print print:hidden pointer-events-auto absolute z-40 ${
              (item.y ?? 0) < 44 ? 'top-full pt-2' : 'bottom-full pb-2'
            } ${
              (item.x ?? 0) + (item.w ?? 0) < 270 ? 'left-0' : 'right-0'
            }`}
          >
            <div className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
              {toolbarExtra}
              <div className="flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-white/95 px-1.5 py-1 shadow-lg shadow-slate-900/10 backdrop-blur-md">
                {onLayer && (
                  <>
                    <button type="button" onMouseDown={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); onLayer(1) }} title="Đưa lên lớp trên" aria-label="Đưa lên" className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"><ArrowUp size={13} /></button>
                    <button type="button" onMouseDown={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); onLayer(-1) }} title="Đưa xuống lớp dưới" aria-label="Đưa xuống" className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"><ArrowDown size={13} /></button>
                  </>
                )}
                {onToggleHide && (
                  <button type="button" onMouseDown={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); onToggleHide(true) }} title="Ẩn thành phần này" aria-label="Ẩn" className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"><EyeOff size={13} /></button>
                )}
                {onDuplicate && (
                  <button type="button" onMouseDown={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); onDuplicate() }} title="Nhân bản (Ctrl+D)" aria-label="Nhân bản" className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"><Copy size={13} /></button>
                )}
                {onDelete && (
                  <>
                    <span className="mx-0.5 h-3.5 w-px bg-slate-200" />
                    <button type="button" onMouseDown={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); onDelete() }} title="Xóa (Delete / Backspace)" aria-label="Xóa (Delete / Backspace)" className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"><Trash2 size={13} /></button>
                  </>
                )}
              </div>
            </div>
          </div>

          {item.locked ? (
            <button
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => { e.stopPropagation(); onUnlock?.() }}
              title="Đang bị khóa — bấm để mở khóa"
              aria-label="Mở khóa đối tượng"
              className="pointer-events-auto absolute -right-2.5 -top-2.5 z-30 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-indigo-600 text-white shadow-md hover:bg-indigo-700"
            >
              <Lock size={11} />
            </button>
          ) : (
            <>
              {HANDLES.map((h) => (
                <span
                  key={h.id}
                  onPointerDown={startResize(h.id)}
                  className={`pointer-events-auto absolute z-20 h-2.5 w-2.5 rounded-full border-[1.5px] border-indigo-600 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.28)] transition-transform hover:scale-125 ${h.cls}`}
                />
              ))}
              {/* Đường nối mảnh thanh lịch tới nút xoay tròn */}
              <span className="pointer-events-none absolute -bottom-3.5 left-1/2 h-3.5 w-[1.5px] -translate-x-1/2 bg-indigo-500/80" />
              <button
                type="button"
                onPointerDown={startRotate}
                title="Xoay phần tử"
                aria-label="Xoay phần tử"
                className="pointer-events-auto absolute -bottom-9 left-1/2 flex h-6 w-6 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-indigo-500 bg-white text-indigo-600 shadow-sm transition-all hover:scale-110 hover:bg-indigo-50 active:cursor-grabbing"
              >
                <RotateCw size={12} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export function CanvasItemContent({ item, onUpdate, lineArt, show = false }) {
  const st = item.style || {}
  const boxStyle = {
    backgroundColor: st.bg || 'transparent',
    borderColor: st.borderColor || 'transparent',
    borderStyle: st.borderStyle || (st.borderColor ? 'solid' : 'none'),
    borderWidth: st.borderColor ? `${st.borderWidth ?? 2}px` : 0,
    borderRadius: st.radius != null ? `${st.radius}px` : '8px',
    opacity: st.opacity ?? 1,
    fontFamily: st.fontFamily || undefined,
    fontSize: st.fontSize ? `${st.fontSize}pt` : undefined,
    color: st.color || undefined,
    fontWeight: st.bold ? 700 : undefined,
    fontStyle: st.italic ? 'italic' : undefined,
    textDecoration: st.underline ? 'underline' : undefined,
    textAlign: st.align || 'left',
    lineHeight: st.lineHeight || 1.4,
  }

  if (item.kind === 'mathviz') {
    return (
      <div
        className="h-full w-full"
        style={{
          backgroundColor: st.bg && st.bg !== 'transparent' ? st.bg : 'transparent',
          borderColor: st.borderColor && st.borderStyle !== 'none' ? st.borderColor : 'transparent',
          borderStyle: st.borderColor && st.borderStyle !== 'none' ? (st.borderStyle || 'solid') : 'none',
          borderWidth: st.borderColor && st.borderStyle !== 'none' ? `${st.borderWidth ?? 2}px` : 0,
          borderRadius: st.radius != null ? `${st.radius}px` : '8px',
          opacity: st.opacity ?? 1,
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        <MathVisualizer item={item} onUpdate={onUpdate} lineArt={lineArt} show={show} />
      </div>
    )
  }

  if (item.kind === 'g4sticker') {
    return (
      <div
        className="flex h-full w-full items-center justify-center border-0 bg-transparent shadow-none"
        style={{ opacity: st.opacity ?? 1 }}
      >
        <G4StickerSvg id={item.stickerId || item.icon} size="100%" lineArt={lineArt} />
      </div>
    )
  }

  if (item.kind === 'g4frame') {
    return (
      <div
        className="h-full w-full"
        style={{
          backgroundColor: st.bg && st.bg !== 'transparent' ? st.bg : 'transparent',
          borderColor: st.borderColor && st.borderStyle !== 'none' ? st.borderColor : 'transparent',
          borderStyle: st.borderColor && st.borderStyle !== 'none' ? (st.borderStyle || 'solid') : 'none',
          borderWidth: st.borderColor && st.borderStyle !== 'none' ? `${st.borderWidth ?? 2}px` : 0,
          borderRadius: st.radius != null ? `${st.radius}px` : undefined,
          opacity: st.opacity ?? 1,
          fontSize: st.fontSize ? `${st.fontSize}pt` : undefined,
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        <G4FrameContent item={item} onUpdate={onUpdate} lineArt={lineArt} />
      </div>
    )
  }

  if (item.kind === 'g3sticker') {
    return (
      <div
        className="flex h-full w-full items-center justify-center border-0 bg-transparent shadow-none"
        style={{ opacity: st.opacity ?? 1 }}
      >
        <G3StickerSvg id={item.stickerId || item.icon} size="100%" lineArt={lineArt} />
      </div>
    )
  }

  if (item.kind === 'g3frame') {
    return (
      <div
        className="h-full w-full"
        style={{
          backgroundColor: st.bg && st.bg !== 'transparent' ? st.bg : 'transparent',
          borderColor: st.borderColor && st.borderStyle !== 'none' ? st.borderColor : 'transparent',
          borderStyle: st.borderColor && st.borderStyle !== 'none' ? (st.borderStyle || 'solid') : 'none',
          borderWidth: st.borderColor && st.borderStyle !== 'none' ? `${st.borderWidth ?? 2}px` : 0,
          borderRadius: st.radius != null ? `${st.radius}px` : undefined,
          opacity: st.opacity ?? 1,
          fontSize: st.fontSize ? `${st.fontSize}pt` : undefined,
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        <G3FrameContent item={item} onUpdate={onUpdate} lineArt={lineArt} />
      </div>
    )
  }

  if (item.kind === 'sticker') {
    return (
      <div
        className="flex h-full w-full items-center justify-center border-0 bg-transparent shadow-none"
        style={{
          opacity: st.opacity ?? 1,
          filter: 'drop-shadow(0 1px 1px rgba(255, 255, 255, 0.85))',
        }}
      >
        <Icon name={item.icon} size="100%" lineArt={lineArt} />
      </div>
    )
  }

  if (item.kind === 'image') {
    return (
      <div className="h-full w-full overflow-hidden" style={{ borderRadius: boxStyle.borderRadius, border: st.borderColor ? `${st.borderWidth ?? 2}px ${st.borderStyle || 'solid'} ${st.borderColor}` : 'none', opacity: st.opacity ?? 1 }}>
        <img src={item.src} alt={item.name || 'Ảnh tải lên'} className="h-full w-full object-contain pointer-events-none select-none" />
      </div>
    )
  }

  if (item.kind === 'shape') {
    if (item.shape === 'ribbon') {
      return (
        <div className="relative flex h-full w-full items-center justify-center" style={{ opacity: st.opacity ?? 1 }}>
          <svg viewBox="0 0 260 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M12 10h236l-14 22 14 22H12l14-22z" fill={lineArt ? '#fff' : st.bg || '#fde68a'} stroke={st.borderColor || '#b45309'} strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div className="relative z-10 px-6 font-head font-extrabold" style={{ fontSize: boxStyle.fontSize || '16pt', color: st.color || '#92400e', fontFamily: st.fontFamily }}>
            <Editable value={item.text || 'PHẦN THƯỞNG'} onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      )
    }
    if (item.shape === 'titleFrame') {
      return (
        <div className="flex h-full w-full items-center justify-center px-3 text-center font-head font-extrabold"
          style={{ ...boxStyle, backgroundColor: lineArt ? '#fff' : st.bg || '#fef3c7', borderColor: st.borderColor || '#d97706', borderStyle: st.borderStyle || 'dashed', borderWidth: '2.5px', borderRadius: `${st.radius ?? 16}px` }}>
          <Editable value={item.text || 'TIÊU ĐỀ MỚI'} onCommit={(text) => onUpdate({ text })} />
        </div>
      )
    }
    if (item.shape === 'gridPaper') {
      return (
        <div className="grid-paper h-full w-full" style={{ ...boxStyle, borderColor: st.borderColor || '#94a3b8', borderStyle: st.borderStyle || 'solid', borderWidth: '1.5px', backgroundColor: '#fff' }} />
      )
    }
    if (item.shape === 'summaryBox') {
      return (
        <div className="flex h-full w-full flex-col p-2" style={{ ...boxStyle, backgroundColor: '#fff', borderColor: st.borderColor || '#475569', borderStyle: st.borderStyle || 'solid', borderWidth: '1.5px', borderRadius: `${st.radius ?? 10}px` }}>
          <div className="text-center font-head text-[0.95em] font-extrabold" style={{ color: st.color || 'var(--accent)' }}>
            <Editable value={item.text || 'Bài giải'} onCommit={(text) => onUpdate({ text })} />
          </div>
          <div className="flex-1 overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => <div key={i} className="dline !h-[1.7em]" />)}
          </div>
        </div>
      )
    }
    // rect / circle
    return (
      <div className="h-full w-full" style={{
        ...boxStyle,
        backgroundColor: lineArt ? '#fff' : st.bg || '#e0f2fe',
        borderColor: st.borderColor || '#0284c7',
        borderStyle: st.borderStyle || 'solid',
        borderWidth: `${st.borderWidth ?? 2}px`,
        borderRadius: item.shape === 'circle' ? '9999px' : `${st.radius ?? 12}px`,
      }} />
    )
  }

  // text
  return (
    <div className="flex h-full w-full items-center px-2 py-1" style={boxStyle}>
      <div className="w-full">
        <Editable value={item.text || 'Nhấp đúp để nhập chữ'} multiline onCommit={(text) => onUpdate({ text })} />
      </div>
    </div>
  )
}

export function AlignmentGuides({ guides }) {
  if (!guides || guides.length === 0) return null
  return (
    <div data-html2canvas-ignore="true" className="no-print print:hidden pointer-events-none absolute inset-0 z-50">
      {guides.map((g, i) =>
        g.type === 'v' ? (
          <div key={i} style={{ position: 'absolute', left: `${g.pos}px`, top: 0, bottom: 0, width: '1px', background: g.color, opacity: 0.9 }} />
        ) : (
          <div key={i} style={{ position: 'absolute', top: `${g.pos}px`, left: 0, right: 0, height: '1px', background: g.color, opacity: 0.9 }} />
        ),
      )}
    </div>
  )
}
