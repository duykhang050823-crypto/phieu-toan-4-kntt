import React from 'react'
import { normalizeVi } from './themes'

export const G3_STICKER_CATS = [
  { id: 'all', label: 'Tất cả (100)' },
  { id: 'dino', label: 'Khủng long & Kì thú' },
  { id: 'game', label: 'Game & Lên cấp' },
  { id: 'comic', label: 'Truyện tranh & Cảm xúc' },
  { id: 'washi', label: 'Sổ tay & Washi Tape' },
  { id: 'vn', label: 'Việt Nam & Lịch sử' },
  { id: 'stem', label: 'STEM & Vũ trụ' },
  { id: 'math', label: 'Dụng cụ Toán' },
  { id: 'detective', label: 'Thám tử & Mật mã' },
  { id: 'badge', label: 'Huy hiệu Lớp 3' },
  { id: 'nature', label: 'Thiên nhiên & Thể thao' },
]

// 100 Sticker SVG Lớp 3 – nền trong suốt 100% (không vòng tròn/khung trắng bao quanh)
const RAW_STICKERS = [
  // A. Khủng long & Sinh vật kì thú (10)
  ['g3s_dino_trex', 'dino', 'Khủng long T-Rex thân thiện'],
  ['g3s_dino_long', 'dino', 'Khủng long cổ dài'],
  ['g3s_dino_tri', 'dino', 'Khủng long 3 sừng'],
  ['g3s_dino_egg', 'dino', 'Trứng khủng long sắp nở'],
  ['g3s_dino_paw', 'dino', 'Dấu chân khủng long'],
  ['g3s_fox_glasses', 'dino', 'Cáo thám hiểm đeo kính'],
  ['g3s_octo_pen', 'dino', 'Bạch tuộc cầm bút'],
  ['g3s_cat_astro', 'dino', 'Mèo phi hành gia'],
  ['g3s_turtle_det', 'dino', 'Rùa đội mũ thám tử'],
  ['g3s_owl_glasses', 'dino', 'Chim cú đeo kính cận'],

  // B. Game học tập & "Lên cấp" (10)
  ['g3s_gamepad', 'game', 'Tay cầm chơi game'],
  ['g3s_levelup', 'game', 'Huy hiệu LEVEL UP!'],
  ['g3s_top1', 'game', 'Huy hiệu TOP 1'],
  ['g3s_pixel_cup', 'game', 'Cúp Pixel'],
  ['g3s_heart_hp', 'game', 'Trái tim năng lượng'],
  ['g3s_star_8bit', 'game', 'Ngôi sao 8-bit'],
  ['g3s_game_shield', 'game', 'Khiên bảo vệ'],
  ['g3s_speed_bolt', 'game', 'Tia sét tốc độ'],
  ['g3s_check_flag', 'game', 'Cờ caro đích đến'],
  ['g3s_stopwatch', 'game', 'Đồng hồ bấm giờ'],

  // C. Truyện tranh & Nhãn cảm xúc lớp 3 (10)
  ['g3s_cm_bingo', 'comic', 'Bong bóng BINGO!'],
  ['g3s_cm_dinh', 'comic', 'Bong bóng ĐỈNH QUÁ!'],
  ['g3s_cm_nham', 'comic', 'Bong bóng SIÊU NHẨM!'],
  ['g3s_cm_colen', 'comic', 'Bong bóng CỐ LÊN!'],
  ['g3s_cm_goiy', 'comic', 'Bong bóng GỢI Ý NÈ!'],
  ['g3s_cm_idea', 'comic', 'Bóng đèn nảy ý tưởng'],
  ['g3s_cm_qmark', 'comic', 'Dấu chấm hỏi lớn'],
  ['g3s_cm_boom', 'comic', 'Ngôi sao bùng nổ Comic'],
  ['g3s_cm_mega', 'comic', 'Loa phóng thanh mini'],
  ['g3s_cm_hi5', 'comic', 'Bàn tay High-Five'],

  // D. Phụ kiện Sổ tay & Washi Tape (10)
  ['g3s_washi_check', 'washi', 'Băng dính Washi caro'],
  ['g3s_washi_star', 'washi', 'Băng dính ngôi sao'],
  ['g3s_paperclip', 'washi', 'Kẹp giấy kim loại'],
  ['g3s_pushpin', 'washi', 'Ghim bấm tròn'],
  ['g3s_stickynote', 'washi', 'Giấy Note có nếp gấp'],
  ['g3s_nametag', 'washi', 'Nhãn tên học sinh mini'],
  ['g3s_protractor', 'washi', 'Thước đo góc mini'],
  ['g3s_eraser', 'washi', 'Cục tẩy cười'],
  ['g3s_sharpener', 'washi', 'Gọt bút chì'],
  ['g3s_highlighter', 'washi', 'Bút dạ quang highlight'],

  // 1. Khám phá Việt Nam & Lịch sử (10)
  ['g3s_fansipan', 'vn', 'Đỉnh Phan-xi-păng'],
  ['g3s_bridge', 'vn', 'Cầu dây văng'],
  ['g3s_halong', 'vn', 'Thuyền buồm Hạ Long'],
  ['g3s_onepillar', 'vn', 'Chùa Một Cột'],
  ['g3s_hoian', 'vn', 'Lồng đèn Hội An'],
  ['g3s_coloa', 'vn', 'Thành Cổ Loa'],
  ['g3s_giong', 'vn', 'Ngựa sắt Thánh Gióng'],
  ['g3s_lotus', 'vn', 'Bông sen hồng'],
  ['g3s_vnflag', 'vn', 'Cờ Tổ quốc'],
  ['g3s_vnmap', 'vn', 'Bản đồ chữ S mini'],

  // 2. STEM, Khoa học & Vũ trụ (10)
  ['g3s_robot', 'stem', 'Rô-bốt bạn đồng hành'],
  ['g3s_rocket', 'stem', 'Tên lửa vũ trụ'],
  ['g3s_satellite', 'stem', 'Vệ tinh quỹ đạo'],
  ['g3s_planet', 'stem', 'Hành tinh có vành đai'],
  ['g3s_telescope', 'stem', 'Kính thiên văn'],
  ['g3s_microscope', 'stem', 'Kính hiển vi'],
  ['g3s_bulb', 'stem', 'Bóng đèn sáng kiến'],
  ['g3s_gear', 'stem', 'Bánh răng cơ khí'],
  ['g3s_magnet', 'stem', 'Nam châm chữ U'],
  ['g3s_tablet', 'stem', 'Máy tính bảng mini'],

  // 3. Dụng cụ Toán học & Đo lường (10)
  ['g3s_setsquare', 'math', 'Thước ê ke vuông'],
  ['g3s_compass_draw', 'math', 'Com-pa vẽ đường tròn'],
  ['g3s_ruler_mm', 'math', 'Thước kẻ chia mm'],
  ['g3s_clock', 'math', 'Đồng hồ kim'],
  ['g3s_thermo', 'math', 'Nhiệt kế'],
  ['g3s_scale', 'math', 'Cân đĩa'],
  ['g3s_beaker', 'math', 'Ca đong ml'],
  ['g3s_cube3d', 'math', 'Khối lập phương 3D'],
  ['g3s_mathbook', 'math', 'Quyển sách Toán mở'],
  ['g3s_techpen', 'math', 'Bút chì kỹ thuật'],

  // 4. Thám tử, Mật mã & Phiêu lưu (10)
  ['g3s_magnifier', 'detective', 'Kính lúp thám tử'],
  ['g3s_compass', 'detective', 'La bàn chỉ hướng'],
  ['g3s_chest', 'detective', 'Rương kho báu'],
  ['g3s_goldkey', 'detective', 'Chìa khóa vàng'],
  ['g3s_padlock', 'detective', 'Ổ khóa mật mã'],
  ['g3s_scrollmap', 'detective', 'Cuộn bản đồ cổ'],
  ['g3s_shield', 'detective', 'Tấm khiên La Mã'],
  ['g3s_dice', 'detective', 'Xúc xắc 6 mặt'],
  ['g3s_chess', 'detective', 'Quân cờ vua'],
  ['g3s_flashlight', 'detective', 'Đèn pin thám hiểm'],

  // 5. Huy hiệu Chinh phục & Khen thưởng Lớp 3 (10)
  ['g3s_trophy', 'badge', 'Cúp vàng quán quân'],
  ['g3s_medal', 'badge', 'Huy chương ngôi sao'],
  ['g3s_b_mental', 'badge', 'Huy hiệu Siêu tính nhẩm'],
  ['g3s_b_detect', 'badge', 'Huy hiệu Thám tử Toán học'],
  ['g3s_stamp_ex', 'badge', 'Tem Xuất sắc!'],
  ['g3s_stamp_think', 'badge', 'Tem Tư duy tốt!'],
  ['g3s_stamp_check', 'badge', 'Tem Cần kiểm tra lại'],
  ['g3s_5stars', 'badge', 'Chùm 5 sao vàng'],
  ['g3s_bolt', 'badge', 'Tia sét tốc độ'],
  ['g3s_flagwin', 'badge', 'Cờ cắm đỉnh vinh quang'],

  // 6. Thiên nhiên, Thể thao & Đời sống (10)
  ['g3s_squirrel', 'nature', 'Sóc thám hiểm'],
  ['g3s_owl', 'nature', 'Cú mèo tri thức'],
  ['g3s_dolphin', 'nature', 'Cá heo thông minh'],
  ['g3s_octopus', 'nature', 'Bạch tuộc 8 xúc tu'],
  ['g3s_football', 'nature', 'Quả bóng đá'],
  ['g3s_tent', 'nature', 'Lều trại hè'],
  ['g3s_bike', 'nature', 'Xe đạp địa hình'],
  ['g3s_harvest', 'nature', 'Túi hạt dẻ nông sản'],
  ['g3s_ecotree', 'nature', 'Cây xanh môi trường'],
  ['g3s_backpack', 'nature', 'Ba lô dã ngoại'],
]

export const G3_STICKERS = RAW_STICKERS.map(([id, cat, label]) => ({
  id,
  cat,
  label,
  searchKey: normalizeVi(`${label} ${cat}`),
}))

const S = { strokeLinecap: 'round', strokeLinejoin: 'round' }

function drawSticker(id) {
  switch (id) {
    // 1. Việt Nam & Lịch sử
    case 'g3s_fansipan': return <g {...S} stroke="#0f172a" strokeWidth="2.4"><polygon points="6,54 28,14 50,54" fill="#0d9488" /><polygon points="22,25 28,14 34,25 30,23 28,26 25,23" fill="#f8fafc" /><polygon points="34,54 47,28 58,54" fill="#15803d" /><line x1="28" y1="14" x2="28" y2="5" stroke="#dc2626" /><polygon points="28,5 39,9 28,13" fill="#dc2626" stroke="#991b1b" strokeWidth="1.6" /></g>
    case 'g3s_bridge': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><line x1="4" y1="44" x2="60" y2="44" strokeWidth="3.2" stroke="#1e40af" /><line x1="20" y1="12" x2="20" y2="54" strokeWidth="3" stroke="#0369a1" /><line x1="44" y1="12" x2="44" y2="54" strokeWidth="3" stroke="#0369a1" /><path d="M20 14L6 44M20 14L32 44M44 14L32 44M44 14L58 44" stroke="#38bdf8" strokeWidth="1.6" /><path d="M4 52q14-5 28 0t28 0" fill="none" stroke="#0284c7" strokeWidth="2" /></g>
    case 'g3s_halong': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><path d="M10 44h44l-6 10H16z" fill="#b45309" /><line x1="32" y1="12" x2="32" y2="44" strokeWidth="2.4" /><path d="M32 14C46 20 48 34 32 40Z" fill="#fde047" /><path d="M30 20C18 24 18 34 30 38Z" fill="#fb923c" /><path d="M6 56q13-4 26 0t26 0" fill="none" stroke="#0284c7" strokeWidth="2.2" /></g>
    case 'g3s_onepillar': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><rect x="28" y="34" width="8" height="22" fill="#94a3b8" /><path d="M12 34h40l-4-8H16z" fill="#b91c1c" /><path d="M8 26h48l-10-12H18z" fill="#dc2626" /><rect x="22" y="26" width="20" height="8" fill="#fde68a" /><path d="M10 56q22-4 44 0" fill="none" stroke="#0284c7" strokeWidth="2" /></g>
    case 'g3s_hoian': return <g {...S} stroke="#7c2d12" strokeWidth="2.2"><line x1="32" y1="4" x2="32" y2="12" /><rect x="24" y="12" width="16" height="5" rx="2" fill="#ca8a04" /><ellipse cx="32" cy="32" rx="18" ry="16" fill="#ef4444" /><ellipse cx="32" cy="32" rx="9" ry="16" fill="#f97316" /><rect x="24" y="47" width="16" height="5" rx="2" fill="#ca8a04" /><path d="M32 52v8M28 52l-2 7M36 52l2 7" stroke="#eab308" strokeWidth="2" /></g>
    case 'g3s_coloa': return <g {...S} stroke="#78350f" strokeWidth="2.2"><path d="M8 52V28h8v6h8v-6h16v6h8v-6h8v24z" fill="#d97706" /><path d="M26 52V38a6 6 0 0 1 12 0v14z" fill="#451a03" /><path d="M12 20c8-8 32-8 40 0" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="4 3" /></g>
    case 'g3s_giong': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><path d="M16 48l4-18 14-8 10-10 6 4-4 10 4 22h-8l-2-10-14 2-2 8z" fill="#64748b" /><circle cx="44" cy="18" r="1.8" fill="#ef4444" /><line x1="10" y1="16" x2="34" y2="40" stroke="#15803d" strokeWidth="3" /><path d="M8 14l6 2-2 6" fill="#22c55e" /></g>
    case 'g3s_lotus': return <g {...S} stroke="#9d174d" strokeWidth="2"><path d="M32 10c8 10 8 24 0 34-8-10-8-24 0-34z" fill="#f472b6" /><path d="M32 44C18 38 12 26 16 18c8 4 14 14 16 26z" fill="#f9a8d4" /><path d="M32 44c14-6 20-18 16-26-8 4-14 14-16 26z" fill="#f9a8d4" /><ellipse cx="32" cy="48" rx="22" ry="6" fill="#22c55e" stroke="#166534" /></g>
    case 'g3s_vnflag': return <g {...S} stroke="#991b1b" strokeWidth="2.2"><rect x="8" y="14" width="48" height="34" rx="4" fill="#dc2626" /><polygon points="32,20 35,28 43,28 36.5,33 39,41 32,36 25,41 27.5,33 21,28 29,28" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" /></g>
    case 'g3s_vnmap': return <g {...S} stroke="#b91c1c" strokeWidth="2.4"><path d="M26 8c8 0 12 6 8 12-4 6 6 10 10 18 4 8-4 16-14 18-6 0-6-6-2-10 4-4 2-10-4-14-6-4-6-12 2-24z" fill="#fde047" /><circle cx="30" cy="14" r="2.2" fill="#dc2626" /><circle cx="35" cy="46" r="2.2" fill="#dc2626" /></g>

    // 2. STEM, Khoa học & Vũ trụ
    case 'g3s_robot': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><line x1="32" y1="6" x2="32" y2="14" /><circle cx="32" cy="6" r="3" fill="#ef4444" /><rect x="16" y="14" width="32" height="24" rx="7" fill="#38bdf8" /><circle cx="25" cy="25" r="3.5" fill="#fef08a" /><circle cx="39" cy="25" r="3.5" fill="#fef08a" /><path d="M25 32h14" /><rect x="20" y="40" width="24" height="16" rx="4" fill="#94a3b8" /><line x1="12" y1="44" x2="20" y2="44" /><line x1="44" y1="44" x2="52" y2="44" /></g>
    case 'g3s_rocket': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><path d="M32 6c10 10 12 24 10 36H22C20 30 22 16 32 6z" fill="#f8fafc" /><path d="M22 30l-10 12h10zM42 30l10 12H42z" fill="#ef4444" /><circle cx="32" cy="24" r="5" fill="#38bdf8" /><path d="M27 42l5 14 5-14z" fill="#f59e0b" /></g>
    case 'g3s_satellite': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><rect x="24" y="22" width="16" height="20" rx="3" fill="#cbd5e1" /><rect x="4" y="24" width="16" height="16" rx="2" fill="#2563eb" /><rect x="44" y="24" width="16" height="16" rx="2" fill="#2563eb" /><line x1="20" y1="32" x2="24" y2="32" /><line x1="40" y1="32" x2="44" y2="32" /><path d="M32 42v10M24 52a8 8 0 0 1 16 0" fill="none" /></g>
    case 'g3s_planet': return <g {...S} stroke="#4c1d95" strokeWidth="2.2"><circle cx="32" cy="32" r="16" fill="#8b5cf6" /><ellipse cx="32" cy="32" rx="28" ry="8" fill="none" stroke="#f59e0b" strokeWidth="3.2" transform="rotate(-22 32 32)" /><circle cx="26" cy="26" r="3" fill="#c4b5fd" stroke="none" /></g>
    case 'g3s_telescope': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><polygon points="10,24 46,12 50,24 14,34" fill="#3b82f6" /><rect x="46" y="10" width="7" height="16" rx="2" fill="#fde047" transform="rotate(-18 48 18)" /><line x1="32" y1="28" x2="20" y2="56" strokeWidth="2.8" /><line x1="32" y1="28" x2="44" y2="56" strokeWidth="2.8" /><line x1="32" y1="28" x2="32" y2="56" strokeWidth="2.4" /></g>
    case 'g3s_microscope': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><rect x="14" y="50" width="36" height="7" rx="3" fill="#475569" /><path d="M40 50V30a12 12 0 0 0-12-12" fill="none" strokeWidth="4" stroke="#0f766e" /><rect x="22" y="10" width="10" height="22" rx="2" fill="#38bdf8" transform="rotate(-15 27 21)" /><line x1="16" y1="40" x2="34" y2="40" strokeWidth="3" /></g>
    case 'g3s_bulb': return <g {...S} stroke="#a16207" strokeWidth="2.2"><path d="M22 36a14 14 0 1 1 20 0c-3 3-4 6-4 9H26c0-3-1-6-4-9z" fill="#fde047" /><rect x="26" y="45" width="12" height="9" rx="2" fill="#94a3b8" stroke="#334155" /><path d="M32 4v5M10 24H5M59 24h-5M15 10l3 3M49 10l-3 3" stroke="#f59e0b" strokeWidth="2.4" /></g>
    case 'g3s_gear': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><circle cx="32" cy="32" r="18" fill="#f59e0b" strokeDasharray="7 5" strokeWidth="7" /><circle cx="32" cy="32" r="14" fill="#fbbf24" /><circle cx="32" cy="32" r="6" fill="#ffffff" /></g>
    case 'g3s_magnet': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><path d="M14 14v20a18 18 0 0 0 36 0V14h-10v20a8 8 0 0 1-16 0V14z" fill="#ef4444" /><rect x="14" y="14" width="10" height="8" fill="#e2e8f0" /><rect x="40" y="14" width="10" height="8" fill="#e2e8f0" /></g>
    case 'g3s_tablet': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><rect x="12" y="8" width="40" height="48" rx="6" fill="#334155" /><rect x="17" y="14" width="30" height="34" rx="2" fill="#e0f2fe" /><circle cx="32" cy="52" r="2" fill="#94a3b8" stroke="none" /><path d="M22 26h20M22 34h12" stroke="#0284c7" strokeWidth="2.4" /></g>

    // 3. Dụng cụ Toán học & Đo lường
    case 'g3s_setsquare': return <g {...S} stroke="#0369a1" strokeWidth="2.2"><polygon points="10,54 56,54 10,10" fill="#fde68a" /><polygon points="18,46 38,46 18,26" fill="#ffffff" /><path d="M10 44h6M10 34h6M10 24h6" stroke="#0f172a" strokeWidth="1.6" /></g>
    case 'g3s_compass_draw': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><circle cx="32" cy="14" r="5" fill="#f59e0b" /><line x1="32" y1="6" x2="32" y2="9" strokeWidth="3" /><line x1="30" y1="19" x2="16" y2="54" strokeWidth="3" /><line x1="34" y1="19" x2="48" y2="54" strokeWidth="3" /><path d="M22 36a14 14 0 0 0 20 0" fill="none" stroke="#0284c7" strokeWidth="2" /></g>
    case 'g3s_ruler_mm': return <g {...S} stroke="#0f172a" strokeWidth="2"><rect x="6" y="22" width="52" height="20" rx="3" fill="#bae6fd" /><path d="M14 22v10M20 22v6M26 22v10M32 22v6M38 22v10M44 22v6M50 22v10" strokeWidth="1.8" /></g>
    case 'g3s_clock': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><circle cx="32" cy="32" r="23" fill="#fef08a" /><circle cx="32" cy="32" r="19" fill="#ffffff" /><line x1="32" y1="32" x2="32" y2="18" stroke="#0284c7" strokeWidth="2.6" /><line x1="32" y1="32" x2="43" y2="32" stroke="#dc2626" strokeWidth="3" /><circle cx="32" cy="32" r="2.6" fill="#0f172a" /></g>
    case 'g3s_thermo': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><rect x="26" y="8" width="12" height="36" rx="6" fill="#ffffff" /><circle cx="32" cy="48" r="9" fill="#ef4444" /><rect x="30" y="22" width="4" height="24" fill="#ef4444" stroke="none" /><path d="M38 16h6M38 24h6M38 32h6" strokeWidth="1.8" /></g>
    case 'g3s_scale': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><line x1="32" y1="16" x2="32" y2="52" strokeWidth="3" /><line x1="18" y1="52" x2="46" y2="52" strokeWidth="3.2" /><line x1="12" y1="22" x2="52" y2="22" strokeWidth="2.8" /><path d="M6 34h16l-3 7H9zM42 34h16l-3 7H45z" fill="#fde047" /><line x1="14" y1="22" x2="14" y2="34" /><line x1="50" y1="22" x2="50" y2="34" /></g>
    case 'g3s_beaker': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><path d="M16 14h32l-3 40H19z" fill="#e0f2fe" /><path d="M18 34h28l-2 20H20z" fill="#38bdf8" stroke="none" /><path d="M16 14h32l-3 40H19z" fill="none" /><path d="M22 24h8M22 34h10M22 44h8" strokeWidth="1.8" /></g>
    case 'g3s_cube3d': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><polygon points="32,8 54,19 32,30 10,19" fill="#93c5fd" /><polygon points="10,19 32,30 32,54 10,43" fill="#60a5fa" /><polygon points="54,19 32,30 32,54 54,43" fill="#2563eb" /></g>
    case 'g3s_mathbook': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><path d="M8 16c8-3 16-3 24 3 8-6 16-6 24-3v34c-8-3-16-3-24 3-8-6-16-6-24-3z" fill="#fef9c3" /><line x1="32" y1="19" x2="32" y2="53" /><text x="19" y="37" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626" stroke="none">+</text><text x="45" y="37" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0284c7" stroke="none">×</text></g>
    case 'g3s_techpen': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><polygon points="12,52 16,38 44,10 54,20 26,48" fill="#fbbf24" /><polygon points="12,52 16,38 26,48" fill="#fef3c7" /><polygon points="12,52 14,45 19,50" fill="#0f172a" /></g>

    // 4. Thám tử, Mật mã & Phiêu lưu
    case 'g3s_magnifier': return <g {...S} stroke="#1e293b" strokeWidth="2.4"><circle cx="27" cy="27" r="16" fill="#bae6fd" /><circle cx="27" cy="27" r="11" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" /><line x1="39" y1="39" x2="55" y2="55" strokeWidth="5.5" stroke="#92400e" /></g>
    case 'g3s_compass': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><circle cx="32" cy="32" r="23" fill="#fef3c7" /><circle cx="32" cy="32" r="18" fill="#ffffff" /><polygon points="32,16 37,32 27,32" fill="#ef4444" /><polygon points="32,48 37,32 27,32" fill="#3b82f6" /></g>
    case 'g3s_chest': return <g {...S} stroke="#78350f" strokeWidth="2.2"><rect x="10" y="26" width="44" height="26" rx="4" fill="#b45309" /><path d="M10 26c0-10 44-10 44 0z" fill="#d97706" /><rect x="27" y="28" width="10" height="10" rx="2" fill="#fde047" /><line x1="10" y1="34" x2="54" y2="34" stroke="#fde047" strokeWidth="2" /></g>
    case 'g3s_goldkey': return <g {...S} stroke="#92400e" strokeWidth="2.4"><circle cx="20" cy="32" r="11" fill="#fde047" /><circle cx="20" cy="32" r="4.5" fill="#ffffff" /><line x1="31" y1="32" x2="56" y2="32" strokeWidth="4" /><line x1="46" y1="32" x2="46" y2="41" strokeWidth="3.5" /><line x1="53" y1="32" x2="53" y2="39" strokeWidth="3.5" /></g>
    case 'g3s_padlock': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><path d="M21 28V20a11 11 0 0 1 22 0v8" fill="none" strokeWidth="4" stroke="#64748b" /><rect x="14" y="28" width="36" height="26" rx="5" fill="#f59e0b" /><circle cx="32" cy="39" r="3.5" fill="#1e293b" /><line x1="32" y1="42" x2="32" y2="48" strokeWidth="3" /></g>
    case 'g3s_scrollmap': return <g {...S} stroke="#78350f" strokeWidth="2.2"><rect x="12" y="14" width="40" height="36" rx="4" fill="#fef3c7" /><path d="M18 38c6-10 14 4 22-8" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="3 3" /><path d="M40 24l6 6M46 24l-6 6" stroke="#dc2626" strokeWidth="2.6" /></g>
    case 'g3s_shield': return <g {...S} stroke="#7f1d1d" strokeWidth="2.2"><path d="M14 12h36v18c0 14-18 24-18 24S14 44 14 30z" fill="#dc2626" /><path d="M20 18h24v12c0 9-12 16-12 16s-12-7-12-16z" fill="#fde047" /><text x="32" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill="#991b1b" stroke="none">X</text></g>
    case 'g3s_dice': return <g {...S} stroke="#1e293b" strokeWidth="2.4"><rect x="10" y="10" width="44" height="44" rx="9" fill="#ffffff" /><circle cx="21" cy="21" r="3.2" fill="#dc2626" stroke="none" /><circle cx="43" cy="21" r="3.2" fill="#dc2626" stroke="none" /><circle cx="32" cy="32" r="3.2" fill="#dc2626" stroke="none" /><circle cx="21" cy="43" r="3.2" fill="#dc2626" stroke="none" /><circle cx="43" cy="43" r="3.2" fill="#dc2626" stroke="none" /></g>
    case 'g3s_chess': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><path d="M18 52h28l-4-8H22z" fill="#334155" /><path d="M24 44l3-16h10l3 16z" fill="#64748b" /><circle cx="32" cy="20" r="8" fill="#fbbf24" /><path d="M32 8v5M29 10h6" strokeWidth="2.4" /></g>
    case 'g3s_flashlight': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><polygon points="8,24 24,20 24,44 8,40" fill="#fef08a" stroke="#eab308" /><rect x="24" y="22" width="10" height="20" rx="2" fill="#f97316" /><rect x="34" y="25" width="22" height="14" rx="3" fill="#334155" /></g>

    // 5. Huy hiệu Chinh phục & Khen thưởng Lớp 3
    case 'g3s_trophy': return <g {...S} stroke="#92400e" strokeWidth="2.2"><path d="M18 12h28v14a14 14 0 0 1-28 0z" fill="#facc15" /><path d="M18 16H10a6 6 0 0 0 8 8M46 16h8a6 6 0 0 1-8 8" fill="none" strokeWidth="2.6" /><rect x="28" y="38" width="8" height="10" fill="#eab308" /><rect x="20" y="48" width="24" height="6" rx="2" fill="#b45309" /></g>
    case 'g3s_medal': return <g {...S} stroke="#92400e" strokeWidth="2.2"><polygon points="22,36 16,58 26,52 32,58" fill="#2563eb" stroke="#1e3a8a" /><polygon points="42,36 48,58 38,52 32,58" fill="#ef4444" stroke="#991b1b" /><circle cx="32" cy="25" r="16" fill="#fde047" /><polygon points="32,14 35,21 43,22 37,27 39,35 32,31 25,35 27,27 21,22 29,21" fill="#f59e0b" /></g>
    case 'g3s_b_mental': return <g {...S} stroke="#1e3a8a" strokeWidth="2"><polygon points="32,6 56,18 50,46 32,58 14,46 8,18" fill="#dbeafe" /><text x="32" y="28" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1d4ed8" stroke="none">SIÊU</text><text x="32" y="40" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a" stroke="none">TÍNH NHẨM</text></g>
    case 'g3s_b_detect': return <g {...S} stroke="#7c2d12" strokeWidth="2"><polygon points="32,6 56,18 50,46 32,58 14,46 8,18" fill="#ffedd5" /><text x="32" y="28" textAnchor="middle" fontSize="9" fontWeight="800" fill="#c2410c" stroke="none">THÁM TỬ</text><text x="32" y="40" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a" stroke="none">TOÁN HỌC</text></g>
    case 'g3s_stamp_ex': return <g {...S}><rect x="4" y="16" width="56" height="32" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="2.4" strokeDasharray="4 2" /><text x="32" y="36" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803d">XUẤT SẮC!</text></g>
    case 'g3s_stamp_think': return <g {...S}><rect x="4" y="16" width="56" height="32" rx="8" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.4" strokeDasharray="4 2" /><text x="32" y="36" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369a1">TƯ DUY TỐT!</text></g>
    case 'g3s_stamp_check': return <g {...S}><rect x="4" y="16" width="56" height="32" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2.4" strokeDasharray="4 2" /><text x="32" y="31" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#b45309">KIỂM TRA</text><text x="32" y="42" textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#b45309">LẠI NHÉ!</text></g>
    case 'g3s_5stars': return <g {...S} stroke="#a16207" strokeWidth="1.5" fill="#facc15">{[10, 21, 32, 43, 54].map((x, i) => <polygon key={i} points={`${x},22 ${x + 2},28 ${x + 7},28.5 ${x + 3},32 ${x + 4},38 ${x},35 ${x - 4},38 ${x - 3},32 ${x - 7},28.5 ${x - 2},28`} />)}</g>
    case 'g3s_bolt': return <polygon {...S} points="36,6 14,36 30,36 26,58 50,26 34,26" fill="#facc15" stroke="#b45309" strokeWidth="2.4" />
    case 'g3s_flagwin': return <g {...S} stroke="#1e293b" strokeWidth="2.4"><line x1="16" y1="8" x2="16" y2="56" strokeWidth="3.2" /><path d="M16 10h34l-8 11 8 11H16z" fill="#ef4444" stroke="#991b1b" /><polygon points="30,15 32,20 37,20 33,23 34,28 30,25 26,28 27,23 23,20 28,20" fill="#fde047" stroke="none" /></g>

    // 6. Thiên nhiên, Thể thao & Đời sống
    case 'g3s_squirrel': return <g {...S} stroke="#78350f" strokeWidth="2.2"><path d="M18 46C6 36 8 16 20 14c8 0 10 8 6 14" fill="#d97706" /><ellipse cx="34" cy="40" rx="11" ry="12" fill="#f59e0b" /><circle cx="40" cy="24" r="9" fill="#f59e0b" /><circle cx="43" cy="22" r="1.8" fill="#1e293b" stroke="none" /></g>
    case 'g3s_owl': return <g {...S} stroke="#4c1d95" strokeWidth="2.2"><ellipse cx="32" cy="36" rx="18" ry="20" fill="#7c3aed" /><circle cx="25" cy="28" r="6" fill="#ffffff" /><circle cx="39" cy="28" r="6" fill="#ffffff" /><circle cx="25" cy="28" r="2.5" fill="#0f172a" stroke="none" /><circle cx="39" cy="28" r="2.5" fill="#0f172a" stroke="none" /><polygon points="32,32 28,37 36,37" fill="#facc15" /></g>
    case 'g3s_dolphin': return <g {...S} stroke="#0369a1" strokeWidth="2.2"><path d="M10 42c6-18 24-26 40-16 4 2 8 6 6 10-6-2-10 0-16 4-8 6-18 6-30 2z" fill="#38bdf8" /><circle cx="42" cy="28" r="2" fill="#0f172a" stroke="none" /></g>
    case 'g3s_octopus': return <g {...S} stroke="#9d174d" strokeWidth="2.2"><circle cx="32" cy="24" r="15" fill="#ec4899" /><circle cx="26" cy="23" r="2.2" fill="#0f172a" stroke="none" /><circle cx="38" cy="23" r="2.2" fill="#0f172a" stroke="none" /><path d="M16 36c-6 6-4 14 2 16M24 38c-2 8-4 14 2 18M32 39v17M40 38c2 8 4 14-2 18M48 36c6 6 4 14-2 16" fill="none" strokeWidth="3.2" stroke="#ec4899" /></g>
    case 'g3s_football': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><circle cx="32" cy="32" r="22" fill="#ffffff" /><polygon points="32,22 41,28 38,38 26,38 23,28" fill="#1e293b" /><path d="M32 10v12M52 25l-11 3M45 50l-7-12M19 50l7-12M12 25l11 3" /></g>
    case 'g3s_tent': return <g {...S} stroke="#14532d" strokeWidth="2.2"><polygon points="8,52 32,14 56,52" fill="#22c55e" /><polygon points="24,52 32,32 40,52" fill="#1e293b" /><line x1="32" y1="8" x2="32" y2="14" stroke="#dc2626" /></g>
    case 'g3s_bike': return <g {...S} stroke="#0f172a" strokeWidth="2.4"><circle cx="16" cy="42" r="10" fill="none" stroke="#0369a1" strokeWidth="3" /><circle cx="48" cy="42" r="10" fill="none" stroke="#0369a1" strokeWidth="3" /><path d="M16 42l12-16h12l8 16M28 26l4 16H16M40 26l4-6h6" fill="none" stroke="#ea580c" strokeWidth="2.6" /></g>
    case 'g3s_harvest': return <g {...S} stroke="#78350f" strokeWidth="2.2"><path d="M22 18h20l8 28a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" fill="#fde68a" /><path d="M24 18l-4-8h24l-4 8z" fill="#f59e0b" /><path d="M20 22h24" stroke="#dc2626" strokeWidth="2.8" /></g>
    case 'g3s_ecotree': return <g {...S} stroke="#14532d" strokeWidth="2.2"><rect x="28" y="38" width="8" height="18" rx="2" fill="#92400e" stroke="#78350f" /><circle cx="32" cy="24" r="16" fill="#22c55e" /><circle cx="21" cy="30" r="10" fill="#16a34a" /><circle cx="43" cy="30" r="10" fill="#16a34a" /></g>
    case 'g3s_backpack': return <g {...S} stroke="#1e3a8a" strokeWidth="2.2"><path d="M24 14a8 8 0 0 1 16 0" fill="none" strokeWidth="3" /><rect x="14" y="16" width="36" height="38" rx="10" fill="#2563eb" /><rect x="20" y="32" width="24" height="16" rx="4" fill="#60a5fa" /><line x1="20" y1="38" x2="44" y2="38" stroke="#fde047" strokeWidth="2.4" /></g>

    // A. Khủng long & Sinh vật kì thú (10)
    case 'g3s_dino_trex': return <g {...S} stroke="#14532d" strokeWidth="2.2"><path d="M12 42c6 0 10-4 12-10V18c0-6 5-10 12-10h12c4 0 7 3 7 7v5c0 4-3 6-7 6h-6v10l5 16h-7l-4-11h-7l-3 11h-7l3-10H12z" fill="#22c55e" /><circle cx="44" cy="14" r="2" fill="#0f172a" stroke="none" /><path d="M40 22h11" stroke="#14532d" strokeWidth="1.8" /><path d="M24 16l-4 3M24 23l-4 3" stroke="#f59e0b" strokeWidth="2.4" /></g>
    case 'g3s_dino_long': return <g {...S} stroke="#065f46" strokeWidth="2.2"><path d="M10 48c6-2 10-8 14-10h14c6 0 10 4 10 10v6h-6v-6H28v6h-6v-7c-4 2-8 4-12 1z" fill="#34d399" /><path d="M38 38V14c0-4 3-6 7-6h6c3 0 5 2 5 5s-2 5-5 5h-7v20z" fill="#34d399" /><circle cx="49" cy="12" r="1.8" fill="#0f172a" stroke="none" /><circle cx="28" cy="41" r="2.2" fill="#10b981" stroke="none" /><circle cx="35" cy="43" r="1.8" fill="#10b981" stroke="none" /></g>
    case 'g3s_dino_tri': return <g {...S} stroke="#78350f" strokeWidth="2.2"><path d="M12 42c0-10 8-16 18-16h10l6-10 6 10c4 2 6 6 6 12v8h-6v-6H24v6h-6v-6z" fill="#f59e0b" /><path d="M48 26l8-6M52 32l7-2" stroke="#fef3c7" strokeWidth="2.8" /><circle cx="46" cy="31" r="2" fill="#0f172a" stroke="none" /></g>
    case 'g3s_dino_egg': return <g {...S} stroke="#78350f" strokeWidth="2.2"><path d="M16 36c0-14 7-26 16-26s16 12 16 26c0 11-7 18-16 18s-16-7-16-18z" fill="#fef3c7" /><path d="M16 34l8-5 8 6 8-6 8 5" fill="none" stroke="#b45309" strokeWidth="2.4" /><circle cx="25" cy="22" r="2.5" fill="#22c55e" stroke="none" /><circle cx="38" cy="44" r="3" fill="#22c55e" stroke="none" /></g>
    case 'g3s_dino_paw': return <g {...S} stroke="#7c2d12" strokeWidth="2.2" fill="#d97706"><ellipse cx="32" cy="42" rx="14" ry="11" /><ellipse cx="16" cy="24" rx="5" ry="9" transform="rotate(-18 16 24)" /><ellipse cx="32" cy="18" rx="5.5" ry="10" /><ellipse cx="48" cy="24" rx="5" ry="9" transform="rotate(18 48 24)" /></g>
    case 'g3s_fox_glasses': return <g {...S} stroke="#7c2d12" strokeWidth="2.2"><polygon points="14,12 24,24 12,28" fill="#f97316" /><polygon points="50,12 40,24 52,28" fill="#f97316" /><path d="M14 28c0-10 8-14 18-14s18 4 18 14c0 12-9 22-18 24-9-2-18-12-18-24z" fill="#fb923c" /><path d="M18 36c4 8 10 14 14 16 4-2 10-8 14-16l-14 4z" fill="#fff7ed" stroke="none" /><circle cx="24" cy="31" r="6" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" /><circle cx="40" cy="31" r="6" fill="#e0f2fe" stroke="#1e293b" strokeWidth="2.2" /><line x1="30" y1="31" x2="34" y2="31" stroke="#1e293b" strokeWidth="2.2" /><circle cx="32" cy="42" r="2.5" fill="#1e293b" stroke="none" /></g>
    case 'g3s_octo_pen': return <g {...S} stroke="#6b21a8" strokeWidth="2.2"><circle cx="28" cy="24" r="14" fill="#a855f7" /><circle cx="23" cy="23" r="2" fill="#0f172a" stroke="none" /><circle cx="33" cy="23" r="2" fill="#0f172a" stroke="none" /><path d="M14 36c-5 6-3 14 3 16M22 38c-2 8-3 14 3 16M30 38c2 8 3 14-3 16M38 35c5 4 9 3 12-2" fill="none" stroke="#a855f7" strokeWidth="3.5" /><polygon points="44,40 56,16 60,19 48,43" fill="#facc15" stroke="#92400e" strokeWidth="1.8" /></g>
    case 'g3s_cat_astro': return <g {...S} stroke="#1e3a8a" strokeWidth="2.2"><circle cx="32" cy="34" r="20" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.8" /><polygon points="20,24 24,14 29,22" fill="#fb923c" /><polygon points="44,24 40,14 35,22" fill="#fb923c" /><circle cx="32" cy="35" r="12" fill="#fdba74" /><circle cx="28" cy="33" r="1.8" fill="#0f172a" stroke="none" /><circle cx="36" cy="33" r="1.8" fill="#0f172a" stroke="none" /><path d="M29 39q3 3 6 0" fill="none" stroke="#7c2d12" /></g>
    case 'g3s_turtle_det': return <g {...S} stroke="#14532d" strokeWidth="2.2"><path d="M12 42a18 16 0 0 1 36 0z" fill="#16a34a" /><circle cx="48" cy="34" r="7" fill="#4ade80" /><circle cx="50" cy="32" r="1.6" fill="#0f172a" stroke="none" /><path d="M40 28h16l-3-6H43z" fill="#92400e" stroke="#78350f" /><rect x="16" y="42" width="7" height="8" rx="2" fill="#4ade80" /><rect x="37" y="42" width="7" height="8" rx="2" fill="#4ade80" /></g>
    case 'g3s_owl_glasses': return <g {...S} stroke="#312e81" strokeWidth="2.2"><ellipse cx="32" cy="36" rx="17" ry="19" fill="#6366f1" /><circle cx="24" cy="29" r="6.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" /><circle cx="40" cy="29" r="6.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" /><line x1="30.5" y1="29" x2="33.5" y2="29" stroke="#0f172a" strokeWidth="2.4" /><circle cx="24" cy="29" r="2.2" fill="#0f172a" stroke="none" /><circle cx="40" cy="29" r="2.2" fill="#0f172a" stroke="none" /><polygon points="32,33 28,38 36,38" fill="#facc15" /></g>

    // B. Game học tập & "Lên cấp" (10)
    case 'g3s_gamepad': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><rect x="8" y="20" width="48" height="26" rx="12" fill="#4f46e5" /><path d="M18 33h10M23 28v10" stroke="#ffffff" strokeWidth="2.8" /><circle cx="42" cy="30" r="2.5" fill="#facc15" stroke="none" /><circle cx="47" cy="35" r="2.5" fill="#34d399" stroke="none" /></g>
    case 'g3s_levelup': return <g {...S}><polygon points="32,6 56,22 46,22 46,56 18,56 18,22 8,22" fill="#22c55e" stroke="#14532d" strokeWidth="2.2" /><text x="32" y="37" textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">LEVEL</text><text x="32" y="48" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fef08a">UP!</text></g>
    case 'g3s_top1': return <g {...S}><polygon points="32,6 54,18 48,48 32,58 16,48 10,18" fill="#facc15" stroke="#92400e" strokeWidth="2.4" /><text x="32" y="30" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">TOP</text><text x="32" y="46" textAnchor="middle" fontSize="16" fontWeight="900" fill="#dc2626">#1</text></g>
    case 'g3s_pixel_cup': return <g {...S} stroke="#92400e" strokeWidth="2"><rect x="18" y="10" width="28" height="22" fill="#facc15" /><rect x="10" y="14" width="8" height="12" fill="none" strokeWidth="2.5" /><rect x="46" y="14" width="8" height="12" fill="none" strokeWidth="2.5" /><rect x="27" y="32" width="10" height="14" fill="#eab308" /><rect x="18" y="46" width="28" height="8" fill="#b45309" /></g>
    case 'g3s_heart_hp': return <path {...S} d="M32 54S10 39 10 23c0-8 6-13 12-13 5 0 8 3 10 6 2-3 5-6 10-6 6 0 12 5 12 13 0 16-22 31-22 31z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    case 'g3s_star_8bit': return <g {...S} fill="#facc15" stroke="#92400e" strokeWidth="1.8"><rect x="26" y="8" width="12" height="12" /><rect x="20" y="20" width="24" height="12" /><rect x="8" y="24" width="48" height="10" /><rect x="16" y="34" width="32" height="10" /><rect x="12" y="44" width="12" height="10" /><rect x="40" y="44" width="12" height="10" /></g>
    case 'g3s_game_shield': return <g {...S} stroke="#1e3a8a" strokeWidth="2.4"><path d="M12 12l20-6 20 6v18c0 14-20 26-20 26S12 44 12 30z" fill="#3b82f6" /><path d="M20 18l12-4 12 4v12c0 9-12 16-12 16s-12-7-12-16z" fill="#93c5fd" /><polygon points="32,20 35,27 42,27 36,31 38,38 32,34 26,38 28,31 22,27 29,27" fill="#fef08a" stroke="none" /></g>
    case 'g3s_speed_bolt': return <g {...S}><polygon points="38,6 14,35 29,35 24,58 50,27 35,27" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.4" /><path d="M10 18h10M8 26h8" stroke="#f59e0b" strokeWidth="2.6" /></g>
    case 'g3s_check_flag': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><line x1="14" y1="8" x2="14" y2="56" strokeWidth="3.2" /><rect x="14" y="10" width="38" height="24" fill="#ffffff" /><rect x="14" y="10" width="9.5" height="8" fill="#0f172a" stroke="none" /><rect x="33" y="10" width="9.5" height="8" fill="#0f172a" stroke="none" /><rect x="23.5" y="18" width="9.5" height="8" fill="#0f172a" stroke="none" /><rect x="42.5" y="18" width="9.5" height="8" fill="#0f172a" stroke="none" /><rect x="14" y="26" width="9.5" height="8" fill="#0f172a" stroke="none" /><rect x="33" y="26" width="9.5" height="8" fill="#0f172a" stroke="none" /></g>
    case 'g3s_stopwatch': return <g {...S} stroke="#0f172a" strokeWidth="2.2"><rect x="26" y="6" width="12" height="5" rx="2" fill="#ef4444" /><circle cx="32" cy="35" r="20" fill="#e0f2fe" /><circle cx="32" cy="35" r="15" fill="#ffffff" /><line x1="32" y1="35" x2="32" y2="23" stroke="#dc2626" strokeWidth="2.6" /><line x1="32" y1="35" x2="41" y2="39" stroke="#0f172a" strokeWidth="2.2" /></g>

    // C. Truyện tranh & Nhãn cảm xúc lớp 3 (10)
    case 'g3s_cm_bingo': return <g {...S}><path d="M8 16h48v26H28l-10 10v-10H8z" fill="#fef08a" stroke="#1e293b" strokeWidth="2.4" /><text x="32" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill="#dc2626">BINGO!</text></g>
    case 'g3s_cm_dinh': return <g {...S}><path d="M6 16h52v26H36l10 10v-10H6z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.4" /><text x="32" y="34" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#1e3a8a">ĐỈNH QUÁ!</text></g>
    case 'g3s_cm_nham': return <g {...S}><polygon points="6,18 58,14 54,44 10,46" fill="#dcfce7" stroke="#15803d" strokeWidth="2.4" /><text x="32" y="29" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#15803d">SIÊU</text><text x="32" y="40" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0f172a">NHẨM!</text></g>
    case 'g3s_cm_colen': return <g {...S}><path d="M8 14h48a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H26l-10 10v-10H8a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" fill="#ffedd5" stroke="#ea580c" strokeWidth="2.4" /><text x="32" y="33" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#c2410c">CỐ LÊN!</text></g>
    case 'g3s_cm_goiy': return <g {...S}><path d="M6 16h52v26H24l-8 10v-10H6z" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2.4" /><text x="32" y="34" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#6d28d9">GỢI Ý NÈ!</text></g>
    case 'g3s_cm_idea': return <g {...S} stroke="#a16207" strokeWidth="2.2"><path d="M21 37a15 15 0 1 1 22 0c-3 3-4 6-4 9H25c0-3-1-6-4-9z" fill="#fde047" /><rect x="25" y="46" width="14" height="8" rx="2" fill="#cbd5e1" stroke="#334155" /><path d="M32 3v6M8 22H3M61 22h-5M14 9l4 4M50 9l-4 4" stroke="#ea580c" strokeWidth="2.6" /></g>
    case 'g3s_cm_qmark': return <g {...S}><path d="M21 22c0-7 5-12 12-12 7 0 12 4 12 11 0 6-4 8-8 11-3 2-4 4-4 7h-7c0-6 3-9 7-12 3-2 4-4 4-6 0-3-2-4-5-4-3 0-5 2-5 5z" fill="#ec4899" stroke="#831843" strokeWidth="2.2" /><circle cx="30" cy="49" r="5" fill="#facc15" stroke="#831843" strokeWidth="2.2" /></g>
    case 'g3s_cm_boom': return <g {...S}><polygon points="32,4 39,18 55,12 46,26 60,34 45,40 52,55 37,47 32,60 27,47 12,55 19,40 4,34 18,26 9,12 25,18" fill="#fde047" stroke="#dc2626" strokeWidth="2.4" /><text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#dc2626">HAY!</text></g>
    case 'g3s_cm_mega': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><polygon points="16,26 48,12 48,46 16,36" fill="#ef4444" /><rect x="10" y="25" width="8" height="12" rx="2" fill="#fde047" /><path d="M20 37l4 14h6l-3-12" fill="#334155" /><path d="M53 20l6-3M54 29h7M53 38l6 3" stroke="#f59e0b" strokeWidth="2.6" /></g>
    case 'g3s_cm_hi5': return <g {...S} stroke="#92400e" strokeWidth="2.2"><path d="M20 34V18a3 3 0 0 1 6 0v10V12a3 3 0 0 1 6 0v16V14a3 3 0 0 1 6 0v16V20a3 3 0 0 1 6 0v20c0 9-6 15-14 15-9 0-15-6-15-15v-9a3 3 0 0 1 5 3z" fill="#fde68a" /><path d="M12 12l4 4M52 12l-4 4M32 4v4" stroke="#f59e0b" strokeWidth="2.4" /></g>

    // D. Phụ kiện Sổ tay & Washi Tape (10)
    case 'g3s_washi_check': return <g {...S} transform="rotate(-14 32 32)"><rect x="6" y="22" width="52" height="20" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="2" /><path d="M16 22v20M26 22v20M36 22v20M46 22v20M6 32h52" stroke="#ffffff" strokeWidth="2" opacity="0.85" /></g>
    case 'g3s_washi_star': return <g {...S} transform="rotate(10 32 32)"><rect x="6" y="22" width="52" height="20" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" /><text x="16" y="36" fontSize="12" fill="#fef08a">★</text><text x="32" y="36" fontSize="12" fill="#fef08a">★</text><text x="48" y="36" fontSize="12" fill="#fef08a">★</text></g>
    case 'g3s_paperclip': return <path {...S} d="M24 44V18a8 8 0 0 1 16 0v28a12 12 0 0 1-24 0V22a4 4 0 0 1 8 0v22" fill="none" stroke="#475569" strokeWidth="3.6" />
    case 'g3s_pushpin': return <g {...S} stroke="#991b1b" strokeWidth="2.2"><circle cx="32" cy="22" r="13" fill="#ef4444" /><circle cx="28" cy="18" r="3.5" fill="#fca5a5" stroke="none" /><line x1="32" y1="35" x2="32" y2="56" stroke="#475569" strokeWidth="3.4" /></g>
    case 'g3s_stickynote': return <g {...S} stroke="#a16207" strokeWidth="2.2"><path d="M12 10h40v34L40 54H12z" fill="#fef08a" /><polygon points="40,44 52,44 40,54" fill="#facc15" /><path d="M19 22h26M19 31h20" stroke="#ca8a04" strokeWidth="2.2" /></g>
    case 'g3s_nametag': return <g {...S} stroke="#0369a1" strokeWidth="2.2"><rect x="6" y="16" width="52" height="32" rx="7" fill="#ffffff" /><path d="M6 23a7 7 0 0 1 7-7h38a7 7 0 0 1 7 7v5H6z" fill="#0284c7" /><text x="32" y="25" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#ffffff" stroke="none">TÊN EM</text><line x1="14" y1="39" x2="50" y2="39" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" /></g>
    case 'g3s_protractor': return <g {...S} stroke="#0f766e" strokeWidth="2.2"><path d="M8 46a24 24 0 0 1 48 0z" fill="#ccfbf1" /><path d="M20 46a12 12 0 0 1 24 0z" fill="#ffffff" /><path d="M32 22v6M16 32l4 3M48 32l-4 3" stroke="#0f172a" strokeWidth="1.8" /></g>
    case 'g3s_eraser': return <g {...S} stroke="#1e293b" strokeWidth="2.2"><rect x="12" y="18" width="40" height="28" rx="6" fill="#fda4af" /><rect x="34" y="18" width="18" height="28" rx="4" fill="#60a5fa" /><circle cx="21" cy="30" r="1.8" fill="#0f172a" stroke="none" /><circle cx="29" cy="30" r="1.8" fill="#0f172a" stroke="none" /><path d="M22 36q3 3 6 0" fill="none" stroke="#0f172a" strokeWidth="1.8" /></g>
    case 'g3s_sharpener': return <g {...S} stroke="#1e3a8a" strokeWidth="2.2"><rect x="14" y="16" width="36" height="32" rx="6" fill="#38bdf8" /><rect x="26" y="22" width="18" height="20" rx="2" fill="#e2e8f0" stroke="#475569" /><circle cx="35" cy="32" r="3" fill="#475569" stroke="none" /><circle cx="20" cy="32" r="4" fill="#1e293b" stroke="none" /></g>
    case 'g3s_highlighter': return <g {...S} stroke="#1e293b" strokeWidth="2.2" transform="rotate(-32 32 32)"><rect x="22" y="12" width="20" height="34" rx="4" fill="#fde047" /><polygon points="24,46 40,46 37,56 27,56" fill="#facc15" /><rect x="22" y="12" width="20" height="9" rx="2" fill="#22c55e" /></g>
    default: return <circle cx="32" cy="32" r="18" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
  }
}

export function G3StickerSvg({ id, size = '100%', lineArt = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${lineArt ? 'svg-lineart' : ''} ${className}`}
      style={{ width: size, height: size, flex: 'none', background: 'transparent' }}
      aria-label={id}
    >
      {drawSticker(id)}
    </svg>
  )
}
