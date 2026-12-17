// Kho 148 Phong cách phiếu Toán 4 – KNTT (24 mẫu chuyên biệt Lớp 4 + 124 mẫu mở rộng).
// Giữ nguyên 7 ID cốt lõi (space, school, forest, ocean, farm, festival, bw) để tương thích 100% tính năng & mẫu đã lưu.

export function normalizeVi(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim()
}

export const THEME_CATEGORIES = [
  { id: 'all', label: 'Tất cả (148)' },
  { id: 'g4_blueprint', label: 'Kiến trúc & Blueprint (6)' },
  { id: 'g4_astro', label: 'Thiên văn & Hệ Mặt Trời (6)' },
  { id: 'g4_chronicle', label: 'Biên niên sử & Bản đồ (6)' },
  { id: 'g4_studygram', label: 'Studygram & STEM (6)' },
  { id: 'comic', label: 'Truyện tranh & Siêu anh hùng' },
  { id: 'pixel', label: 'Game Pixel & Lập trình' },
  { id: 'dino', label: 'Khủng long & Thám hiểm' },
  { id: 'washi', label: 'Sổ tay Washi Tape' },
  { id: 'vietnam', label: 'Khám phá Việt Nam' },
  { id: 'stem', label: 'STEM & Rô-bốt' },
  { id: 'detective', label: 'Thám tử & Giải mã' },
  { id: 'academic', label: 'Sổ tay Học thuật' },
  { id: 'nature', label: 'Thiên nhiên kì thú' },
  { id: 'sport', label: 'Thể thao & Trại hè' },
  { id: 'life', label: 'Nông trại & Đời sống' },
  { id: 'history', label: 'Lịch sử & Lễ hội Việt' },
  { id: 'animals', label: 'Động vật thông minh' },
  { id: 'minimal', label: 'Tối giản & Đề kiểm tra' },
]

// [id, cat, name, desc, accent, secondary, soft, band, paper, deco4, border, frame, lineArt]
const RAW_THEMES = [
  // === 1. HỌC VIỆN KIẾN TRÚC & HÌNH HỌC BLUEPRINT (6 mẫu Lớp 4) ===
  ['g4_bp_classic', 'g4_blueprint', 'Blueprint Kiến trúc Xanh lam', 'Bản vẽ kĩ thuật xanh lam – trắng sắc nét, khung tiêu đề chuẩn CAD', '#0369a1', '#0d9488', '#f0f9ff', '#e0f2fe', '#ffffff', ['cube', 'star', 'pencil', 'book'], 'double_offset', 'solid', false],
  ['g4_bp_teal', 'g4_blueprint', 'Kĩ sư Hình học Cổ vịt', 'Xanh cổ vịt hiện đại – xám thép mảnh, cực sạch khi in', '#0f766e', '#0284c7', '#f0fdfa', '#ccfbf1', '#ffffff', ['cube', 'robot', 'pencil', 'star'], 'chamfer', 'solid', false],
  ['g4_bp_navy', 'g4_blueprint', 'Bản vẽ Navy – Vàng đồng', 'Xanh navy đậm chuyên nghiệp – điểm nhấn vàng đồng kĩ thuật', '#1e3a8a', '#b45309', '#eff6ff', '#fef3c7', '#ffffff', ['cube', 'book', 'pencil', 'star'], 'double', 'double', false],
  ['g4_bp_slate', 'g4_blueprint', 'Xưởng Thiết kế Graphite', 'Xám chì kiến trúc – xanh cyan điểm nhấn góc vuông tinh gọn', '#334155', '#0891b2', '#f8fafc', '#cffafe', '#ffffff', ['cube', 'pencil', 'robot', 'book'], 'solid_bold', 'solid', false],
  ['g4_bp_rhomb', 'g4_blueprint', 'Hình bình hành & Thoi Studio', 'Xanh lam cobalt – tím chàm hình học sắc sảo, tương phản cao', '#1d4ed8', '#6d28d9', '#eff6ff', '#ede9fe', '#ffffff', ['cube', 'star', 'book', 'pencil'], 'chamfer', 'solid', false],
  ['g4_bp_metric', 'g4_blueprint', 'Thước đo góc 180° Pro', 'Xanh ngọc bích – cam thước đo kĩ thuật nổi bật, nền trắng tinh', '#0d9488', '#ea580c', '#f0fdfa', '#ffedd5', '#ffffff', ['star', 'cube', 'pencil', 'sun'], 'dash_dot', 'solid', false],

  // === 2. THIÊN VĂN & KHÁM PHÁ HỆ MẶT TRỜI (6 mẫu Lớp 4) ===
  ['g4_astro_solar', 'g4_astro', 'Hệ Mặt Trời – Lớp Triệu', 'Xanh đêm thiên văn – vàng sao tinh tế, gợi cảm hứng số triệu', '#1e40af', '#ca8a04', '#eff6ff', '#fef9c3', '#ffffff', ['planet', 'rocket', 'star', 'astronaut'], 'stars', 'solid', false],
  ['g4_astro_nebula', 'g4_astro', 'Tinh vân Tím – Bạc hà', 'Tím tinh vân sâu lắng – xanh bạc hà dịu mắt, vùng đề trắng sáng', '#6d28d9', '#0d9488', '#f5f3ff', '#ccfbf1', '#ffffff', ['planet', 'star', 'rocket', 'robot'], 'double_offset', 'solid', false],
  ['g4_astro_saturn', 'g4_astro', 'Vành đai Sao Thổ', 'Xanh chàm vũ trụ – cam đất Sao Thổ thanh lịch, rõ nét', '#3730a3', '#c2410c', '#eef2ff', '#ffedd5', '#ffffff', ['planet', 'astronaut', 'star', 'rocket'], 'orbit', 'solid', false],
  ['g4_astro_mars', 'g4_astro', 'Trạm Nghiên cứu Sao Hỏa', 'Đỏ cam Sao Hỏa – xanh thép tàu vũ trụ hiện đại', '#b91c1c', '#0369a1', '#fef2f2', '#e0f2fe', '#ffffff', ['rocket', 'planet', 'robot', 'star'], 'chamfer', 'solid', false],
  ['g4_astro_dipper', 'g4_astro', 'Chòm sao Bắc Đẩu', 'Xanh lam đêm – xanh băng tọa độ sao tinh gọn', '#0f172a', '#0284c7', '#f1f5f9', '#bae6fd', '#ffffff', ['star', 'planet', 'astronaut', 'rocket'], 'stars', 'solid', false],
  ['g4_astro_obs', 'g4_astro', 'Đài Thiên văn Học viện', 'Xanh cổ vịt đậm – vàng ánh trăng sang trọng, dễ đọc', '#115e59', '#d97706', '#f0fdfa', '#fef3c7', '#ffffff', ['planet', 'star', 'book', 'rocket'], 'double', 'double', false],

  // === 3. BIÊN NIÊN SỬ THẾ KỈ & BẢN ĐỒ KHÁM PHÁ (6 mẫu Lớp 4) ===
  ['g4_chr_century', 'g4_chronicle', 'Biên niên sử Thế kỉ XXI', 'Nâu đồng bảo tàng – xanh cổ vịt bản đồ, cảm hứng số La Mã', '#92400e', '#0f766e', '#fffbeb', '#ccfbf1', '#fffef9', ['book', 'star', 'sun', 'leaf'], 'double', 'double', false],
  ['g4_chr_atlas', 'g4_chronicle', 'Bản đồ Địa lí & Dân số', 'Xanh đại dương cổ điển – vàng cát la bàn, sắc nét', '#0369a1', '#a16207', '#f0f9ff', '#fef3c7', '#ffffff', ['boat', 'sun', 'star', 'book'], 'dash_dot', 'solid', false],
  ['g4_chr_museum', 'g4_chronicle', 'Thẻ Bảo tàng Lịch sử', 'Đỏ gạch di sản – nâu gỗ trầm thanh lịch, chuẩn bài Thế kỉ', '#991b1b', '#78350f', '#fef2f2', '#fef3c7', '#fffefb', ['lantern', 'book', 'star', 'drum'], 'double_offset', 'solid', false],
  ['g4_chr_compass', 'g4_chronicle', 'La bàn Hàng hải Cổ', 'Xanh thông hải đồ – vàng đồng la bàn rõ nét khi photo', '#166534', '#b45309', '#f0fdf4', '#fde68a', '#fcfef9', ['boat', 'star', 'sun', 'cloud'], 'sketch_hand', 'dashed', false],
  ['g4_chr_world', 'g4_chronicle', 'Khám phá Năm Châu', 'Xanh lam địa cầu – xanh lục châu lục cân bằng', '#1d4ed8', '#15803d', '#eff6ff', '#dcfce7', '#ffffff', ['planet', 'boat', 'sun', 'tree'], 'chamfer', 'solid', false],
  ['g4_chr_archive', 'g4_chronicle', 'Hồ sơ Thế kỉ La Mã', 'Xám đá cổ – tím rượu vang học thuật, khung tiêu đề sắc nét', '#334155', '#7e22ce', '#f8fafc', '#f3e8ff', '#ffffff', ['book', 'star', 'pencil', 'cube'], 'classic_notebook', 'solid', false],

  // === 4. SỔ TAY STUDYGRAM & PHÒNG THÍ NGHIỆM STEM (6 mẫu Lớp 4) ===
  ['g4_sg_highlight', 'g4_studygram', 'Studygram Dạ quang Bạc hà', 'Sổ tay học giỏi đánh dấu highlight xanh bạc hà – đen sắc nét', '#0d9488', '#eab308', '#f0fdfa', '#fef08a', '#ffffff', ['pencil', 'book', 'star', 'cube'], 'soft_round', 'solid', false],
  ['g4_sg_cornell', 'g4_studygram', 'Sổ tay Cornell Notes', 'Xanh dương học thuật – cam ghi chú, bố cục siêu gọn gàng', '#2563eb', '#f97316', '#eff6ff', '#ffedd5', '#ffffff', ['book', 'pencil', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['g4_sg_stemlab', 'g4_studygram', 'Phòng Thí nghiệm STEM 4.0', 'Xanh ngọc công nghệ – tím khoa học dữ liệu hiện đại', '#0891b2', '#7c3aed', '#ecfeff', '#ede9fe', '#ffffff', ['robot', 'cube', 'star', 'rocket'], 'chamfer', 'solid', false],
  ['g4_sg_pastel', 'g4_studygram', 'Ghi chú Phân số Pastel', 'Tím oải hương dịu – hồng đào highlight, thẩm mỹ Studygram', '#7c3aed', '#db2777', '#f5f3ff', '#fce7f3', '#ffffff', ['pencil', 'book', 'flower', 'star'], 'stitch', 'dashed', false],
  ['g4_sg_olympiad', 'g4_studygram', 'CLB Toán học & HSG 4', 'Đen than – xanh cổ vịt tối giản đẳng cấp đề thi chọn lọc', '#0f172a', '#0d9488', '#f8fafc', '#ccfbf1', '#ffffff', ['star', 'book', 'cube', 'pencil'], 'double', 'double', false],
  ['g4_sg_matcha', 'g4_studygram', 'Sổ tay Matcha – Kem sữa', 'Xanh rêu matcha thanh nhã – nâu mocha nhẹ nhàng, không chói mắt', '#3f6212', '#92400e', '#f7fee7', '#fef3c7', '#fffffe', ['leaf', 'book', 'pencil', 'star'], 'soft_shadow', 'solid', false],

  // A. Truyện tranh & Siêu anh hùng Toán học (6)
  ['comic_hero_blue', 'comic', 'Siêu anh hùng Xanh – Vàng', 'Khung truyện tranh Comic năng động, chấm halftone góc', '#1d4ed8', '#eab308', '#eff6ff', '#fef08a', '#ffffff', ['star', 'rocket', 'robot', 'sun'], 'solid_bold', 'solid', false],
  ['comic_orange_navy', 'comic', 'Biệt đội Cam – Navy', 'Bảng hiệu Comic cam rực – xanh navy cá tính lớp 3', '#ea580c', '#1e3a8a', '#fff7ed', '#dbeafe', '#fffdf9', ['rocket', 'star', 'cube', 'sun'], 'zigzag', 'solid', false],
  ['comic_purple_mint', 'comic', 'Biệt đội Tím – Bạc hà', 'Tím siêu năng lực – xanh bạc hà tươi sáng hiện đại', '#7c3aed', '#10b981', '#f5f3ff', '#d1fae5', '#fcfbff', ['star', 'planet', 'robot', 'balloon'], 'double_offset', 'solid', false],
  ['comic_lightning', 'comic', 'Tia chớp Siêu tính nhẩm', 'Vàng tia chớp – đỏ nổi bật tinh thần chinh phục', '#b45309', '#dc2626', '#fefce8', '#fee2e2', '#fffef8', ['sun', 'star', 'rocket', 'drum'], 'solid_bold', 'solid', false],
  ['comic_starburst', 'comic', 'Bùng nổ Ngôi sao Comic', 'Xanh lam điện – hồng cam rực rỡ kiểu truyện tranh', '#0284c7', '#f97316', '#f0f9ff', '#ffedd5', '#ffffff', ['star', 'balloon', 'sun', 'robot'], 'stars', 'solid', false],
  ['comic_detective', 'comic', 'Thám tử Truyện tranh', 'Xanh ngọc đậm – vàng bảng hiệu phá án sắc nét', '#0f766e', '#ca8a04', '#f0fdfa', '#fef08a', '#fafefe', ['book', 'star', 'pencil', 'robot'], 'chamfer', 'solid', false],

  // B. Đấu trường Game Pixel & Lập trình nhí (6)
  ['pixel_arena', 'pixel', 'Đấu trường Pixel Level 3', 'Khối vuông bo nhẹ phong cách game học tập XP xanh lục', '#15803d', '#0284c7', '#f0fdf4', '#dcfce7', '#fafefb', ['cube', 'star', 'robot', 'box'], 'chamfer', 'solid', false],
  ['pixel_craft', 'pixel', 'Thế giới Khối vuông Craft', 'Xanh cỏ Pixel – nâu đất gỗ quen thuộc, dịu mắt', '#166534', '#92400e', '#ecfdf5', '#fef3c7', '#fafef9', ['cube', 'tree', 'box', 'star'], 'chain_link', 'solid', false],
  ['pixel_xp3', 'pixel', 'Thanh điểm XP Chinh phục', 'Chàm công nghệ – xanh ngọc năng lượng lên cấp', '#4338ca', '#0d9488', '#eef2ff', '#ccfbf1', '#fafaff', ['robot', 'star', 'cube', 'rocket'], 'double_offset', 'solid', false],
  ['pixel_coder', 'pixel', 'Lập trình nhí 8-bit', 'Xanh cyan màn hình code – tím neon dịu tinh tế', '#0891b2', '#7c3aed', '#ecfeff', '#ede9fe', '#f8feff', ['robot', 'cube', 'star', 'pencil'], 'chamfer', 'solid', false],
  ['pixel_quest', 'pixel', 'Nhiệm vụ Kho báu 8-bit', 'Vàng xu game – xanh navy sâu sắc nét rõ chữ', '#ca8a04', '#1e3a8a', '#fefce8', '#dbeafe', '#fffef9', ['star', 'cube', 'box', 'planet'], 'solid_bold', 'solid', false],
  ['pixel_cyber', 'pixel', 'Học viện Rô-bốt Pixel', 'Tím indigo hiện đại – cam điểm thưởng nổi bật', '#6d28d9', '#ea580c', '#f5f3ff', '#ffedd5', '#ffffff', ['robot', 'rocket', 'cube', 'star'], 'corner_robot', 'solid', false],

  // C. Thế giới Khủng long & Nhà thám hiểm (6)
  ['dino_trex', 'dino', 'Công viên Khủng long T-Rex', 'Xanh rêu rừng cổ đại – cam đất thám hiểm khỏe khoắn', '#166534', '#c2410c', '#f0fdf4', '#ffedd5', '#fafdf8', ['tree', 'leaf', 'sun', 'star'], 'vines', 'solid', false],
  ['dino_fern', 'dino', 'Rừng dương xỉ tiền sử', 'Xanh lá rêu trầm – vàng cát ấm áp dễ đọc', '#15803d', '#a16207', '#ecfccb', '#fef08a', '#fcfdf8', ['leaf', 'tree', 'mushroom', 'sun'], 'corner_leaf', 'solid', false],
  ['dino_fossil', 'dino', 'Bản đồ Hóa thạch cổ', 'Nâu gỗ cổ điển – vàng cát khảo cổ tinh tế', '#78350f', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf6', ['star', 'leaf', 'book', 'sun'], 'sketch_hand', 'dashed', false],
  ['dino_volcano', 'dino', 'Thung lũng Núi lửa nhỏ', 'Đỏ đất nham thạch – xanh rêu thiên nhiên cân bằng', '#b91c1c', '#15803d', '#fef2f2', '#dcfce7', '#fffdfb', ['sun', 'tree', 'star', 'leaf'], 'zigzag', 'solid', false],
  ['dino_safari', 'dino', 'Chuyến đi Safari Lớp 3', 'Vàng ô-liu dã ngoại – nâu gỗ bản đồ khám phá', '#4d7c0f', '#92400e', '#f7fee7', '#fef3c7', '#fcfef8', ['tree', 'squirrel', 'leaf', 'sun'], 'dash_dot', 'dashed', false],
  ['dino_camp', 'dino', 'Trại Khảo cổ nhí', 'Xanh thông rừng – cam lửa trại ấm áp sinh động', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#fafefe', ['tree', 'star', 'cloud', 'leaf'], 'bunting_flags', 'solid', false],

  // D. Sổ tay Washi Tape & Học viện Sáng tạo (6)
  ['washi_check', 'washi', 'Washi Tape Caro Học trò', 'Phong cách Bullet Journal dán băng dính caro xanh dương', '#2563eb', '#f59e0b', '#eff6ff', '#fef3c7', '#ffffff', ['pencil', 'book', 'star', 'flower'], 'stitch', 'dashed', false],
  ['washi_stars', 'washi', 'Washi Tape Ngôi sao vàng', 'Sổ tay sáng tạo dán băng dính sao tím – vàng tinh tế', '#6d28d9', '#eab308', '#f5f3ff', '#fef9c3', '#ffffff', ['star', 'pencil', 'book', 'cloud'], 'soft_shadow', 'solid', false],
  ['washi_polka', 'washi', 'Washi Tape Chấm bi Mint', 'Xanh bạc hà chấm bi sạch sẽ, gọn gàng hiện đại', '#0d9488', '#ec4899', '#f0fdfa', '#fce7f3', '#ffffff', ['flower', 'pencil', 'star', 'leaf'], 'dotted', 'dotted', false],
  ['washi_spiral', 'washi', 'Sổ tay Lò xo Kẹp giấy', 'Xanh navy cổ điển – viền sổ tay học thuật tinh gọn', '#1e40af', '#0284c7', '#eff6ff', '#e0f2fe', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'classic_notebook', 'solid', false],
  ['washi_pastel', 'washi', 'Góc Ghi chú Pastel Lớp 3', 'Cam đào dịu nhẹ – xanh trời sáng tạo không rối mắt', '#ea580c', '#0284c7', '#fff7ed', '#e0f2fe', '#fffefb', ['pencil', 'star', 'apple', 'book'], 'soft_round', 'solid', false],
  ['washi_academy', 'washi', 'Học viện Sáng tạo nhí', 'Indigo học thuật – xanh ngọc tươi mới chuẩn studio', '#4f46e5', '#0d9488', '#eef2ff', '#ccfbf1', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'double', 'double', false],

  // 1. Khám phá Việt Nam (10)
  ['vn_fansipan', 'vietnam', 'Đỉnh Phan-xi-păng', 'Xanh núi Tây Bắc – cam bình minh chinh phục', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#fafefe', ['tree', 'cloud', 'sun', 'star'], 'zigzag', 'solid', false],
  ['vn_cantho', 'vietnam', 'Cầu Cần Thơ', 'Xanh sông Hậu – vàng nắng phương Nam rực rỡ', '#0369a1', '#ca8a04', '#e0f2fe', '#fef08a', '#f8fdff', ['boat', 'sun', 'cloud', 'leaf'], 'wave', 'solid', false],
  ['vn_halong', 'vietnam', 'Vịnh Hạ Long', 'Xanh ngọc bích kỳ quan – xanh trời thanh bình', '#0d9488', '#0284c7', '#ccfbf1', '#bae6fd', '#f7fefe', ['boat', 'sun', 'fish', 'cloud'], 'sea_wave', 'solid', false],
  ['vn_hoian', 'vietnam', 'Phố cổ Hội An', 'Vàng tường cổ ấm áp – đỏ đèn lồng rực rỡ', '#b45309', '#dc2626', '#fef3c7', '#fde68a', '#fffdf6', ['lantern', 'boat', 'flower', 'star'], 'lanterns', 'solid', false],
  ['vn_mydinh', 'vietnam', 'Sân vận động Mỹ Đình', 'Xanh sân cỏ thể thao – đỏ cờ sao năng động', '#15803d', '#dc2626', '#dcfce7', '#fecaca', '#f9fefb', ['sphere', 'star', 'drum', 'sun'], 'solid_bold', 'solid', false],
  ['vn_dalat', 'vietnam', 'Đồi thông Đà Lạt', 'Xanh thông trầm dịu – kem sương sớm tinh tế', '#166534', '#0f766e', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'flower', 'cloud', 'leaf'], 'corner_leaf', 'solid', false],
  ['vn_phuquoc', 'vietnam', 'Đảo ngọc Phú Quốc', 'Xanh lam biển đảo – cam hoàng hôn rực sáng', '#0891b2', '#ea580c', '#ecfeff', '#fed7aa', '#f8feff', ['sun', 'boat', 'starfish', 'crab'], 'sea_wave', 'solid', false],
  ['vn_hue', 'vietnam', 'Cố đô Huế mộng mơ', 'Tím trầm cố đô – vàng cung đình trang nhã', '#6d28d9', '#ca8a04', '#f5f3ff', '#fef08a', '#fcfbff', ['lantern', 'flower', 'boat', 'cloud'], 'double', 'double', false],
  ['vn_mekong', 'vietnam', 'Chợ nổi miền Tây', 'Xanh sông nước Cửu Long – cam trái cây chín', '#0f766e', '#d97706', '#ecfdf5', '#fed7aa', '#fafefc', ['boat', 'apple', 'sun', 'leaf'], 'wave', 'solid', false],
  ['vn_hagiang', 'vietnam', 'Cao nguyên đá Hà Giang', 'Xám đá hùng vĩ – hồng tam giác mạch dịu nhẹ', '#334155', '#be185d', '#f1f5f9', '#fce7f3', '#ffffff', ['flower', 'tree', 'cloud', 'sun'], 'chamfer', 'solid', false],

  // 2. STEM & Rô-bốt (10)
  ['space', 'stem', 'Vũ trụ & Rô-bốt STEM', 'Tím chàm khám phá – xanh quỹ đạo năng động', '#4f46e5', '#0284c7', '#eef2ff', '#e0e7ff', '#fafbff', ['rocket', 'astronaut', 'robot', 'planet'], 'stars', 'solid', false],
  ['stem_lab', 'stem', 'Phòng thí nghiệm xanh', 'Xanh ngọc khoa học – lam sáng hiện đại', '#0f766e', '#2563eb', '#f0fdfa', '#ccfbf1', '#f9fefe', ['robot', 'cube', 'sphere', 'cylinder'], 'double', 'double', false],
  ['stem_circuit', 'stem', 'Mạch điện pastel', 'Xanh cyan công nghệ – vàng đồng mạch điện', '#0891b2', '#ca8a04', '#ecfeff', '#fef08a', '#f8feff', ['robot', 'cube', 'star', 'box'], 'chamfer', 'solid', false],
  ['stem_satellite', 'stem', 'Vệ tinh quỹ đạo', 'Xanh navy không gian – tím ánh sao sắc nét', '#1e3a8a', '#7c3aed', '#eff6ff', '#e0e7ff', '#f8faff', ['planet', 'rocket', 'astronaut', 'star'], 'galaxy_band', 'solid', false],
  ['stem_coding', 'stem', 'Lập trình nhí', 'Tím indigo logic – xanh ngọc tươi sáng', '#6d28d9', '#0d9488', '#f5f3ff', '#ccfbf1', '#fcfbff', ['robot', 'cube', 'star', 'rocket'], 'corner_robot', 'solid', false],
  ['stem_blueprint', 'stem', 'Bản thiết kế Blueprint', 'Xanh kỹ thuật chuẩn xác – trắng tinh gọn', '#1d4ed8', '#0284c7', '#eff6ff', '#dbeafe', '#f8fbff', ['cube', 'cylinder', 'box', 'pencil'], 'double_offset', 'solid', false],
  ['stem_mars', 'stem', 'Thám hiểm sao Hỏa', 'Đỏ gạch hành tinh đỏ – xanh vũ trụ sâu', '#c2410c', '#1e40af', '#ffedd5', '#fed7aa', '#fffcfa', ['rocket', 'planet', 'astronaut', 'robot'], 'dash_dot', 'dashed', false],
  ['stem_solar', 'stem', 'Năng lượng mặt trời', 'Cam năng lượng – xanh trời quang đãng', '#ea580c', '#0284c7', '#fff7ed', '#fde68a', '#fffdf9', ['sun', 'rocket', 'planet', 'star'], 'solid_bold', 'solid', false],
  ['stem_geo3d', 'stem', 'Hình khối không gian 3D', 'Xanh cổ vịt – vàng hình học trực quan', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chain_link', 'solid', false],
  ['stem_inventor', 'stem', 'Nhà sáng chế nhí', 'Xanh lục bảo – cam sáng tạo nổi bật', '#047857', '#ea580c', '#ecfdf5', '#fed7aa', '#fafefc', ['robot', 'pencil', 'cube', 'star'], 'corner_star', 'solid', false],

  // 3. Thám tử & Giải mã (10)
  ['det_treasure', 'detective', 'Bản đồ kho báu', 'Nâu bản đồ cổ – vàng kho báu khám phá', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf5', ['boat', 'star', 'tree', 'crab'], 'sketch_hand', 'dashed', false],
  ['det_cipher', 'detective', 'Sổ tay mật mã', 'Xanh than bí ẩn – vàng mã hóa sắc nét', '#1e293b', '#d97706', '#f1f5f9', '#fef08a', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'classic_notebook', 'solid', false],
  ['det_maze', 'detective', 'Mê cung cổ đại', 'Xanh rêu đá cổ – cam đuốc thám hiểm', '#166534', '#c2410c', '#ecfdf5', '#fed7aa', '#fafef9', ['cube', 'star', 'leaf', 'sun'], 'chamfer', 'solid', false],
  ['det_roman', 'detective', 'La Mã cổ đại', 'Đỏ rượu vang cổ điển – vàng đồng La Mã', '#991b1b', '#b45309', '#fef2f2', '#fde68a', '#fffdf8', ['book', 'star', 'drum', 'sun'], 'double', 'double', false],
  ['det_magnifier', 'detective', 'Kính lúp thám tử', 'Xanh navy điều tra – xanh ngọc manh mối', '#1e40af', '#0f766e', '#eff6ff', '#ccfbf1', '#f8fbff', ['book', 'pencil', 'star', 'robot'], 'double_offset', 'solid', false],
  ['det_footprint', 'detective', 'Dấu chân bí ẩn', 'Nâu đất rừng – xanh lá dã ngoại', '#78350f', '#15803d', '#fef3c7', '#dcfce7', '#fffdf7', ['squirrel', 'leaf', 'tree', 'star'], 'dash_dot', 'dashed', false],
  ['det_nightcode', 'detective', 'Mật thư đêm sao', 'Tím đêm huyền bí – vàng ánh sao sáng', '#4338ca', '#ca8a04', '#eef2ff', '#fef08a', '#fafaff', ['star', 'planet', 'cloud', 'book'], 'stars', 'solid', false],
  ['det_vault', 'detective', 'Hầm ngầm khoa học', 'Xám thép hiện đại – xanh cyan mật khẩu', '#334155', '#0891b2', '#f1f5f9', '#cffafe', '#ffffff', ['cube', 'box', 'robot', 'star'], 'chain_link', 'solid', false],
  ['det_goldkey', 'detective', 'Chiếc chìa khóa vàng', 'Vàng đồng sang trọng – xanh chàm nổi bật', '#a16207', '#1d4ed8', '#fefce8', '#dbeafe', '#fffef7', ['star', 'book', 'cube', 'pencil'], 'corner_star', 'solid', false],
  ['det_casefile', 'detective', 'Hồ sơ phá án Toán 3', 'Xanh xám hồ sơ – đỏ dấu đóng sắc sảo', '#475569', '#dc2626', '#f8fafc', '#fee2e2', '#ffffff', ['book', 'pencil', 'star', 'box'], 'stitch', 'dashed', false],

  // 4. Sổ tay Học thuật (10)
  ['aca_bullet', 'academic', 'Bullet Journal tối giản', 'Xanh lam trầm – xám ghi chú tinh gọn', '#0f766e', '#475569', '#f0fdfa', '#e2e8f0', '#ffffff', ['pencil', 'book', 'star', 'cube'], 'soft_shadow', 'solid', false],
  ['aca_oly', 'academic', 'Giấy ô ly tiểu học', 'Xanh mực học trò – xanh kẻ ô ly quen thuộc', '#1d4ed8', '#0284c7', '#eff6ff', '#dbeafe', '#ffffff', ['pencil', 'book', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['aca_dotgrid', 'academic', 'Lưới Dot-grid hiện đại', 'Tím than sạch sẽ – cam đánh dấu rõ nét', '#3730a3', '#ea580c', '#eef2ff', '#ffedd5', '#ffffff', ['cube', 'pencil', 'book', 'star'], 'dotted', 'dotted', false],
  ['aca_board', 'academic', 'Bảng xanh hiện đại', 'Xanh bảng lớp chuẩn – vàng phấn ấm áp', '#166534', '#ca8a04', '#ecfdf5', '#dcfce7', '#f9fefb', ['book', 'pencil', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['aca_compass', 'academic', 'Compa – Ê ke hình học', 'Xanh kỹ thuật – vàng thước kẻ chuẩn mực', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chamfer', 'solid', false],
  ['school', 'academic', 'Lớp 3 học thuật', 'Xanh dương năng động – vàng điểm nhấn sáng', '#1e40af', '#d97706', '#eff6ff', '#fde68a', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'double_offset', 'solid', false],
  ['aca_mathnote', 'academic', 'Sổ tay Toán học', 'Xanh mực tím – bố cục gọn gàng khoa học', '#4f46e5', '#0284c7', '#eef2ff', '#dbeafe', '#ffffff', ['pencil', 'cube', 'book', 'star'], 'stitch', 'dashed', false],
  ['aca_library', 'academic', 'Thư viện tri thức', 'Nâu kệ sách cổ điển – xanh ngọc thư thái', '#92400e', '#0f766e', '#fef3c7', '#ccfbf1', '#fffdf8', ['book', 'pencil', 'apple', 'star'], 'double', 'double', false],
  ['aca_desk', 'academic', 'Góc học tập gọn gàng', 'Xanh mint sạch sẽ – xám slate hiện đại', '#0d9488', '#334155', '#f0fdfa', '#ccfbf1', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'soft_round', 'solid', false],
  ['aca_highlight', 'academic', 'Bút màu ghi chú', 'Cam năng lượng – xanh lam phân mục rõ ràng', '#ea580c', '#0284c7', '#fff7ed', '#bae6fd', '#fffdf9', ['pencil', 'star', 'book', 'flower'], 'corner_pencil', 'solid', false],

  // 5. Thiên nhiên kì thú (10)
  ['forest', 'nature', 'Rừng nhiệt đới', 'Xanh rêu tươi – nâu gỗ ấm, viền dây leo lá cây', '#15803d', '#78350f', '#ecfccb', '#d9f99d', '#fcfdf8', ['squirrel', 'tree', 'leaf', 'mushroom'], 'vines', 'solid', false],
  ['ocean', 'nature', 'Đại dương sâu', 'Xanh biển sâu – cam san hô, viền sóng nước', '#0369a1', '#ea580c', '#e0f2fe', '#bae6fd', '#f8fdff', ['submarine', 'seahorse', 'starfish', 'crab'], 'wave', 'solid', false],
  ['nat_solarsys', 'nature', 'Hệ Mặt Trời kì thú', 'Chàm vũ trụ – vàng mặt trời & hành tinh', '#3730a3', '#d97706', '#eef2ff', '#fef08a', '#fafaff', ['sun', 'planet', 'star', 'rocket'], 'galaxy_band', 'solid', false],
  ['nat_pine', 'nature', 'Đồi thông sương sớm', 'Xanh thông trầm – xanh ngọc dịu nhẹ', '#166534', '#0d9488', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'cloud', 'leaf', 'sun'], 'double', 'double', false],
  ['nat_coral', 'nature', 'Rạn san hô nhiệt đới', 'Cam san hô tươi – xanh ngọc biển trong', '#ea580c', '#0d9488', '#ffedd5', '#99f6e4', '#fffcfa', ['starfish', 'crab', 'fish', 'seahorse'], 'sea_wave', 'solid', false],
  ['nat_waterfall', 'nature', 'Thác nước hùng vĩ', 'Xanh lam mát lành – xanh ngọc bọt nước', '#0284c7', '#0f766e', '#e0f2fe', '#ccfbf1', '#f7fdff', ['cloud', 'tree', 'leaf', 'sun'], 'wave', 'solid', false],
  ['nat_sunflower', 'nature', 'Cánh đồng hướng dương', 'Vàng hướng dương – xanh lá khỏe khoắn', '#b45309', '#65a30d', '#fef9c3', '#fde047', '#fffef5', ['flower', 'sun', 'bee', 'leaf'], 'corner_flower', 'solid', false],
  ['nat_rainbow', 'nature', 'Cầu vồng sau mưa', 'Tím sáng hài hòa – xanh trời tươi mát', '#7c3aed', '#0284c7', '#f3e8ff', '#e0f2fe', '#ffffff', ['sun', 'cloud', 'star', 'balloon'], 'cloud_puff', 'solid', false],
  ['nat_spring', 'nature', 'Sắc xuân hoa đào', 'Hồng đào trang nhã – xanh lá non dịu mắt', '#be185d', '#15803d', '#fdf2f8', '#dcfce7', '#fffcfd', ['flower', 'leaf', 'bee', 'sun'], 'spring_wreath', 'solid', false],
  ['nat_autumn', 'nature', 'Thu vàng lá phong', 'Cam đất ấm áp – vàng thu thanh lịch', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['leaf', 'squirrel', 'sun', 'tree'], 'corner_leaf', 'solid', false],

  // 6. Thể thao & Trại hè (10)
  ['spt_camp6', 'sport', 'Trại hè tháng 6', 'Xanh lều trại – cam lửa trại sôi nổi', '#166534', '#ea580c', '#dcfce7', '#fed7aa', '#fafef9', ['tree', 'star', 'sun', 'kite'], 'bunting_flags', 'solid', false],
  ['spt_chess', 'sport', 'Cờ vua trí tuệ', 'Xám than chiến thuật – vàng cúp vô địch', '#1e293b', '#ca8a04', '#f1f5f9', '#fef08a', '#ffffff', ['cube', 'star', 'book', 'sphere'], 'double', 'double', false],
  ['spt_football', 'sport', 'Sân cỏ bóng đá', 'Xanh sân cỏ – xanh navy vạch sân khỏe khoắn', '#15803d', '#0f172a', '#dcfce7', '#bbf7d0', '#f9fefb', ['sphere', 'star', 'sun', 'balloon'], 'solid_bold', 'solid', false],
  ['spt_rowing', 'sport', 'Chèo thuyền vượt sóng', 'Xanh biển thể thao – cam áo phao năng động', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f8fdff', ['boat', 'sun', 'fish', 'cloud'], 'sea_wave', 'solid', false],
  ['spt_race', 'sport', 'Đường đua tốc độ', 'Đỏ thể thao – xám đường đua cá tính', '#dc2626', '#334155', '#fee2e2', '#e2e8f0', '#ffffff', ['train', 'star', 'rocket', 'sun'], 'dash_dot', 'dashed', false],
  ['spt_picnic', 'sport', 'Cắm trại dã ngoại', 'Xanh thông dã ngoại – vàng nắng ngoài trời', '#047857', '#d97706', '#ecfdf5', '#fef3c7', '#f9fefb', ['tree', 'sun', 'leaf', 'cloud'], 'fence', 'solid', false],
  ['spt_swim', 'sport', 'Bơi lội mùa hè', 'Xanh hồ bơi mát – cam phao bơi nổi bật', '#0891b2', '#f97316', '#ecfeff', '#ffedd5', '#f8feff', ['fish', 'sun', 'starfish', 'cloud'], 'wave', 'solid', false],
  ['spt_bike', 'sport', 'Đạp xe cuối tuần', 'Xanh ngọc sáng – vàng nắng mai tươi mới', '#0d9488', '#d97706', '#f0fdfa', '#fef3c7', '#f9fefe', ['sun', 'tree', 'cloud', 'flower'], 'soft_round', 'solid', false],
  ['spt_badminton', 'sport', 'Cầu lông năng động', 'Xanh dương sân đấu – xanh chanh tươi trẻ', '#1d4ed8', '#65a30d', '#eff6ff', '#ecfccb', '#ffffff', ['sphere', 'star', 'sun', 'cloud'], 'double_offset', 'solid', false],
  ['spt_kite', 'sport', 'Thả diều cuối tuần', 'Xanh trời rộng – đỏ cam cánh diều bay cao', '#0369a1', '#ea580c', '#f0f9ff', '#fed7aa', '#ffffff', ['kite', 'cloud', 'sun', 'leaf'], 'dotted', 'dotted', false],

  // 7. Nông trại & Đời sống (10)
  ['farm', 'life', 'Thu hoạch mùa màng', 'Vàng lúa chín – xanh lá mạ, viền hàng rào gỗ', '#b45309', '#65a30d', '#fef9c3', '#d9f99d', '#fffef7', ['windmill', 'chick', 'wheat', 'carrot'], 'fence', 'solid', false],
  ['lif_market', 'life', 'Siêu thị mini Toán 3', 'Xanh siêu thị – cam thẻ giá thực tế sinh động', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#ffffff', ['apple', 'cheese', 'box', 'star'], 'double_offset', 'solid', false],
  ['lif_lemonade', 'life', 'Quầy nước chanh', 'Vàng chanh tươi mát – xanh bạc hà giải nhiệt', '#ca8a04', '#0d9488', '#fefce8', '#ccfbf1', '#fffef8', ['sun', 'leaf', 'star', 'flower'], 'scallop', 'solid', false],
  ['lif_bakery', 'life', 'Tiệm bánh ngọt ngào', 'Nâu caramel ấm áp – cam mật ong thân thiện', '#9a3412', '#d97706', '#ffedd5', '#fde68a', '#fffcfa', ['cheese', 'wheat', 'star', 'heart'], 'stitch', 'dashed', false],
  ['lif_orange', 'life', 'Vườn cam trĩu quả', 'Cam chín mọng – xanh vườn cây tươi khỏe', '#c2410c', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['apple', 'leaf', 'sun', 'bee'], 'vines', 'solid', false],
  ['lif_morning', 'life', 'Chợ quê buổi sáng', 'Nâu mộc mạc – xanh rau củ gần gũi đời sống', '#92400e', '#16a34a', '#fef3c7', '#dcfce7', '#fffdf7', ['carrot', 'apple', 'wheat', 'sun'], 'fence', 'solid', false],
  ['lif_windmill', 'life', 'Cối xay gió đồng quê', 'Xanh trời quang – đỏ cối xay nổi bật', '#0369a1', '#dc2626', '#e0f2fe', '#fecaca', '#f9fdff', ['windmill', 'cloud', 'flower', 'wheat'], 'double', 'double', false],
  ['lif_honey', 'life', 'Mật ong rừng nguyên chất', 'Vàng mật ong – nâu tổ ong ấm áp', '#b45309', '#eab308', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'sun'], 'corner_bee', 'solid', false],
  ['lif_kitchen', 'life', 'Bếp ăn khoa học', 'Đỏ cà chua dịu – xanh ngọc gọn gàng', '#dc2626', '#0f766e', '#fef2f2', '#ccfbf1', '#fffcfc', ['apple', 'carrot', 'cheese', 'star'], 'soft_round', 'solid', false],
  ['lif_stationery', 'life', 'Cửa hàng văn phòng phẩm', 'Xanh dương tươi – vàng bút chì quen thuộc', '#2563eb', '#ca8a04', '#eff6ff', '#fef08a', '#ffffff', ['pencil', 'book', 'box', 'cube'], 'corner_pencil', 'solid', false],

  // 8. Lịch sử & Lễ hội Việt (10)
  ['his_giong', 'history', 'Thánh Gióng vươn vai', 'Xanh tre làng Gióng – đỏ son hào khí Việt', '#166534', '#dc2626', '#ecfdf5', '#fecaca', '#fafef9', ['leaf', 'drum', 'sun', 'star'], 'double_offset', 'solid', false],
  ['his_coloa', 'history', 'Thành Cổ Loa', 'Nâu đất thành cổ – vàng đồng trống Đông Sơn', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf6', ['drum', 'star', 'tree', 'sun'], 'double', 'double', false],
  ['his_midautumn', 'history', 'Đêm hội Trung thu', 'Đỏ đèn ông sao – vàng trăng rằm ấm áp', '#b91c1c', '#d97706', '#fef2f2', '#fef08a', '#fffdf7', ['lantern', 'star', 'drum', 'cloud'], 'midautumn_star', 'solid', false],
  ['his_tet', 'history', 'Chợ Tết quê hương', 'Đỏ son may mắn – vàng hoa mai rực rỡ', '#dc2626', '#eab308', '#fee2e2', '#fef08a', '#fffdf6', ['banhchung', 'flower', 'lantern', 'drum'], 'tet_apricot', 'solid', false],
  ['festival', 'history', 'Lễ hội Việt Nam', 'Đỏ cam dịu – vàng ấm, viền hoa mai & đèn lồng', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['lantern', 'banhchung', 'drum', 'lantern'], 'lanterns', 'solid', false],
  ['his_teachers', 'history', 'Ngày hội Tri ân 20/11', 'Hồng mận trang trọng – xanh bảng lớp thân thương', '#be185d', '#0f766e', '#fce7f3', '#ccfbf1', '#fffbfd', ['flower', 'book', 'heart', 'pencil'], 'corner_flower', 'solid', false],
  ['his_children', 'history', 'Quốc tế Thiếu nhi 1/6', 'Xanh tươi trẻ – cam bóng bay rộn ràng', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f9fdff', ['balloon', 'star', 'kite', 'sun'], 'balloon_chain', 'solid', false],
  ['his_folk', 'history', 'Trò chơi dân gian', 'Nâu đất – xanh tre mộc mạc vui tươi', '#9a3412', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['kite', 'drum', 'leaf', 'sun'], 'bunting_flags', 'solid', false],
  ['his_ceramic', 'history', 'Gốm xanh Bát Tràng', 'Xanh lam men gốm – trắng sứ tinh tế', '#1e40af', '#0369a1', '#eff6ff', '#dbeafe', '#ffffff', ['flower', 'leaf', 'fish', 'star'], 'classic_notebook', 'solid', false],
  ['his_kite', 'history', 'Diều sáo đồng quê', 'Xanh gió đồng – vàng chiều thả diều', '#0369a1', '#ca8a04', '#e0f2fe', '#fef9c3', '#f9fdff', ['kite', 'cloud', 'wheat', 'sun'], 'corner_cloud', 'dashed', false],

  // 9. Động vật thông minh (10)
  ['ani_squirrel', 'animals', 'Sóc thám hiểm', 'Nâu hạt dẻ – xanh rêu khu rừng thông minh', '#92400e', '#4d7c0f', '#fef3c7', '#d9f99d', '#fdfdf7', ['squirrel', 'leaf', 'mushroom', 'tree'], 'corner_leaf', 'solid', false],
  ['ani_owl', 'animals', 'Cú mèo tri thức', 'Chàm đêm dịu – vàng ánh đèn đọc sách', '#3730a3', '#d97706', '#eef2ff', '#fef3c7', '#fafaff', ['book', 'star', 'tree', 'pencil'], 'double', 'double', false],
  ['ani_dolphin', 'animals', 'Cá heo thông minh', 'Xanh dương đại dương – xanh ngọc năng động', '#0284c7', '#0d9488', '#e0f2fe', '#ccfbf1', '#f7fcff', ['fish', 'starfish', 'cloud', 'sun'], 'wave', 'solid', false],
  ['ani_monkey', 'animals', 'Khỉ leo cây tinh nghịch', 'Nâu ấm – xanh tán lá rừng nhiệt đới', '#b45309', '#15803d', '#fef3c7', '#dcfce7', '#fffdf7', ['tree', 'leaf', 'apple', 'sun'], 'vines', 'solid', false],
  ['ani_panda', 'animals', 'Gấu trúc rừng tre', 'Xanh trúc thanh mát – đen trắng tinh tế', '#15803d', '#334155', '#dcfce7', '#bbf7d0', '#fbfffc', ['leaf', 'tree', 'heart', 'star'], 'vines', 'solid', false],
  ['ani_fox', 'animals', 'Cáo đỏ tinh anh', 'Cam rừng rực rỡ – xanh lá thông sâu', '#c2410c', '#15803d', '#ffedd5', '#fed7aa', '#fffcf8', ['squirrel', 'leaf', 'mushroom', 'tree'], 'zigzag', 'solid', false],
  ['ani_bee', 'animals', 'Ong vàng kiến trúc sư', 'Vàng mật ong – nâu tổ ong lục giác thông minh', '#b45309', '#ca8a04', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'cube'], 'corner_bee', 'solid', false],
  ['ani_turtle', 'animals', 'Rùa biển vượt sóng', 'Xanh lục biển – xanh lam dịu nhẹ', '#047857', '#0369a1', '#d1fae5', '#bae6fd', '#f7fefb', ['fish', 'seahorse', 'leaf', 'starfish'], 'sea_wave', 'solid', false],
  ['ani_cat', 'animals', 'Mèo tam thể nhanh trí', 'Cam mơ ấm áp – xanh cổ vịt thân thiện', '#c2410c', '#0f766e', '#ffedd5', '#ccfbf1', '#fffdf9', ['cat', 'fish', 'star', 'pencil'], 'soft_round', 'solid', false],
  ['ani_frog', 'animals', 'Ếch xanh bên hồ', 'Xanh lá mạ – xanh hồ nước mát mẻ', '#15803d', '#0284c7', '#dcfce7', '#bae6fd', '#f9fefb', ['frog', 'leaf', 'flower', 'fish'], 'wave', 'solid', false],

  // 10. Tối giản & Đề kiểm tra (10 mẫu viền hình học sắc nét, tối ưu máy photocopy đen trắng)
  ['bw', 'minimal', 'Tối giản tiết kiệm mực', 'Nét mảnh đen trắng, không nền, tối ưu photocopy', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'cube', 'book', 'pencil'], 'bw_simple', 'dashed', true],
  ['min_exam', 'minimal', 'Đề kiểm tra chuẩn Lớp 3', 'Khung viền sắc nét chuẩn đề kiểm tra định kì', '#0f172a', '#334155', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'bw_exam', 'solid', true],
  ['min_geo', 'minimal', 'Viền hình học sắc nét', 'Họa tiết hình học line-art siêu rõ khi photo', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'bw_geo', 'solid', true],
  ['min_classic', 'minimal', 'Khung vở truyền thống', 'Viền liền thanh mảnh, thoáng mắt cho số 4–5 chữ số', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['book', 'star', 'pencil', 'apple'], 'bw_classic', 'solid', true],
  ['min_notebook', 'minimal', 'Khung đôi báo tường', 'Viền đôi trang trọng, tiết kiệm mực in tối đa', '#111827', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'star', 'flower'], 'bw_notebook', 'double', true],
  ['min_pencil', 'minimal', 'Nét bút chì hình học', 'Viền bút chì line-art sạch sẽ, không bệt xám', '#1f2937', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['pencil', 'book', 'cube', 'star'], 'bw_pencil', 'solid', true],
  ['min_dots', 'minimal', 'Viền chấm tròn tối giản', 'Chấm tròn hình học đen trắng cân đối, gọn gàng', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'cube', 'sphere', 'book'], 'bw_dots', 'solid', true],
  ['min_stars', 'minimal', 'Viền ngôi sao Photocopy', 'Ngôi sao nét mảnh đen trắng cho phiếu thưởng', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'rocket', 'planet', 'robot'], 'bw_stars', 'solid', true],
  ['min_floral', 'minimal', 'Viền hoa lá nét mảnh', 'Hoa lá line-art sắc nét, học sinh có thể tự tô', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['flower', 'leaf', 'tree', 'bee'], 'bw_floral', 'solid', true],
  ['min_cutout', 'minimal', 'Nét đứt thực hành cắt dán', 'Viền nét đứt rõ ràng cho bài tập thực hành hình học', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['cube', 'box', 'star', 'pencil'], 'bw_cutout', 'dashed', true],
]

export const THEMES = Object.fromEntries(
  RAW_THEMES.map(([id, cat, name, desc, accent, secondary, soft, band, paper, deco, border, frame, lineArt]) => [
    id,
    {
      id,
      cat,
      name,
      short: name,
      desc,
      accent,
      secondary,
      soft,
      band,
      paper,
      deco,
      border,
      frame,
      lineArt,
      searchKey: normalizeVi(`${name} ${desc} ${cat}`),
    },
  ]),
)

export const THEME_IDS = RAW_THEMES.map((t) => t[0])
export const THEME_LIST = THEME_IDS.map((id) => THEMES[id])
