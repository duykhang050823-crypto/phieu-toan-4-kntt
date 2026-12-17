import React from 'react'
import { normalizeVi } from './themes'

export const G4_STICKER_CATS = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'geo', label: 'Hình học & Đo lường' },
  { id: 'astro', label: 'Thiên văn & Vũ trụ' },
  { id: 'stem', label: 'STEM & Dữ liệu' },
  { id: 'world', label: 'Lịch sử & Địa lí' },
  { id: 'frac', label: 'Phân số & Đời sống' },
  { id: 'study', label: 'Huy hiệu Studygram' },
]

// 60 Sticker SVG Lớp 4 – nền trong suốt 100%, sắc nét cả in màu & photocopy đen trắng
const RAW_G4_STICKERS = [
  // 1. Dụng cụ Hình học & Đo lường Lớp 4 (10)
  ['g4s_protractor', 'geo', 'Thước đo góc 180°', 'thuoc do goc do'],
  ['g4s_setsquare', 'geo', 'Ê ke trong suốt', 'e ke goc vuong'],
  ['g4s_compass_draw', 'geo', 'Com-pa kĩ thuật', 'com pa ve hinh'],
  ['g4s_tape', 'geo', 'Thước cuộn đo độ dài', 'thuoc cuon do'],
  ['g4s_truck_ton', 'geo', 'Xe tải cân Tấn', 'xe tai tan ta yen'],
  ['g4s_stopwatch', 'geo', 'Đồng hồ bấm giây', 'dong ho bam giay'],
  ['g4s_century_cal', 'geo', 'Tờ lịch Thế kỉ XXI', 'the ki xxi la ma'],
  ['g4s_parallelogram', 'geo', 'Hình bình hành 3D', 'hinh binh hanh'],
  ['g4s_rhombus', 'geo', 'Hình thoi pha lê', 'hinh thoi'],
  ['g4s_cube_million', 'geo', 'Khối lập phương 1 triệu', 'khoi lap phuong 1 trieu'],

  // 2. Thiên văn & Vũ trụ (10)
  ['g4s_earth', 'astro', 'Trái Đất', 'trai dat hanh tinh'],
  ['g4s_mars', 'astro', 'Sao Hỏa', 'sao hoa vu tru'],
  ['g4s_saturn', 'astro', 'Sao Thổ có vành đai', 'sao tho vanh dai'],
  ['g4s_sun', 'astro', 'Mặt Trời', 'mat troi he mat troi'],
  ['g4s_spaceship', 'astro', 'Tàu vũ trụ', 'tau vu tru ten lua'],
  ['g4s_satellite', 'astro', 'Vệ tinh nhân tạo', 've tinh'],
  ['g4s_telescope', 'astro', 'Kính thiên văn', 'kinh thien van'],
  ['g4s_astro_bot', 'astro', 'Phi hành gia Rô-bốt', 'phi hanh gia robot'],
  ['g4s_dipper', 'astro', 'Chòm sao Bắc Đẩu', 'chom sao bac dau'],
  ['g4s_meteor', 'astro', 'Thiên thạch', 'thien thach sao bang'],

  // 3. Khoa học, STEM & Dữ liệu (10)
  ['g4s_barchart', 'stem', 'Biểu đồ cột mini', 'bieu do cot thong ke'],
  ['g4s_beaker', 'stem', 'Cốc thí nghiệm', 'coc thi nghiem hoa hoc'],
  ['g4s_microscope', 'stem', 'Kính hiển vi', 'kinh hien vi khoa hoc'],
  ['g4s_cpu', 'stem', 'Mạch điện tử CPU', 'mach dien tu cpu'],
  ['g4s_magnet', 'stem', 'Nam châm', 'nam cham stem'],
  ['g4s_bulb', 'stem', 'Bóng đèn sáng kiến', 'bong den sang kien y tuong'],
  ['g4s_gears', 'stem', 'Bánh răng đôi', 'banh rang ky thuat'],
  ['g4s_calculator', 'stem', 'Máy tính cầm tay', 'may tinh cam tay'],
  ['g4s_windmill', 'stem', 'Cối xay gió', 'coi xay gio nang luong'],
  ['g4s_filter', 'stem', 'Chai lọc nước STEM', 'loc nuoc stem'],

  // 4. Lịch sử, Địa lí & Thế giới (10)
  ['g4s_globe', 'world', 'Quả địa cầu', 'qua dia cau dia li'],
  ['g4s_compass_old', 'world', 'La bàn cổ', 'la ban phuong huong'],
  ['g4s_lighthouse', 'world', 'Ngọn hải đăng', 'ngon hai dang bien'],
  ['g4s_lungcu', 'world', 'Cột cờ Lũng Cú', 'cot co lung cu viet nam'],
  ['g4s_bridge', 'world', 'Cầu dây văng', 'cau day vang'],
  ['g4s_scroll', 'world', 'Cuộn giấy biên niên sử', 'cuon giay lich su'],
  ['g4s_tower', 'world', 'Tháp cổ', 'thap co di tich'],
  ['g4s_ship', 'world', 'Con tàu biển', 'con tau bien'],
  ['g4s_plane', 'world', 'Máy bay dân dụng', 'may bay'],
  ['g4s_vnmap', 'world', 'Bản đồ Việt Nam', 'ban do viet nam'],

  // 5. Phân số & Đời sống thực tiễn (10)
  ['g4s_pizza', 'frac', 'Bánh Pizza chia phần', 'pizza phan so'],
  ['g4s_choco', 'frac', 'Thanh sô-cô-la chia ô', 'so co la phan so'],
  ['g4s_fracstrip', 'frac', 'Băng giấy chia phân số', 'bang giay phan so'],
  ['g4s_jug', 'frac', 'Ca đong lít', 'ca dong lit'],
  ['g4s_chess', 'frac', 'Bàn cờ vua', 'ban co vua'],
  ['g4s_dice', 'frac', 'Xúc xắc 6 mặt', 'xuc xac xac suat'],
  ['g4s_spinner', 'frac', 'Vòng quay xác suất', 'vong quay xac suat'],
  ['g4s_basket', 'frac', 'Giỏ trái cây', 'gio trai cay'],
  ['g4s_mathbook', 'frac', 'Quyển sách Toán mở', 'sach toan'],
  ['g4s_flipcards', 'frac', 'Thẻ phân số đảo ngược', 'dao nguoc phan so'],

  // 6. Huy hiệu & Nhãn dán Studygram Lớp 4 (10)
  ['g4s_badge_frac', 'study', 'Huy hiệu Bậc thầy Phân số', 'huy hieu bac thay phan so'],
  ['g4s_badge_geo', 'study', 'Huy hiệu Kĩ sư Hình học', 'huy hieu ki su hinh hoc'],
  ['g4s_badge_mental', 'study', 'Huy hiệu Siêu tính nhẩm', 'huy hieu sieu tinh nham'],
  ['g4s_stamp_10', 'study', 'Tem Xuất sắc 10/10', 'tem xuat sac 10'],
  ['g4s_stamp_sharp', 'study', 'Tem Tư duy sắc bén', 'tem tu duy sac ben'],
  ['g4s_stamp_check', 'study', 'Tem Kiểm tra bước tính', 'tem kiem tra buoc tinh'],
  ['g4s_trophy', 'study', 'Cúp Vàng Olympic Toán', 'cup vang olympic'],
  ['g4s_paperclip', 'study', 'Kẹp giấy kim loại', 'kep giay studygram'],
  ['g4s_washi', 'study', 'Băng dính Washi kẻ ô', 'washi tape studygram'],
  ['g4s_arrow_hi', 'study', 'Mũi tên Highlight', 'mui ten highlight'],
]

export const G4_STICKERS = RAW_G4_STICKERS.map(([id, cat, label, kw]) => ({
  id, cat, label,
  searchKey: normalizeVi(`${label} ${kw} ${cat}`),
}))

function renderShape(id, lineArt) {
  const s = '#0f172a'
  const c = (hex) => (lineArt ? '#ffffff' : hex)
  const f = (hex) => (lineArt ? '#000000' : hex)

  switch (id) {
    // 1. Hình học & Đo lường
    case 'g4s_protractor':
      return (<><path d="M6 48 A26 26 0 0 1 58 48 Z" fill={c('#ccfbf1')} stroke={s} strokeWidth="2.4" /><path d="M16 48 A16 16 0 0 1 48 48" fill="none" stroke={s} strokeWidth="1.4" strokeDasharray="3 2" /><path d="M32 22v6M15 31l4 4M49 31l-4 4M32 48V38" stroke={s} strokeWidth="1.6" /><text x="32" y="45" textAnchor="middle" fontSize="8" fontWeight="800" fill={s}>180°</text></>)
    case 'g4s_setsquare':
      return (<><polygon points="10,54 10,10 54,54" fill={c('#e0f2fe')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /><polygon points="18,46 18,26 38,46" fill="#fff" stroke={s} strokeWidth="1.6" /><path d="M10 46h8v8" fill="none" stroke={f('#dc2626')} strokeWidth="1.6" /></>)
    case 'g4s_compass_draw':
      return (<><circle cx="32" cy="12" r="5" fill={c('#cbd5e1')} stroke={s} strokeWidth="2.2" /><line x1="32" y1="4" x2="32" y2="7" stroke={s} strokeWidth="2.4" /><line x1="29" y1="16" x2="16" y2="56" stroke={s} strokeWidth="2.8" strokeLinecap="round" /><line x1="35" y1="16" x2="48" y2="56" stroke={s} strokeWidth="2.8" strokeLinecap="round" /><path d="M21 38q11 4 22 0" fill="none" stroke={f('#0d9488')} strokeWidth="2" /></>)
    case 'g4s_tape':
      return (<><rect x="8" y="18" width="34" height="32" rx="10" fill={c('#f59e0b')} stroke={s} strokeWidth="2.4" /><circle cx="25" cy="34" r="7" fill={c('#fef3c7')} stroke={s} strokeWidth="1.8" /><path d="M42 42h16v8H42" fill={c('#fde047')} stroke={s} strokeWidth="2" /><path d="M46 42v4M50 42v4M54 42v4" stroke={s} strokeWidth="1.4" /></>)
    case 'g4s_truck_ton':
      return (<><rect x="6" y="18" width="32" height="24" rx="3" fill={c('#0d9488')} stroke={s} strokeWidth="2.2" /><path d="M38 26h12l6 8v8H38z" fill={c('#38bdf8')} stroke={s} strokeWidth="2.2" strokeLinejoin="round" /><circle cx="17" cy="46" r="6" fill={c('#334155')} stroke={s} strokeWidth="2" /><circle cx="47" cy="46" r="6" fill={c('#334155')} stroke={s} strokeWidth="2" /><text x="22" y="34" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={lineArt ? '#000' : '#fff'}>TẤN</text></>)
    case 'g4s_stopwatch':
      return (<><rect x="27" y="6" width="10" height="5" rx="2" fill={c('#94a3b8')} stroke={s} strokeWidth="2" /><circle cx="32" cy="36" r="21" fill={c('#f0f9ff')} stroke={s} strokeWidth="2.5" /><path d="M32 36V23M32 36l9 5" stroke={f('#dc2626')} strokeWidth="2.4" strokeLinecap="round" /><circle cx="32" cy="36" r="2.5" fill={s} /></>)
    case 'g4s_century_cal':
      return (<><rect x="10" y="12" width="44" height="44" rx="6" fill="#fff" stroke={s} strokeWidth="2.4" /><path d="M10 24h44" stroke={s} strokeWidth="2.2" /><rect x="10" y="12" width="44" height="12" rx="4" fill={c('#0d9488')} stroke={s} strokeWidth="2.2" /><text x="32" y="45" textAnchor="middle" fontSize="16" fontWeight="900" fill={s}>XXI</text></>)
    case 'g4s_parallelogram':
      return (<><polygon points="18,16 56,16 46,48 8,48" fill={c('#bae6fd')} stroke={s} strokeWidth="2.5" strokeLinejoin="round" /><line x1="35" y1="12" x2="35" y2="20" stroke={f('#dc2626')} strokeWidth="2" /><line x1="27" y1="44" x2="27" y2="52" stroke={f('#dc2626')} strokeWidth="2" /></>)
    case 'g4s_rhombus':
      return (<><polygon points="32,6 56,32 32,58 8,32" fill={c('#99f6e4')} stroke={s} strokeWidth="2.5" strokeLinejoin="round" /><line x1="32" y1="6" x2="32" y2="58" stroke={s} strokeWidth="1.3" strokeDasharray="3 3" /><line x1="8" y1="32" x2="56" y2="32" stroke={s} strokeWidth="1.3" strokeDasharray="3 3" /></>)
    case 'g4s_cube_million':
      return (<><polygon points="32,8 54,20 32,32 10,20" fill={c('#99f6e4')} stroke={s} strokeWidth="2.2" /><polygon points="10,20 32,32 32,56 10,44" fill={c('#14b8a6')} stroke={s} strokeWidth="2.2" /><polygon points="54,20 32,32 32,56 54,44" fill={c('#0d9488')} stroke={s} strokeWidth="2.2" /><text x="32" y="23" textAnchor="middle" fontSize="8" fontWeight="900" fill={s}>10⁶</text></>)

    // 2. Thiên văn & Vũ trụ
    case 'g4s_earth':
      return (<><circle cx="32" cy="32" r="23" fill={c('#38bdf8')} stroke={s} strokeWidth="2.4" /><path d="M18 22c6-4 14-2 16 4s-4 10-10 12-10-4-6-16zM38 34c6-2 12 2 10 8s-10 8-12 2 0-8 2-10z" fill={c('#22c55e')} stroke={s} strokeWidth="1.5" /></>)
    case 'g4s_mars':
      return (<><circle cx="32" cy="32" r="22" fill={c('#f97316')} stroke={s} strokeWidth="2.4" /><circle cx="24" cy="24" r="4.5" fill={c('#ea580c')} stroke={s} strokeWidth="1.4" /><circle cx="40" cy="38" r="6" fill={c('#ea580c')} stroke={s} strokeWidth="1.4" /><circle cx="39" cy="21" r="2.8" fill={c('#fdba74')} /></>)
    case 'g4s_saturn':
      return (<><ellipse cx="32" cy="34" rx="28" ry="9" fill="none" stroke={f('#ca8a04')} strokeWidth="3.2" transform="rotate(-18 32 34)" /><circle cx="32" cy="32" r="15" fill={c('#fde047')} stroke={s} strokeWidth="2.4" /><path d="M8 42a28 9 -18 0 0 48-16" fill="none" stroke={f('#ca8a04')} strokeWidth="3.2" /></>)
    case 'g4s_sun':
      return (<><circle cx="32" cy="32" r="14" fill={c('#facc15')} stroke={s} strokeWidth="2.4" />{[0,45,90,135,180,225,270,315].map((a) => <line key={a} x1="32" y1="6" x2="32" y2="14" stroke={f('#ea580c')} strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${a} 32 32)`} />)}</>)
    case 'g4s_spaceship':
      return (<><path d="M32 6c10 10 12 24 10 36H22c-2-12 0-26 10-36z" fill={c('#e0f2fe')} stroke={s} strokeWidth="2.4" /><circle cx="32" cy="24" r="5" fill={c('#0284c7')} stroke={s} strokeWidth="1.8" /><path d="M22 34l-8 10h8M42 34l8 10h-8" fill={c('#ef4444')} stroke={s} strokeWidth="2" /><path d="M27 42l5 14 5-14" fill={c('#f59e0b')} stroke={s} strokeWidth="1.8" /></>)
    case 'g4s_satellite':
      return (<><rect x="24" y="22" width="16" height="20" rx="3" fill={c('#cbd5e1')} stroke={s} strokeWidth="2.2" /><rect x="4" y="24" width="16" height="16" fill={c('#0284c7')} stroke={s} strokeWidth="2" /><rect x="44" y="24" width="16" height="16" fill={c('#0284c7')} stroke={s} strokeWidth="2" /><path d="M32 22v-8M27 14h10" stroke={s} strokeWidth="2" /></>)
    case 'g4s_telescope':
      return (<><path d="M12 28l34-14 6 12-34 14z" fill={c('#38bdf8')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /><path d="M30 34L18 56M30 34l14 22M30 34v22" stroke={s} strokeWidth="2.4" strokeLinecap="round" /></>)
    case 'g4s_astro_bot':
      return (<><rect x="16" y="14" width="32" height="26" rx="10" fill={c('#e2e8f0')} stroke={s} strokeWidth="2.4" /><rect x="21" y="20" width="22" height="13" rx="5" fill={c('#0f172a')} /><circle cx="27" cy="26" r="2.2" fill="#38bdf8" /><circle cx="37" cy="26" r="2.2" fill="#38bdf8" /><rect x="20" y="42" width="24" height="14" rx="4" fill={c('#0d9488')} stroke={s} strokeWidth="2.2" /></>)
    case 'g4s_dipper':
      return (<><polyline points="8,20 20,16 30,24 38,32 54,28 52,44 38,44 38,32" fill="none" stroke={f('#0284c7')} strokeWidth="2" strokeDasharray="3 2" />{[[8,20],[20,16],[30,24],[38,32],[54,28],[52,44],[38,44]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3.8" fill={c('#facc15')} stroke={s} strokeWidth="1.6" />)}</>)
    case 'g4s_meteor':
      return (<><path d="M46 10L24 32M54 20L32 42M40 8L18 26" stroke={f('#f97316')} strokeWidth="2.4" strokeLinecap="round" /><circle cx="22" cy="42" r="12" fill={c('#94a3b8')} stroke={s} strokeWidth="2.4" /><circle cx="19" cy="39" r="2.5" fill={c('#64748b')} /><circle cx="26" cy="45" r="3" fill={c('#64748b')} /></>)

    // 3. Khoa học, STEM & Dữ liệu
    case 'g4s_barchart':
      return (<><path d="M10 10v44h46" fill="none" stroke={s} strokeWidth="2.5" strokeLinecap="round" /><rect x="16" y="34" width="9" height="20" fill={c('#0d9488')} stroke={s} strokeWidth="1.8" /><rect x="29" y="22" width="9" height="32" fill={c('#0284c7')} stroke={s} strokeWidth="1.8" /><rect x="42" y="14" width="9" height="40" fill={c('#f59e0b')} stroke={s} strokeWidth="1.8" /></>)
    case 'g4s_beaker':
      return (<><path d="M24 10h16v14l12 24a4 4 0 0 1-3.5 6H15.5A4 4 0 0 1 12 48l12-24z" fill={c('#ffffff')} stroke={s} strokeWidth="2.4" /><path d="M17 38h30l5 10a4 4 0 0 1-3.5 6H15.5A4 4 0 0 1 12 48z" fill={c('#14b8a6')} stroke={s} strokeWidth="1.6" /><line x1="21" y1="10" x2="43" y2="10" stroke={s} strokeWidth="2.8" strokeLinecap="round" /></>)
    case 'g4s_microscope':
      return (<><path d="M14 54h36" stroke={s} strokeWidth="3.2" strokeLinecap="round" /><path d="M36 16c10 4 12 24 0 34" fill="none" stroke={s} strokeWidth="3" /><rect x="24" y="10" width="10" height="22" rx="2" fill={c('#0284c7')} stroke={s} strokeWidth="2.2" transform="rotate(-15 29 21)" /><line x1="20" y1="42" x2="36" y2="42" stroke={s} strokeWidth="2.6" /></>)
    case 'g4s_cpu':
      return (<><rect x="16" y="16" width="32" height="32" rx="4" fill={c('#0f766e')} stroke={s} strokeWidth="2.4" /><rect x="24" y="24" width="16" height="16" rx="2" fill={c('#99f6e4')} stroke={s} strokeWidth="1.6" />{[22,32,42].map((v)=><g key={v} stroke={s} strokeWidth="2"><line x1={v} y1="8" x2={v} y2="16"/><line x1={v} y1="48" x2={v} y2="56"/><line x1="8" y1={v} x2="16" y2={v}/><line x1="48" y1={v} x2="56" y2={v}/></g>)}</>)
    case 'g4s_magnet':
      return (<><path d="M16 14v22a16 16 0 0 0 32 0V14h-10v22a6 6 0 0 1-12 0V14z" fill={c('#ef4444')} stroke={s} strokeWidth="2.4" /><rect x="16" y="14" width="10" height="8" fill={c('#cbd5e1')} stroke={s} strokeWidth="2" /><rect x="38" y="14" width="10" height="8" fill={c('#cbd5e1')} stroke={s} strokeWidth="2" /></>)
    case 'g4s_bulb':
      return (<><path d="M22 40c-5-4-8-10-8-16a18 18 0 1 1 36 0c0 6-3 12-8 16v6H22z" fill={c('#fef08a')} stroke={s} strokeWidth="2.4" /><rect x="24" y="46" width="16" height="8" rx="2" fill={c('#94a3b8')} stroke={s} strokeWidth="2" /><path d="M28 34l4-8 4 8" fill="none" stroke={f('#ea580c')} strokeWidth="2" /></>)
    case 'g4s_gears':
      return (<><circle cx="24" cy="26" r="12" fill={c('#38bdf8')} stroke={s} strokeWidth="2.4" strokeDasharray="5 3" /><circle cx="24" cy="26" r="5" fill="#fff" stroke={s} strokeWidth="2" /><circle cx="44" cy="42" r="10" fill={c('#f59e0b')} stroke={s} strokeWidth="2.4" strokeDasharray="4 3" /><circle cx="44" cy="42" r="4" fill="#fff" stroke={s} strokeWidth="2" /></>)
    case 'g4s_calculator':
      return (<><rect x="14" y="8" width="36" height="48" rx="5" fill={c('#e2e8f0')} stroke={s} strokeWidth="2.4" /><rect x="20" y="14" width="24" height="10" rx="2" fill={c('#ccfbf1')} stroke={s} strokeWidth="1.8" />{[30,38,46].map((y)=> [22,32,42].map((x)=><circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill={s} />))}</>)
    case 'g4s_windmill':
      return (<><line x1="32" y1="26" x2="32" y2="58" stroke={s} strokeWidth="3.2" strokeLinecap="round" /><path d="M32 26L14 14l4-4 14 16zM32 26l18-12 4 4-22 8zM32 26l4 22-6 2-2-24z" fill={c('#bae6fd')} stroke={s} strokeWidth="2" strokeLinejoin="round" /><circle cx="32" cy="26" r="4" fill={c('#0d9488')} stroke={s} strokeWidth="2" /></>)
    case 'g4s_filter':
      return (<><path d="M18 10h28v16l-10 14v14h-8V40L18 26z" fill={c('#e0f2fe')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /><rect x="20" y="16" width="24" height="5" fill={c('#d97706')} /><rect x="20" y="21" width="24" height="5" fill={c('#64748b')} /></>)

    // 4. Lịch sử, Địa lí & Thế giới
    case 'g4s_globe':
      return (<><circle cx="32" cy="28" r="18" fill={c('#7dd3fc')} stroke={s} strokeWidth="2.4" /><ellipse cx="32" cy="28" rx="8" ry="18" fill="none" stroke={s} strokeWidth="1.4" /><line x1="14" y1="28" x2="50" y2="28" stroke={s} strokeWidth="1.4" /><path d="M22 49h20M32 46v8M20 54h24" stroke={s} strokeWidth="2.4" strokeLinecap="round" /></>)
    case 'g4s_compass_old':
      return (<><circle cx="32" cy="32" r="23" fill={c('#fef3c7')} stroke={s} strokeWidth="2.4" /><polygon points="32,14 37,32 32,50 27,32" fill={c('#ef4444')} stroke={s} strokeWidth="1.6" /><polygon points="32,32 37,32 32,50 27,32" fill={c('#0284c7')} stroke={s} strokeWidth="1.6" /><circle cx="32" cy="32" r="3" fill="#fff" stroke={s} strokeWidth="1.5" /></>)
    case 'g4s_lighthouse':
      return (<><polygon points="24,54 28,18 36,18 40,54" fill={c('#ffffff')} stroke={s} strokeWidth="2.2" /><rect x="26" y="28" width="12" height="7" fill={c('#ef4444')} /><rect x="25" y="42" width="14" height="7" fill={c('#ef4444')} /><polygon points="24,18 32,8 40,18" fill={c('#0284c7')} stroke={s} strokeWidth="2" /><path d="M10 14l12 4M54 14l-12 4" stroke={f('#f59e0b')} strokeWidth="2.4" strokeLinecap="round" /></>)
    case 'g4s_lungcu':
      return (<><rect x="24" y="28" width="16" height="28" fill={c('#cbd5e1')} stroke={s} strokeWidth="2.2" /><line x1="32" y1="8" x2="32" y2="28" stroke={s} strokeWidth="2.6" /><rect x="32" y="10" width="20" height="13" fill={c('#dc2626')} stroke={s} strokeWidth="1.8" /><circle cx="42" cy="16.5" r="2.8" fill={c('#facc15')} /></>)
    case 'g4s_bridge':
      return (<><line x1="6" y1="44" x2="58" y2="44" stroke={s} strokeWidth="3" /><line x1="20" y1="14" x2="20" y2="54" stroke={s} strokeWidth="2.6" /><line x1="44" y1="14" x2="44" y2="54" stroke={s} strokeWidth="2.6" /><path d="M20 16L8 44M20 16l12 28M44 16L32 44M44 16l12 28" stroke={f('#0284c7')} strokeWidth="1.6" /></>)
    case 'g4s_scroll':
      return (<><rect x="14" y="10" width="36" height="44" rx="4" fill={c('#fef3c7')} stroke={s} strokeWidth="2.4" /><rect x="10" y="8" width="44" height="7" rx="3.5" fill={c('#d97706')} stroke={s} strokeWidth="2" /><rect x="10" y="49" width="44" height="7" rx="3.5" fill={c('#d97706')} stroke={s} strokeWidth="2" /><path d="M22 24h20M22 32h20M22 40h14" stroke={s} strokeWidth="2" strokeLinecap="round" /></>)
    case 'g4s_tower':
      return (<><polygon points="20,56 26,12 38,12 44,56" fill={c('#fde68a')} stroke={s} strokeWidth="2.2" /><path d="M18 26h28M16 40h32" stroke={s} strokeWidth="2.4" /><polygon points="22,12 32,4 42,12" fill={c('#b45309')} stroke={s} strokeWidth="2" /></>)
    case 'g4s_ship':
      return (<><path d="M8 38h48l-6 14H14z" fill={c('#0284c7')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /><polygon points="32,10 32,36 16,36" fill={c('#ffffff')} stroke={s} strokeWidth="2" /><polygon points="34,14 34,36 48,36" fill={c('#ccfbf1')} stroke={s} strokeWidth="2" /></>)
    case 'g4s_plane':
      return (<><path d="M8 34l48-16-14 26-10-6-8 10v-12z" fill={c('#e0f2fe')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /></>)
    case 'g4s_vnmap':
      return (<><path d="M28 8c6 2 10 6 8 12-4 6-2 10 4 16 4 6 2 14-6 20-4-2-4-8-2-12 2-6-6-10-6-18 0-6-4-12 2-18z" fill={c('#22c55e')} stroke={s} strokeWidth="2.2" strokeLinejoin="round" /><circle cx="32" cy="16" r="2.2" fill={f('#dc2626')} /></>)

    // 5. Phân số & Đời sống thực tiễn
    case 'g4s_pizza':
      return (<><circle cx="32" cy="32" r="22" fill={c('#fde047')} stroke={s} strokeWidth="2.4" /><path d="M32 32V10A22 22 0 0 1 54 32Z" fill={c('#f97316')} stroke={s} strokeWidth="2" /><line x1="10" y1="32" x2="54" y2="32" stroke={s} strokeWidth="1.6" /><line x1="32" y1="10" x2="32" y2="54" stroke={s} strokeWidth="1.6" /></>)
    case 'g4s_choco':
      return (<><rect x="10" y="14" width="44" height="36" rx="4" fill={c('#92400e')} stroke={s} strokeWidth="2.4" /><path d="M21 14v36M32 14v36M43 14v36M10 26h44M10 38h44" stroke={lineArt ? '#000' : '#fef3c7'} strokeWidth="1.6" /></>)
    case 'g4s_fracstrip':
      return (<><rect x="6" y="22" width="52" height="20" fill="#fff" stroke={s} strokeWidth="2.2" /><rect x="6" y="22" width="31.2" height="20" fill={c('#14b8a6')} stroke={s} strokeWidth="1.8" /><path d="M16.4 22v20M26.8 22v20M37.2 22v20M47.6 22v20" stroke={s} strokeWidth="1.6" /></>)
    case 'g4s_jug':
      return (<><path d="M16 14h28v38a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z" fill={c('#e0f2fe')} stroke={s} strokeWidth="2.4" /><path d="M44 20h8a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-8" fill="none" stroke={s} strokeWidth="2.4" /><path d="M22 26h8M22 34h12M22 42h8" stroke={s} strokeWidth="1.8" /></>)
    case 'g4s_chess':
      return (<><rect x="10" y="10" width="44" height="44" fill="#fff" stroke={s} strokeWidth="2.4" />{[0,1,2,3].map((r)=>[0,1,2,3].map((col)=>(r+col)%2===0 ? <rect key={`${r}${col}`} x={10+col*11} y={10+r*11} width="11" height="11" fill={c('#0f766e')} /> : null))}</>)
    case 'g4s_dice':
      return (<><rect x="12" y="12" width="40" height="40" rx="8" fill="#fff" stroke={s} strokeWidth="2.5" />{[[22,22],[42,22],[32,32],[22,42],[42,42]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3.4" fill={f('#dc2626')} />)}</>)
    case 'g4s_spinner':
      return (<><circle cx="32" cy="34" r="21" fill="#fff" stroke={s} strokeWidth="2.4" /><path d="M32 34V13A21 21 0 0 1 53 34Z" fill={c('#fca5a5')} stroke={s} strokeWidth="1.5" /><path d="M32 34H53A21 21 0 0 1 32 55Z" fill={c('#7dd3fc')} stroke={s} strokeWidth="1.5" /><path d="M32 34V55A21 21 0 0 1 11 34Z" fill={c('#fde047')} stroke={s} strokeWidth="1.5" /><polygon points="32,6 28,15 36,15" fill={f('#dc2626')} /></>)
    case 'g4s_basket':
      return (<><path d="M12 30h40l-5 22H17z" fill={c('#f59e0b')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /><path d="M20 30c0-14 24-14 24 0" fill="none" stroke={s} strokeWidth="2.6" /><circle cx="24" cy="27" r="5" fill={c('#ef4444')} stroke={s} strokeWidth="1.6" /><circle cx="36" cy="26" r="5.5" fill={c('#22c55e')} stroke={s} strokeWidth="1.6" /></>)
    case 'g4s_mathbook':
      return (<><path d="M8 16c8-4 18-4 24 2 6-6 16-6 24-2v34c-8-4-18-4-24 2-6-6-16-6-24-2z" fill={c('#ffffff')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /><line x1="32" y1="18" x2="32" y2="52" stroke={s} strokeWidth="2" /><text x="20" y="38" textAnchor="middle" fontSize="11" fontWeight="900" fill={f('#0d9488')}>+</text><text x="44" y="38" textAnchor="middle" fontSize="11" fontWeight="900" fill={f('#0284c7')}>×</text></>)
    case 'g4s_flipcards':
      return (<><rect x="8" y="14" width="22" height="36" rx="4" fill={c('#ccfbf1')} stroke={s} strokeWidth="2" /><text x="19" y="28" textAnchor="middle" fontSize="10" fontWeight="900" fill={s}>3</text><line x1="13" y1="32" x2="25" y2="32" stroke={s} strokeWidth="1.8" /><text x="19" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill={s}>4</text><rect x="34" y="14" width="22" height="36" rx="4" fill={c('#e0f2fe')} stroke={s} strokeWidth="2" /><text x="45" y="28" textAnchor="middle" fontSize="10" fontWeight="900" fill={s}>4</text><line x1="39" y1="32" x2="51" y2="32" stroke={s} strokeWidth="1.8" /><text x="45" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill={s}>3</text></>)

    // 6. Huy hiệu & Studygram Lớp 4
    case 'g4s_badge_frac':
      return (<><circle cx="32" cy="30" r="22" fill={c('#ccfbf1')} stroke={s} strokeWidth="2.5" /><text x="32" y="27" textAnchor="middle" fontSize="11" fontWeight="900" fill={s}>a</text><line x1="23" y1="30" x2="41" y2="30" stroke={s} strokeWidth="2" /><text x="32" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill={s}>b</text></>)
    case 'g4s_badge_geo':
      return (<><polygon points="32,6 54,18 54,46 32,58 10,46 10,18" fill={c('#e0f2fe')} stroke={s} strokeWidth="2.4" /><polygon points="22,42 32,20 42,42" fill={c('#0284c7')} stroke={s} strokeWidth="1.8" /></>)
    case 'g4s_badge_mental':
      return (<><polygon points="32,6 39,22 56,24 43,36 46,54 32,45 18,54 21,36 8,24 25,22" fill={c('#fde047')} stroke={s} strokeWidth="2.2" strokeLinejoin="round" /><text x="32" y="36" textAnchor="middle" fontSize="10" fontWeight="900" fill={s}>PRO</text></>)
    case 'g4s_stamp_10':
      return (<><rect x="6" y="14" width="52" height="36" rx="8" fill={c('#fee2e2')} stroke={f('#dc2626')} strokeWidth="2.6" strokeDasharray="4 2" /><text x="32" y="37" textAnchor="middle" fontSize="14" fontWeight="900" fill={f('#dc2626')}>10/10</text></>)
    case 'g4s_stamp_sharp':
      return (<><rect x="6" y="16" width="52" height="32" rx="16" fill={c('#f0fdfa')} stroke={f('#0d9488')} strokeWidth="2.5" /><text x="32" y="36" textAnchor="middle" fontSize="10" fontWeight="900" fill={f('#0f766e')}>SẮC BÉN!</text></>)
    case 'g4s_stamp_check':
      return (<><circle cx="32" cy="32" r="22" fill={c('#dcfce7')} stroke={f('#15803d')} strokeWidth="2.6" /><path d="M21 32l8 8 15-16" fill="none" stroke={f('#15803d')} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></>)
    case 'g4s_trophy':
      return (<><path d="M18 12h28v14a14 14 0 0 1-28 0z" fill={c('#facc15')} stroke={s} strokeWidth="2.4" /><path d="M18 16h-6a6 6 0 0 0 6 10M46 16h6a6 6 0 0 1-6 10" fill="none" stroke={s} strokeWidth="2.2" /><line x1="32" y1="40" x2="32" y2="50" stroke={s} strokeWidth="3" /><rect x="20" y="50" width="24" height="6" rx="2" fill={c('#b45309')} stroke={s} strokeWidth="2" /></>)
    case 'g4s_paperclip':
      return (<><path d="M22 48V18a10 10 0 0 1 20 0v28a6 6 0 0 1-12 0V22a2 2 0 0 1 4 0v22" fill="none" stroke={f('#0284c7')} strokeWidth="3.2" strokeLinecap="round" /></>)
    case 'g4s_washi':
      return (<><rect x="6" y="20" width="52" height="24" fill={c('#ccfbf1')} stroke={s} strokeWidth="2" transform="rotate(-8 32 32)" /><path d="M16 18l-2 26M28 17l-2 26M40 16l-2 26M52 15l-2 26" stroke={f('#0d9488')} strokeWidth="1.5" /></>)
    case 'g4s_arrow_hi':
    default:
      return (<><path d="M8 32h34V20l16 12-16 12V32z" fill={c('#facc15')} stroke={s} strokeWidth="2.4" strokeLinejoin="round" /></>)
  }
}

export function G4StickerSvg({ id, size = '100%', lineArt = false }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      style={{ width: size, height: size, display: 'block', background: 'transparent' }}
      className={lineArt ? 'svg-lineart' : ''}
      aria-hidden="true"
    >
      {renderShape(id, lineArt)}
    </svg>
  )
}
