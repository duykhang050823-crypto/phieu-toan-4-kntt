import React from 'react'
import Editable from './Editable'
import { normalizeVi } from '../data/themes'

export const G3_FRAME_GROUPS = [
  { id: 'title', label: 'Tiêu đề & Nhiệm vụ (5)' },
  { id: 'note', label: 'Ghi nhớ & Mẹo giải toán (5)' },
  { id: 'work', label: 'Khung làm bài & Ô nháp (6)' },
  { id: 'div', label: 'Dải phân cách & Hình khối (4)' },
]

const RAW_FRAMES = [
  // 1. Khung tiêu đề & Nhiệm vụ (5)
  ['g3_ribbon_exp', 'title', 'Ruy-băng thám hiểm', 'Dải ruy-băng tiêu đề nổi bật', 300, 62, 'HÀNH TRÌNH KHÁM PHÁ'],
  ['g3_stem_badge', 'title', 'Thẻ nhiệm vụ STEM', 'Bo góc vát hiện đại', 290, 64, 'NHIỆM VỤ STEM #1'],
  ['g3_landmark_sign', 'title', 'Biển tên di tích', 'Khung địa danh Việt Nam', 290, 64, 'VỊNH HẠ LONG – QUẢNG NINH'],
  ['g3_roman_scroll', 'title', 'Cuộn giấy cổ La Mã', 'Cuộn giấy cổ điển', 290, 70, 'THỬ THÁCH LA MÃ (I – XX)'],
  ['g3_geo_header', 'title', 'Thanh tiêu đề hình học', 'Thanh ngang tối giản sắc nét', 320, 52, 'PHẦN I. TRẮC NGHIỆM'],

  // 2. Khung ghi nhớ & Mẹo giải toán (5)
  ['g3_green_board', 'note', 'Bảng xanh công thức', 'Ghi nhớ quy tắc Toán 3', 310, 120, 'Ghi nhớ quy tắc: Nhân, chia trước – Cộng, trừ sau!'],
  ['g3_detective_tip', 'note', 'Thẻ kính lúp Thám tử', 'Lưu ý dễ nhầm', 300, 105, 'Lưu ý dễ nhầm: Số dư luôn nhỏ hơn số chia!'],
  ['g3_robot_bubble', 'note', 'Khung thoại Rô-bốt', 'Gợi ý học sinh', 280, 96, 'Rô-bốt gợi ý: Hãy đổi cùng đơn vị đo trước khi tính nhé!'],
  ['g3_clip_note', 'note', 'Tờ ghi chú kẹp giấy', 'Ghi chú gọn gàng', 260, 115, 'Ghi chú nhanh: 1 kg = 1 000 g · 1 l = 1 000 ml'],
  ['g3_goal_box', 'note', 'Khung Mục tiêu bài học', 'Tóm tắt mục tiêu tiết học', 320, 105, 'Mục tiêu: Em biết tính giá trị biểu thức và giải bài toán 2 bước.'],

  // 3. Khung làm bài & Ô nháp học thuật (6)
  ['g3_geo_grid', 'work', 'Lưới ô vuông hình học', 'Nền ô vuông vẽ hình phẳng', 260, 150, 'Vẽ hình vào lưới ô vuông:'],
  ['g3_oly4_box', 'work', 'Khung giấy 4 ô ly', 'Chuẩn vở ô ly tiểu học', 300, 145, 'Trình bày bài giải:'],
  ['g3_dot_grid', 'work', 'Giấy chấm Dot-grid', 'Phong cách Bullet Journal', 270, 145, 'Ghi chép & phác thảo'],
  ['g3_word2_box', 'work', 'Khung bài giải 2 bước', '5 dòng kẻ chuẩn lời giải', 320, 175, 'Bài giải'],
  ['g3_speed_scratch', 'work', 'Góc nháp tốc độ', 'Khung đặt tính nháp nhanh', 240, 135, 'GÓC NHÁP TỐC ĐỘ'],
  ['g3_compare_table', 'work', 'Bảng chia cột so sánh', 'So sánh 2 cách / 2 vế', 310, 130, 'Cột A | Cột B'],

  // 4. Dải phân cách & Hình khối cơ bản (4)
  ['g3_compass_div', 'div', 'Dải phân cách la bàn', 'Ngăn phần bài tập', 380, 32, ''],
  ['g3_tech_line', 'div', 'Đường kẻ nét đứt kỹ thuật', 'Kẻ phân tách hiện đại', 380, 24, ''],
  ['g3_mini_eval', 'div', 'Khung tự đánh giá mini', 'Huy hiệu chinh phục gọn', 260, 74, 'Mức em đạt: ☐ Xuất sắc  ☐ Tốt  ☐ Ôn lại'],
  ['g3_dashed_shapes', 'div', 'Bộ hình phẳng nét đứt', 'Tròn, vuông, CN, tam giác, góc vuông', 340, 92, ''],
]

export const G3_FRAME_PRESETS = RAW_FRAMES.map(([id, group, label, desc, w, h, text]) => ({
  id,
  group,
  label,
  desc,
  w,
  h,
  text,
  searchKey: normalizeVi(`${label} ${desc} ${group}`),
}))

export function G3FrameContent({ item, onUpdate, lineArt }) {
  const f = item.frameId || item.shape
  const st = item.style || {}
  const stroke = lineArt ? '#000000' : (st.borderColor || '#1e40af')
  const txtCol = lineArt ? '#000000' : (st.color || '#0f172a')
  const fs = st.fontSize ? `${st.fontSize}pt` : '12.5pt'

  // 1. Tiêu đề & Nhiệm vụ
  if (f === 'g3_ribbon_exp') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 300 62" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M10 10h280l-16 21 16 21H10l16-21z" fill={lineArt ? '#ffffff' : (st.bg || '#dbeafe')} stroke={lineArt ? '#000' : '#1d4ed8'} strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
        <div className="relative z-10 px-7 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#1e3a8a') }}>
          <Editable value={item.text || 'HÀNH TRÌNH KHÁM PHÁ'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_stem_badge') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 290 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <polygon points="14,4 276,4 286,14 286,50 276,60 14,60 4,50 4,14" fill={lineArt ? '#ffffff' : (st.bg || '#eef2ff')} stroke={lineArt ? '#000' : '#4f46e5'} strokeWidth="2.6" />
          <line x1="16" y1="10" x2="274" y2="10" stroke={lineArt ? '#000' : '#818cf8'} strokeWidth="1.2" strokeDasharray="4 3" />
        </svg>
        <div className="relative z-10 px-5 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#3730a3') }}>
          <Editable value={item.text || 'NHIỆM VỤ STEM #1'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_landmark_sign') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 290 64" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="4" y="6" width="282" height="52" rx="10" fill={lineArt ? '#ffffff' : (st.bg || '#f0fdfa')} stroke={lineArt ? '#000' : '#0f766e'} strokeWidth="2.6" />
          <rect x="9" y="11" width="272" height="42" rx="6" fill="none" stroke={lineArt ? '#000' : '#0d9488'} strokeWidth="1.2" />
        </svg>
        <div className="relative z-10 px-5 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#115e59') }}>
          <Editable value={item.text || 'VỊNH HẠ LONG – QUẢNG NINH'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_roman_scroll') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg viewBox="0 0 290 70" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="20" y="10" width="250" height="50" fill={lineArt ? '#ffffff' : (st.bg || '#fef3c7')} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2.2" />
          <rect x="6" y="4" width="16" height="62" rx="8" fill={lineArt ? '#ffffff' : '#fde68a'} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2.2" />
          <rect x="268" y="4" width="16" height="62" rx="8" fill={lineArt ? '#ffffff' : '#fde68a'} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2.2" />
        </svg>
        <div className="relative z-10 px-8 text-center font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : (st.color || '#78350f') }}>
          <Editable value={item.text || 'THỬ THÁCH LA MÃ (I – XX)'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_geo_header') {
    return (
      <div className="flex h-full w-full items-center gap-2 border-b-[3px] px-2" style={{ borderColor: stroke }}>
        <span className="h-3.5 w-3.5 rotate-45 flex-none" style={{ background: stroke }} />
        <div className="flex-1 font-head font-extrabold" style={{ fontSize: fs, color: lineArt ? '#000' : stroke }}>
          <Editable value={item.text || 'PHẦN I. TRẮC NGHIỆM'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 2. Ghi nhớ & Mẹo giải toán
  if (f === 'g3_green_board') {
    return (
      <div
        className="flex h-full w-full flex-col rounded-xl border-4 p-2.5"
        style={{
          background: lineArt ? '#ffffff' : (st.bg || '#14532d'),
          borderColor: lineArt ? '#000000' : '#b45309',
          color: lineArt ? '#000000' : '#ffffff',
        }}
      >
        <div className="mb-1 text-[10px] font-extrabold uppercase tracking-wider" style={{ color: lineArt ? '#000' : '#fde047' }}>
          ★ GHI NHỚ QUY TẮC
        </div>
        <div className="flex-1 font-semibold leading-snug" style={{ fontSize: fs }}>
          <Editable value={item.text || 'Nhân, chia trước – Cộng, trừ sau!'} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_detective_tip') {
    return (
      <div
        className="flex h-full w-full flex-col rounded-xl border-2 border-dashed p-2.5"
        style={{ background: lineArt ? '#ffffff' : (st.bg || '#fff7ed'), borderColor: lineArt ? '#000' : '#ea580c', color: txtCol }}
      >
        <div className="mb-1 font-head text-xs font-extrabold" style={{ color: lineArt ? '#000' : '#c2410c' }}>
          🔍 LƯU Ý DỄ NHẦM
        </div>
        <div className="flex-1 font-semibold" style={{ fontSize: fs }}>
          <Editable value={item.text || 'Số dư luôn nhỏ hơn số chia!'} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_robot_bubble') {
    return (
      <div className="relative h-full w-full pb-3">
        <div
          className="flex h-full w-full flex-col rounded-2xl border-2 p-2.5"
          style={{ background: lineArt ? '#ffffff' : (st.bg || '#eff6ff'), borderColor: lineArt ? '#000' : '#2563eb', color: txtCol }}
        >
          <div className="mb-0.5 font-head text-xs font-extrabold" style={{ color: lineArt ? '#000' : '#1d4ed8' }}>
            🤖 RÔ-BỐT GỢI Ý
          </div>
          <div className="flex-1 font-semibold" style={{ fontSize: fs }}>
            <Editable value={item.text || 'Hãy đổi cùng đơn vị đo trước khi tính nhé!'} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
        <div className="absolute bottom-0 left-7 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2" style={{ background: lineArt ? '#fff' : '#eff6ff', borderColor: lineArt ? '#000' : '#2563eb' }} />
      </div>
    )
  }
  if (f === 'g3_clip_note') {
    return (
      <div
        className="relative flex h-full w-full flex-col rounded-lg border-2 p-3 pt-4"
        style={{ background: lineArt ? '#ffffff' : (st.bg || '#fefce8'), borderColor: lineArt ? '#000' : '#ca8a04', color: txtCol }}
      >
        <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-700 bg-slate-200 px-3 py-0.5 text-[9px] font-extrabold text-slate-800">GHI CHÚ</span>
        <div className="flex-1 font-semibold" style={{ fontSize: fs }}>
          <Editable value={item.text || '1 kg = 1 000 g · 1 l = 1 000 ml'} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_goal_box') {
    return (
      <div
        className="flex h-full w-full flex-col rounded-xl border-l-4 border-r border-t border-b p-2.5"
        style={{ background: lineArt ? '#ffffff' : (st.bg || '#ecfdf5'), borderColor: lineArt ? '#000' : '#059669', color: txtCol }}
      >
        <div className="mb-0.5 font-head text-xs font-extrabold uppercase" style={{ color: lineArt ? '#000' : '#047857' }}>
          🎯 MỤC TIÊU BÀI HỌC
        </div>
        <div className="flex-1 font-semibold" style={{ fontSize: fs }}>
          <Editable value={item.text || 'Em biết tính giá trị biểu thức và giải bài toán 2 bước.'} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 3. Khung làm bài & Ô nháp học thuật
  if (f === 'g3_geo_grid') {
    return (
      <div className="flex h-full w-full flex-col rounded-lg border-2 border-slate-700 bg-white p-1.5">
        <div className="mb-1 text-xs font-extrabold text-slate-800"><Editable value={item.text || 'Vẽ hình vào lưới ô vuông:'} onCommit={(text) => onUpdate({ text })} /></div>
        <div className="grid-paper flex-1 rounded border border-slate-300" />
      </div>
    )
  }
  if (f === 'g3_oly4_box') {
    return (
      <div className="flex h-full w-full flex-col rounded-lg border-2 border-blue-700 bg-white p-1.5" style={{ borderColor: lineArt ? '#000' : '#1d4ed8' }}>
        <div className="mb-1 text-xs font-extrabold" style={{ color: lineArt ? '#000' : '#1d4ed8' }}><Editable value={item.text || 'Trình bày bài giải:'} onCommit={(text) => onUpdate({ text })} /></div>
        <div className="oly4-box flex-1 rounded border border-blue-200" />
      </div>
    )
  }
  if (f === 'g3_dot_grid') {
    return (
      <div
        className="flex h-full w-full flex-col rounded-xl border-2 border-slate-600 bg-white p-2"
        style={{ backgroundImage: 'radial-gradient(#94a3b8 1.2px, transparent 1.2px)', backgroundSize: '14px 14px' }}
      >
        <div className="mb-1 w-fit rounded bg-white/90 px-1.5 text-xs font-extrabold text-slate-800">
          <Editable value={item.text || 'Ghi chép & phác thảo'} onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }
  if (f === 'g3_word2_box') {
    return (
      <div className="flex h-full w-full flex-col rounded-xl border-2 border-slate-700 bg-white p-2">
        <div className="mb-1 text-center font-head text-sm font-extrabold" style={{ color: lineArt ? '#000' : 'var(--accent)' }}>
          <Editable value={item.text || 'Bài giải'} onCommit={(text) => onUpdate({ text })} />
        </div>
        <div className="flex flex-1 flex-col justify-between py-1">
          {[0, 1, 2, 3, 4].map((k) => <div key={k} className="border-b border-dotted border-slate-500" />)}
        </div>
      </div>
    )
  }
  if (f === 'g3_speed_scratch') {
    return (
      <div className="flex h-full w-full flex-col rounded-xl border-2 border-dashed border-slate-600 bg-white p-2">
        <div className="text-center font-head text-xs font-extrabold uppercase tracking-wide text-slate-700">
          ⚡ <Editable value={item.text || 'GÓC NHÁP TỐC ĐỘ'} onCommit={(text) => onUpdate({ text })} />
        </div>
        <div className="grid-paper mt-1 flex-1 rounded opacity-75" />
      </div>
    )
  }
  if (f === 'g3_compare_table') {
    const [h1 = 'Cột A', h2 = 'Cột B'] = String(item.text || 'Cột A | Cột B').split('|').map((s) => s.trim())
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border-2 border-slate-800 bg-white">
        <div className="grid grid-cols-2 border-b-2 border-slate-800 text-center text-xs font-extrabold" style={{ background: lineArt ? '#fff' : '#f1f5f9' }}>
          <div className="border-r-2 border-slate-800 py-1">{h1}</div>
          <div className="py-1">{h2}</div>
        </div>
        <div className="grid flex-1 grid-cols-2">
          <div className="border-r-2 border-slate-800" />
          <div />
        </div>
      </div>
    )
  }

  // 4. Dải phân cách & Hình khối cơ bản
  if (f === 'g3_compass_div') {
    return (
      <svg viewBox="0 0 380 32" className="h-full w-full" aria-label="Dải phân cách la bàn">
        <line x1="8" y1="16" x2="168" y2="16" stroke={stroke} strokeWidth="2.2" strokeDasharray="6 4" />
        <polygon points="190,3 195,12 204,16 195,20 190,29 185,20 176,16 185,12" fill={lineArt ? '#fff' : '#fde047'} stroke={stroke} strokeWidth="2" />
        <line x1="212" y1="16" x2="372" y2="16" stroke={stroke} strokeWidth="2.2" strokeDasharray="6 4" />
      </svg>
    )
  }
  if (f === 'g3_tech_line') {
    return (
      <svg viewBox="0 0 380 24" className="h-full w-full" aria-label="Đường kẻ kỹ thuật">
        <circle cx="10" cy="12" r="4" fill={stroke} />
        <line x1="16" y1="12" x2="364" y2="12" stroke={stroke} strokeWidth="2.2" strokeDasharray="8 4 2 4" />
        <circle cx="370" cy="12" r="4" fill={stroke} />
      </svg>
    )
  }
  if (f === 'g3_mini_eval') {
    return (
      <div
        className="flex h-full w-full items-center justify-center rounded-xl border-2 px-3 text-center text-xs font-extrabold"
        style={{ background: lineArt ? '#fff' : '#fef9c3', borderColor: lineArt ? '#000' : '#ca8a04', color: txtCol }}
      >
        <Editable value={item.text || 'Mức em đạt: ☐ Xuất sắc  ☐ Tốt  ☐ Ôn lại'} onCommit={(text) => onUpdate({ text })} />
      </div>
    )
  }
  // g3_dashed_shapes
  return (
    <svg viewBox="0 0 340 88" className="h-full w-full" aria-label="Bộ hình phẳng nét đứt">
      <g fill="none" stroke={stroke} strokeWidth="2" strokeDasharray="5 3">
        <circle cx="38" cy="44" r="28" />
        <rect x="82" y="16" width="56" height="56" />
        <rect x="154" y="22" width="76" height="44" />
        <polygon points="274,16 244,72 304,72" />
        <path d="M316 18v54h20" />
      </g>
    </svg>
  )
}
