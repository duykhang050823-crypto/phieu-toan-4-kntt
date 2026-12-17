// 13 chủ đề – 73 bài (Toán 4, Kết nối tri thức với cuộc sống – KNTT).
// Tập 1: Chủ đề 1–7 (Bài 1–37) | Tập 2: Chủ đề 8–13 (Bài 38–73).
// `kind` chọn dạng bài sinh tự động (xem lib/generate.js, lib/grade4Vol1.js và lib/grade4Vol2.js).
const L = (no, title, kind) => ({ no, title, kind })

export const TOPICS = [
  // ===== TẬP 1: CHỦ ĐỀ 1–7 (BÀI 1–37) =====
  { no: 1, vol: 1, title: 'Ôn tập và bổ sung', lessons: [
    L(1, 'Ôn tập các số đến 100 000', 'g4_rev_num100k'),
    L(2, 'Ôn tập các phép tính trong phạm vi 100 000', 'g4_rev_ops100k'),
    L(3, 'Số chẵn, số lẻ', 'g4_even_odd'),
    L(4, 'Biểu thức chữ', 'g4_letter_expr'),
    L(5, 'Giải bài toán có ba bước tính', 'g4_word_3step'),
    L(6, 'Luyện tập chung', 'g4_ch1_rev'),
  ] },
  { no: 2, vol: 1, title: 'Góc và đơn vị đo góc', lessons: [
    L(7, 'Đo góc, đơn vị đo góc', 'g4_angle_deg'),
    L(8, 'Góc nhọn, góc tù, góc bẹt', 'g4_angle_types'),
    L(9, 'Luyện tập chung', 'g4_ch2_rev'),
  ] },
  { no: 3, vol: 1, title: 'Số có nhiều chữ số', lessons: [
    L(10, 'Số có sáu chữ số. Số 1 000 000', 'g4_num_6digit'),
    L(11, 'Hàng và lớp', 'g4_place_class'),
    L(12, 'Các số trong phạm vi lớp triệu', 'g4_million_class'),
    L(13, 'Làm tròn số đến hàng trăm nghìn', 'g4_round_100k'),
    L(14, 'So sánh các số có nhiều chữ số', 'g4_cmp_multi'),
    L(15, 'Làm quen với dãy số tự nhiên', 'g4_nat_seq'),
    L(16, 'Luyện tập chung', 'g4_ch3_rev'),
  ] },
  { no: 4, vol: 1, title: 'Một số đơn vị đo đại lượng', lessons: [
    L(17, 'Yến, tạ, tấn', 'g4_mass_units'),
    L(18, 'Đề-xi-mét vuông, mét vuông, mi-li-mét vuông', 'g4_area_units'),
    L(19, 'Giây, thế kỉ', 'g4_time_century'),
    L(20, 'Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng', 'g4_meas_exp'),
    L(21, 'Luyện tập chung', 'g4_ch4_rev'),
  ] },
  { no: 5, vol: 1, title: 'Phép cộng và phép trừ', lessons: [
    L(22, 'Phép cộng các số có nhiều chữ số', 'g4_add_multi'),
    L(23, 'Phép trừ các số có nhiều chữ số', 'g4_sub_multi'),
    L(24, 'Tính chất giao hoán và kết hợp của phép cộng', 'g4_add_props'),
    L(25, 'Tìm hai số biết tổng và hiệu của hai số đó', 'g4_sum_diff'),
    L(26, 'Luyện tập chung', 'g4_ch5_rev'),
  ] },
  { no: 6, vol: 1, title: 'Đường thẳng vuông góc. Đường thẳng song song', lessons: [
    L(27, 'Hai đường thẳng vuông góc', 'g4_perp_lines'),
    L(28, 'Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc', 'g4_draw_perp'),
    L(29, 'Hai đường thẳng song song', 'g4_para_lines'),
    L(30, 'Thực hành và trải nghiệm vẽ hai đường thẳng song song', 'g4_draw_para'),
    L(31, 'Hình bình hành, hình thoi', 'g4_para_rhomb'),
    L(32, 'Luyện tập chung', 'g4_ch6_rev'),
  ] },
  { no: 7, vol: 1, title: 'Ôn tập học kì 1', lessons: [
    L(33, 'Ôn tập các số đến lớp triệu', 'g4_hk1_nums'),
    L(34, 'Ôn tập phép cộng, phép trừ', 'g4_hk1_addsub'),
    L(35, 'Ôn tập hình học', 'g4_hk1_geo'),
    L(36, 'Ôn tập đo lường', 'g4_hk1_meas'),
    L(37, 'Ôn tập chung', 'g4_hk1_all'),
  ] },

  // ===== TẬP 2: CHỦ ĐỀ 8–13 (BÀI 38–73) =====
  { no: 8, vol: 2, title: 'Phép nhân và phép chia', lessons: [
    L(38, 'Nhân với số có một chữ số', 'g4v2_mul1'),
    L(39, 'Chia cho số có một chữ số', 'g4v2_div1'),
    L(40, 'Tính chất giao hoán và kết hợp của phép nhân', 'g4v2_mul_props'),
    L(41, 'Nhân, chia với 10, 100, 1 000, ...', 'g4v2_muldiv_10'),
    L(42, 'Tính chất phân phối của phép nhân đối với phép cộng', 'g4v2_distrib'),
    L(43, 'Nhân với số có hai chữ số', 'g4v2_mul2'),
    L(44, 'Chia cho số có hai chữ số', 'g4v2_div2'),
    L(45, 'Thực hành và trải nghiệm ước lượng trong tính toán', 'g4v2_estimate'),
    L(46, 'Tìm số trung bình cộng', 'g4v2_average'),
    L(47, 'Bài toán liên quan đến rút về đơn vị', 'g4v2_unitary'),
    L(48, 'Luyện tập chung', 'g4v2_ch8_rev'),
  ] },
  { no: 9, vol: 2, title: 'Làm quen với yếu tố thống kê, xác suất', lessons: [
    L(49, 'Dãy số liệu thống kê', 'g4v2_data_seq'),
    L(50, 'Biểu đồ cột', 'g4v2_bar_chart'),
    L(51, 'Số lần xuất hiện của một sự kiện', 'g4v2_event_freq'),
    L(52, 'Luyện tập chung', 'g4v2_ch9_rev'),
  ] },
  { no: 10, vol: 2, title: 'Phân số', lessons: [
    L(53, 'Khái niệm phân số', 'g4v2_frac_intro'),
    L(54, 'Phân số và phép chia số tự nhiên', 'g4v2_frac_div'),
    L(55, 'Tính chất cơ bản của phân số', 'g4v2_frac_prop'),
    L(56, 'Rút gọn phân số', 'g4v2_frac_reduce'),
    L(57, 'Quy đồng mẫu số các phân số', 'g4v2_frac_common'),
    L(58, 'So sánh phân số', 'g4v2_frac_cmp'),
    L(59, 'Luyện tập chung', 'g4v2_ch10_rev'),
  ] },
  { no: 11, vol: 2, title: 'Phép cộng, phép trừ phân số', lessons: [
    L(60, 'Phép cộng phân số', 'g4v2_frac_add'),
    L(61, 'Phép trừ phân số', 'g4v2_frac_sub'),
    L(62, 'Luyện tập chung', 'g4v2_ch11_rev'),
  ] },
  { no: 12, vol: 2, title: 'Phép nhân, phép chia phân số', lessons: [
    L(63, 'Phép nhân phân số', 'g4v2_frac_mul'),
    L(64, 'Phép chia phân số', 'g4v2_frac_div_op'),
    L(65, 'Tìm phân số của một số', 'g4v2_frac_of_num'),
    L(66, 'Luyện tập chung', 'g4v2_ch12_rev'),
  ] },
  { no: 13, vol: 2, title: 'Ôn tập cuối năm', lessons: [
    L(67, 'Ôn tập số tự nhiên', 'g4v2_fin_nat'),
    L(68, 'Ôn tập phép tính với số tự nhiên', 'g4v2_fin_ops'),
    L(69, 'Ôn tập phân số', 'g4v2_fin_frac'),
    L(70, 'Ôn tập phép tính với phân số', 'g4v2_fin_frac_ops'),
    L(71, 'Ôn tập hình học và đo lường', 'g4v2_fin_geomeas'),
    L(72, 'Ôn tập một số yếu tố thống kê và xác suất', 'g4v2_fin_stats'),
    L(73, 'Ôn tập chung', 'g4v2_fin_all'),
  ] },
]

export const LESSONS = TOPICS.flatMap((t) => t.lessons.map((l) => ({ ...l, topic: t.no, vol: t.vol, topicTitle: t.title })))
export const lessonByNo = (no) => LESSONS.find((l) => l.no === no) || LESSONS[0]

export const GOALS = [
  { id: 'kp', label: 'Khám phá' },
  { id: 'hd', label: 'Hoạt động' },
  { id: 'lt', label: 'Luyện tập' },
]
