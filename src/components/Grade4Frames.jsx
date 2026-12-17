import React from 'react'
import Editable from './Editable'
import { normalizeVi } from '../data/themes'

export const G4_FRAME_GROUPS = [
  { id: 'formula', label: 'Thẻ Công thức Toán 4 (4)' },
  { id: 'studygram', label: 'Studygram & Cornell Notes (4)' },
  { id: 'header', label: 'Tiêu đề Blueprint · Thiên văn · Lịch sử (4)' },
  { id: 'work', label: 'Dải phân cách & Khung nháp (4)' },
]

const RAW_G4_FRAMES = [
  // 1. Thẻ Công thức Toán 4 đóng khung (4)
  ['g4_f_sumdiff', 'formula', 'Thẻ Công thức Tổng – Hiệu', 'Số lớn = (Tổng + Hiệu) : 2', 320, 96, 'Tổng – Hiệu: Số lớn = (Tổng + Hiệu) : 2 · Số bé = (Tổng − Hiệu) : 2'],
  ['g4_f_average', 'formula', 'Thẻ Công thức Trung bình cộng', 'Tổng các số : Số các số hạng', 320, 92, 'Trung bình cộng = (Tổng của các số) : (Số các số hạng)'],
  ['g4_f_fracprop', 'formula', 'Thẻ Tính chất Phân số', 'Nhân/chia cả tử và mẫu', 320, 96, 'Phân số: Nhân (hoặc chia hết) cả tử số và mẫu số với cùng một số tự nhiên khác 0.'],
  ['g4_f_georule', 'formula', 'Thẻ Ghi nhớ Hình học Lớp 4', 'Góc · Song song · Bình hành · Thoi', 320, 96, 'Hình bình hành: 2 cặp cạnh đối song song và bằng nhau. Hình thoi: 4 cạnh bằng nhau.'],

  // 2. Studygram, Highlight & Cornell Notes (4)
  ['g4_f_highlight', 'studygram', 'Khung Highlight Dạ quang', 'Bút dạ quang pastel Studygram', 300, 82, 'Mẹo giải nhanh: Nhóm các số tròn trăm, tròn nghìn trước khi tính!'],
  ['g4_f_cornell', 'studygram', 'Bảng ghi chú Cornell Notes', 'Cột trái từ khóa · Cột phải ghi chú', 330, 145, 'Công thức | Bước làm chi tiết'],
  ['g4_f_washi_card', 'studygram', 'Thẻ Washi Tape kẻ ô', 'Băng dính caro Studygram', 290, 110, 'Ghi nhớ: 1 tấn = 10 tạ = 100 yến = 1 000 kg'],
  ['g4_f_clip_formula', 'studygram', 'Tờ ghi nhớ Kẹp giấy STEM', 'Kẹp giấy kim loại sạch sẽ', 280, 115, '1 m² = 100 dm² = 10 000 cm² · 1 thế kỉ = 100 năm'],

  // 3. Tiêu đề Blueprint, Thiên văn & Lịch sử (4)
  ['g4_f_blueprint_hdr', 'header', 'Khung Tiêu đề Blueprint', 'Bản vẽ kĩ thuật vát góc CAD', 330, 58, 'PHẦN I. KHÁM PHÁ KIẾN THỨC'],
  ['g4_f_astro_banner', 'header', 'Dải Tiêu đề Thiên văn', 'Quỹ đạo hành tinh & Sao', 330, 62, 'THỬ THÁCH HỆ MẶT TRỜI'],
  ['g4_f_museum_tag', 'header', 'Thẻ Bảo tàng Biên niên sử', 'Khung lịch sử thế kỉ La Mã', 310, 64, 'BIÊN NIÊN SỬ THẾ KỈ XXI'],
  ['g4_f_robot_hint', 'header', 'Khung thoại Rô-bốt gợi ý', 'Nhắc nhở kiểm tra bước tính', 300, 92, 'Rô-bốt gợi ý: Hãy rút gọn phân số kết quả về tối giản nhé!'],

  // 4. Dải phân cách & Khung nháp học thuật (4)
  ['g4_f_compass_div', 'work', 'Dải phân cách La bàn', 'Ngăn phần bài tập sắc nét', 380, 32, ''],
  ['g4_f_angle_div', 'work', 'Dải phân cách Hình học', 'Vạch chia độ & tam giác', 380, 28, ''],
  ['g4_f_scratch_cols', 'work', 'Khung nháp chia 2 cột', 'Đặt tính nháp & Thử lại', 330, 138, 'CỘT ĐẶT TÍNH NHÁP | KIỂM TRA LẠI'],
  ['g4_f_geo_pad', 'work', 'Khung lưới vẽ Hình học', 'Lưới ô vuông vẽ đường thẳng/hình', 270, 150, 'Vẽ hình theo yêu cầu:'],
]

export const G4_FRAME_PRESETS = RAW_G4_FRAMES.map(([id, group, label, desc, w, h, text]) => ({
  id, group, label, desc, w, h, text,
  searchKey: normalizeVi(`${label} ${desc} ${group}`),
}))

export function G4FrameContent({ item, onUpdate, lineArt }) {
  const f = item.frameId || item.shape
  const st = item.style || {}
  const fs = st.fontSize ? `${st.fontSize}pt` : '11.5pt'
  const txtCol = lineArt ? '#000000' : (st.color || '#0f172a')

  // Nhóm 1: Thẻ Công thức Toán 4
  if (['g4_f_sumdiff', 'g4_f_average', 'g4_f_fracprop', 'g4_f_georule'].includes(f)) {
    const meta = {
      g4_f_sumdiff: { tag: 'CÔNG THỨC TỔNG – HIỆU', col: '#0d9488', bg: '#f0fdfa' },
      g4_f_average: { tag: 'TRUNG BÌNH CỘNG', col: '#0284c7', bg: '#f0f9ff' },
      g4_f_fracprop: { tag: 'TÍNH CHẤT PHÂN SỐ', col: '#7c3aed', bg: '#f5f3ff' },
      g4_f_georule: { tag: 'HÌNH HỌC LỚP 4', col: '#b45309', bg: '#fffbeb' },
    }[f]
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2"
        style={{ borderColor: lineArt ? '#000' : meta.col, background: lineArt ? '#fff' : (st.bg || meta.bg) }}
      >
        <div
          className="px-2.5 py-1 font-head text-[0.78em] font-extrabold tracking-wide text-white"
          style={{ background: lineArt ? '#fff' : meta.col, color: lineArt ? '#000' : '#fff', borderBottom: lineArt ? '1.5px solid #000' : 'none' }}
        >
          {meta.tag}
        </div>
        <div className="flex flex-1 items-center px-3 py-1.5 font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // Nhóm 2: Studygram, Highlight & Cornell
  if (f === 'g4_f_highlight') {
    return (
      <div
        className="relative flex h-full w-full items-center rounded-xl border border-slate-300 bg-white px-3.5 py-2"
        style={{ borderLeft: `6px solid ${lineArt ? '#000' : '#eab308'}`, borderColor: lineArt ? '#000' : undefined }}
      >
        <div
          className="w-full rounded px-1.5 py-0.5 font-bold"
          style={{ background: lineArt ? '#fff' : 'linear-gradient(180deg, transparent 52%, #fef08a 52%)', fontSize: fs, color: txtCol }}
        >
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g4_f_cornell') {
    const [leftH, rightH] = String(item.text || 'Công thức | Bước làm chi tiết').split('|')
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#0284c7' }}>
        <div className="grid grid-cols-[34%_1fr] border-b-2 text-[0.82em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#0284c7', background: lineArt ? '#fff' : '#f0f9ff' }}>
          <div className="border-r-2 px-2 py-1" style={{ borderColor: lineArt ? '#000' : '#0284c7' }}>{leftH?.trim() || 'Từ khóa'}</div>
          <div className="px-2 py-1">{rightH?.trim() || 'Ghi chú chi tiết'}</div>
        </div>
        <div className="grid flex-1 grid-cols-[34%_1fr]">
          <div className="border-r-2 p-1.5" style={{ borderColor: lineArt ? '#000' : '#0284c7' }}>
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="dline !h-[1.6em]" />)}
          </div>
          <div className="p-1.5">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="dline !h-[1.6em]" />)}
          </div>
        </div>
      </div>
    )
  }

  if (f === 'g4_f_washi_card') {
    return (
      <div className="relative flex h-full w-full flex-col justify-center rounded-xl border-2 bg-white px-3 pt-4 pb-2" style={{ borderColor: lineArt ? '#000' : '#0d9488' }}>
        <div
          className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-1 border"
          style={{
            borderColor: lineArt ? '#000' : '#14b8a6',
            background: lineArt ? '#fff' : 'repeating-linear-gradient(45deg, #ccfbf1 0 6px, #99f6e4 6px 12px)',
          }}
        />
        <div className="text-center font-bold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g4_f_clip_formula') {
    return (
      <div className="relative flex h-full w-full flex-col justify-center rounded-xl border-2 border-dashed bg-white px-3 py-2" style={{ borderColor: lineArt ? '#000' : '#475569' }}>
        <svg viewBox="0 0 24 34" className="absolute -top-3 right-4 h-7 w-5" aria-hidden="true">
          <path d="M8 26V8a4 4 0 0 1 8 0v16a6 6 0 0 1-12 0V10" fill="none" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <div className="font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // Nhóm 3: Tiêu đề Blueprint, Thiên văn, Bảo tàng, Rô-bốt
  if (f === 'g4_f_blueprint_hdr') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 330 58" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <polygon points="12,4 318,4 326,12 326,46 318,54 12,54 4,46 4,12" fill={lineArt ? '#fff' : (st.bg || '#f0f9ff')} stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2.4" />
          <line x1="14" y1="10" x2="316" y2="10" stroke={lineArt ? '#000' : '#38bdf8'} strokeWidth="1" strokeDasharray="5 3" />
          <circle cx="14" cy="29" r="3" fill={lineArt ? '#000' : '#0369a1'} />
          <circle cx="316" cy="29" r="3" fill={lineArt ? '#000' : '#0369a1'} />
        </svg>
        <div className="relative z-10 px-6 text-center font-head font-extrabold tracking-wide" style={{ fontSize: fs, color: lineArt ? '#000' : '#0c4a6e' }}>
          <Editable value={item.text} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g4_f_astro_banner') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 330 62" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="6" y="8" width="318" height="46" rx="23" fill={lineArt ? '#fff' : (st.bg || '#eef2ff')} stroke={lineArt ? '#000' : '#3730a3'} strokeWidth="2.4" />
          <ellipse cx="165" cy="31" rx="152" ry="18" fill="none" stroke={lineArt ? '#000' : '#818cf8'} strokeWidth="1" strokeDasharray="5 4" />
          <circle cx="28" cy="31" r="4.5" fill={lineArt ? '#000' : '#eab308'} />
          <circle cx="302" cy="31" r="4.5" fill={lineArt ? '#000' : '#eab308'} />
        </svg>
        <div className="relative z-10 px-8 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : '#1e1b4b' }}>
          <Editable value={item.text} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g4_f_museum_tag') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 310 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="4" y="6" width="302" height="52" rx="4" fill={lineArt ? '#fff' : (st.bg || '#fffbeb')} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2.4" />
          <rect x="10" y="12" width="290" height="40" rx="2" fill="none" stroke={lineArt ? '#000' : '#b45309'} strokeWidth="1.2" />
        </svg>
        <div className="relative z-10 px-5 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : '#78350f' }}>
          <Editable value={item.text} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g4_f_robot_hint') {
    return (
      <div className="relative flex h-full w-full items-center gap-2.5 rounded-2xl border-2 bg-white px-3 py-2" style={{ borderColor: lineArt ? '#000' : '#0d9488' }}>
        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-xl border border-teal-300 bg-teal-50 text-lg" style={{ background: lineArt ? '#fff' : undefined, borderColor: lineArt ? '#000' : undefined }}>
          🤖
        </div>
        <div className="flex-1 font-semibold leading-snug" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // Nhóm 4: Dải phân cách & Khung nháp
  if (f === 'g4_f_compass_div') {
    return (
      <svg viewBox="0 0 380 32" className="h-full w-full" aria-hidden="true">
        <line x1="8" y1="16" x2="168" y2="16" stroke={lineArt ? '#000' : '#0f766e'} strokeWidth="1.8" strokeDasharray="6 4" />
        <line x1="212" y1="16" x2="372" y2="16" stroke={lineArt ? '#000' : '#0f766e'} strokeWidth="1.8" strokeDasharray="6 4" />
        <polygon points="190,4 195,16 190,28 185,16" fill={lineArt ? '#000' : '#0d9488'} />
        <polygon points="178,16 190,11 202,16 190,21" fill="none" stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="1.4" />
      </svg>
    )
  }

  if (f === 'g4_f_angle_div') {
    return (
      <svg viewBox="0 0 380 28" className="h-full w-full" aria-hidden="true">
        <line x1="6" y1="14" x2="374" y2="14" stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="1.6" />
        {[40, 90, 140, 190, 240, 290, 340].map((x) => (
          <line key={x} x1={x} y1="8" x2={x} y2="20" stroke={lineArt ? '#000' : '#0369a1'} strokeWidth={x === 190 ? 2.4 : 1.2} />
        ))}
        <polygon points="190,2 196,14 184,14" fill={lineArt ? '#000' : '#0d9488'} />
      </svg>
    )
  }

  if (f === 'g4_f_scratch_cols') {
    const [c1, c2] = String(item.text || 'CỘT ĐẶT TÍNH NHÁP | KIỂM TRA LẠI').split('|')
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#475569' }}>
        <div className="grid grid-cols-2 border-b-2 text-center text-[0.78em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#475569', background: lineArt ? '#fff' : '#f8fafc' }}>
          <div className="border-r-2 py-1" style={{ borderColor: lineArt ? '#000' : '#475569' }}>{c1?.trim()}</div>
          <div className="py-1">{c2?.trim()}</div>
        </div>
        <div className="grid flex-1 grid-cols-2">
          <div className="grid-paper border-r-2" style={{ borderColor: lineArt ? '#000' : '#475569' }} />
          <div className="grid-paper" />
        </div>
      </div>
    )
  }

  // g4_f_geo_pad
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#0d9488' }}>
      <div className="border-b px-2.5 py-1 text-[0.82em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#99f6e4', background: lineArt ? '#fff' : '#f0fdfa', color: lineArt ? '#000' : '#0f766e' }}>
        <Editable value={item.text} onCommit={(text) => onUpdate({ text })} />
      </div>
      <div
        className="flex-1"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(13,148,136,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,148,136,0.22) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
    </div>
  )
}
