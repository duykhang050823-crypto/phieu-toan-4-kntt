import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ImageOff } from 'lucide-react'
import { Icon, ICON_NAMES, ICON_LABELS } from './icons'

const POPOVER_W = 280
const POPOVER_MAX_H = 300
const VIEWPORT_PAD = 12

// Nhấp vào hình để đổi sang hình khác trong thư viện SVG hoặc ẩn đi.
// Dùng React Portal (document.body) + position: fixed + tự căn hướng theo viewport để không bao giờ bị cắt mép ở 4 góc tờ A4.
export default function IconSlot({ name, onChange, size = '2.4em', ghost = true, className = '', lineArt = false }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(null)
  const triggerRef = useRef(null)
  const popoverRef = useRef(null)

  const updatePos = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight

    // Căn ngang thông minh: nếu sát mép phải thì tự căn lệch sang trái
    let left = rect.left
    if (left + POPOVER_W > vw - VIEWPORT_PAD) {
      left = rect.right - POPOVER_W
    }
    left = Math.max(VIEWPORT_PAD, Math.min(left, vw - POPOVER_W - VIEWPORT_PAD))

    // Căn dọc thông minh: nếu sát mép dưới thì tự bật lên phía trên sticker
    const spaceBelow = vh - rect.bottom - VIEWPORT_PAD
    const spaceAbove = rect.top - VIEWPORT_PAD
    const openUp = spaceBelow < POPOVER_MAX_H && spaceAbove > spaceBelow

    if (openUp) {
      const bottom = Math.max(VIEWPORT_PAD, vh - rect.top + 8)
      const maxHeight = Math.max(160, Math.min(POPOVER_MAX_H, vh - bottom - VIEWPORT_PAD))
      setPos({ left: Math.round(left), bottom: Math.round(bottom), top: 'auto', maxHeight })
    } else {
      const top = Math.max(VIEWPORT_PAD, Math.min(rect.bottom + 8, vh - 180))
      const maxHeight = Math.max(160, Math.min(POPOVER_MAX_H, vh - top - VIEWPORT_PAD))
      setPos({ left: Math.round(left), top: Math.round(top), bottom: 'auto', maxHeight })
    }
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePos()
  }, [open, updatePos])

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (triggerRef.current?.contains(e.target) || popoverRef.current?.contains(e.target)) return
      setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    const onReposition = () => updatePos()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [open, updatePos])

  if (!name && !ghost) return null

  return (
    <span ref={triggerRef} className={`relative inline-flex align-middle ${className}`} style={{ fontSize: 'inherit' }}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setOpen((o) => !o)
        }}
        aria-label="Đổi hình minh họa"
        className={`icon-slot ${name ? '' : 'no-print icon-ghost'}`}
        style={{ width: size, height: size }}
      >
        {name ? <Icon name={name} size="100%" lineArt={lineArt} /> : <span className="text-[10px] leading-none text-slate-400">+ hình</span>}
      </button>
      {open && pos && createPortal(
        <div
          ref={popoverRef}
          data-html2canvas-ignore="true"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="no-print print:hidden fixed flex flex-col rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-slate-900/15"
          style={{
            left: `${pos.left}px`,
            top: pos.top === 'auto' ? 'auto' : `${pos.top}px`,
            bottom: pos.bottom === 'auto' ? 'auto' : `${pos.bottom}px`,
            width: `${POPOVER_W}px`,
            maxHeight: `${pos.maxHeight}px`,
            zIndex: 9999,
            fontSize: '13px',
          }}
        >
          <div className="mb-1.5 flex items-center justify-between px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Đổi sticker</span>
            <span className="text-[10px] font-semibold text-slate-400">Esc để đóng</span>
          </div>
          <div className="thin-scroll grid flex-1 grid-cols-5 gap-1 overflow-y-auto pr-0.5">
            {ICON_NAMES.map((n) => (
              <button
                key={n}
                type="button"
                title={ICON_LABELS[n]}
                aria-label={ICON_LABELS[n]}
                onClick={(e) => {
                  e.stopPropagation()
                  onChange(n)
                  setOpen(false)
                }}
                className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl transition-all hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  n === name ? 'bg-indigo-50 ring-2 ring-indigo-500' : ''
                }`}
              >
                <Icon name={n} size="30px" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange(null)
              setOpen(false)
            }}
            className="mt-2 flex w-full flex-none cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <ImageOff size={14} /> Ẩn hình này
          </button>
        </div>,
        document.body,
      )}
    </span>
  )
}
