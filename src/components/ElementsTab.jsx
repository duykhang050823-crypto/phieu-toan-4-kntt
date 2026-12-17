import React, { useMemo, useState } from 'react'
import { BookOpen, Frame, Search, Sparkles, Sticker, X } from 'lucide-react'
import { normalizeVi } from '../data/themes'
import { G4_STICKER_CATS, G4_STICKERS, G4StickerSvg } from '../data/grade4Stickers'
import { G4_FRAME_GROUPS, G4_FRAME_PRESETS } from './Grade4Frames'
import { MATH_VIZ_PRESETS } from './MathVisualizers'
import { ADD_TYPES_CLASSIC, ADD_TYPES_NEW } from './SheetPreview'

const SUB_TABS = [
  { id: 'math4', label: 'Khối Toán 4', icon: BookOpen },
  { id: 'games', label: 'Bài sinh động', icon: Sparkles },
  { id: 'frames', label: 'Khung & Hình', icon: Frame },
  { id: 'stickers', label: 'Sticker Lớp 4', icon: Sticker },
]

// 12 Khối sư phạm SVG Toán 4 – KNTT
const PEDAGOGICAL_12 = [
  { id: 'protractor', mode: 'viz', label: '1. Thước đo góc 180° & Góc', desc: 'Nhọn · Vuông · Tù · Bẹt (chỉnh độ °)' },
  { id: 'placeclass', mode: 'block', label: '2. Bảng Hàng & Lớp đến Lớp Triệu', desc: '9 cột (Triệu | Nghìn | Đơn vị) + Viết/Đọc số' },
  { id: 'abacus4', mode: 'viz', label: '3. Bàn tính cột hạt 3 lớp', desc: 'SVG bàn tính Triệu – Nghìn – Đơn vị chuẩn SGK' },
  { id: 'mul2', mode: 'block', label: '4a. Đặt tính Nhân 2 chữ số', desc: 'Tự hiện đủ 2 tích riêng lùi cột & tích chung' },
  { id: 'div2', mode: 'block', label: '4b. Đặt tính Chia 2 chữ số', desc: 'Chia hết & chia có dư, đủ các lượt hạ' },
  { id: 'word3sumdiff', mode: 'block', label: '5. Sơ đồ Tổng – Hiệu & Toán 3 bước', desc: 'Đoạn thẳng tỉ lệ kèm ngoặc nhọn } & bài giải' },
  { id: 'geo4', mode: 'viz', label: '6. Hình học Lớp 4 (Lưới ô vuông)', desc: 'Vuông góc · Song song · Hình bình hành · Thoi' },
  { id: 'barchart', mode: 'block', label: '7. Biểu đồ cột thống kê tự sinh', desc: '4–6 cột tự chia vạch · Chế độ ẩn số đỉnh (?)' },
  { id: 'tallyprob', mode: 'block', label: '8. Kiểm đếm & Vòng quay Xác suất', desc: 'Số lần xuất hiện sự kiện + gạch kiểm đếm' },
  { id: 'fracModel4', mode: 'viz', label: '9. Mô hình Phân số trực quan', desc: 'Băng giấy & Hình tròn chia n phần, tô m phần' },
  { id: 'fracreduce', mode: 'block', label: '10a. Rút gọn & Quy đồng Phân số', desc: 'Phân số gạch ngang chuẩn + khung điền × / :' },
  { id: 'fracops', mode: 'block', label: '10b. Phép tính Phân số (+ − × :)', desc: 'Tự động tính & rút gọn tối giản ở Đáp án GV' },
  { id: 'unitconv4', mode: 'block', label: '11. Bảng Đổi đơn vị đại lượng Lớp 4', desc: 'Yến–Tạ–Tấn · mm²–dm²–m² · Giây–Thế kỉ La Mã' },
  { id: 'convenient', mode: 'block', label: '12. Tính thuận tiện & Biểu thức chữ', desc: 'Khung 3 dòng dấu = thẳng hàng (a, b, c)' },
]

// 10 Dạng bài tập sinh động mới cho Lớp 4 (có Đáp án GV)
const GAMES_10 = [
  { id: 'g4_crossword', label: '1. Giải ô chữ Danh nhân & Di tích', desc: 'Tính đúng ghép tên nhà toán học (LÊ VĂN THIÊM)' },
  { id: 'g4_unitstation', label: '2. Trạm đổi đơn vị đa tầng', desc: 'Chuỗi tấn → tạ → yến → kg / m² → mm²' },
  { id: 'g4_fracwheel', label: '3. Bánh xe Phân số bằng nhau', desc: 'Tâm phân số tối giản · 6 nhánh điền tử/mẫu' },
  { id: 'g4_balance', label: '4. Cân thăng bằng Phân số & Đại lượng', desc: 'So sánh phân số khác mẫu & đơn vị ghép' },
  { id: 'g4_robotest', label: '5. Thử thách "Rô-bốt ước lượng"', desc: 'Khoanh kết quả ước lượng nghìn – trăm nghìn' },
  { id: 'g4_maze4', label: '6. Mê cung Phân số tối giản / Chẵn lẻ', desc: 'Tự tô đường đỏ khi bật Đáp án GV' },
  { id: 'g4_boardrace', label: '7. Đường đua Số đo mini (8 ô)', desc: 'Trò chơi hoạt động nhóm trên lớp' },
  { id: 'g4_invoice', label: '8. Phiếu Hóa đơn Siêu thị Tương lai', desc: 'Tổng tiền & tiền thừa tới hàng triệu đồng' },
  { id: 'g4_logicquiz', label: '9. Thẻ Thử thách "Đố em!" (Logic)', desc: 'Lập số lớn/bé nhất, tìm chữ số ẩn ?' },
  { id: 'g4_selfeval4', label: '10. Góc Tự đánh giá & Chinh phục Lớp 4', desc: '3 mức độ + 1 mẹo giải nhanh hôm nay' },
]

export default function ElementsTab({ onAdd, onAddCanvas }) {
  const [subTab, setSubTab] = useState('math4')
  const [query, setQuery] = useState('')
  const [stickerCat, setStickerCat] = useState('all')

  const q = normalizeVi(query)

  const insertPed = (item) => {
    if (item.mode === 'block') {
      onAdd(item.id)
      return
    }
    const mv = MATH_VIZ_PRESETS.find((x) => x.vizType === item.id)
    if (mv) {
      onAddCanvas({ kind: 'mathviz', vizType: mv.vizType, w: mv.w, h: mv.h, params: { ...mv.params } })
    }
  }

  const filteredPed = useMemo(
    () => PEDAGOGICAL_12.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredGames = useMemo(
    () => GAMES_10.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredFrames = useMemo(
    () => G4_FRAME_PRESETS.filter((x) => !q || x.searchKey.includes(q)),
    [q],
  )
  const filteredStickers = useMemo(
    () => G4_STICKERS.filter((s) => (stickerCat === 'all' || s.cat === stickerCat) && (!q || s.searchKey.includes(q))),
    [stickerCat, q],
  )

  return (
    <div className="flex flex-col gap-3">
      {/* Thanh tìm kiếm tiếng Việt không dấu */}
      <div className="relative">
        <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm thành phần (vd: phan so, goc, bieu do, ban tinh)…"
          aria-label="Tìm thành phần Toán 4"
          className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Xóa từ khóa"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* 4 Sub-tabs lọc nhanh chuẩn Studio */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
        {SUB_TABS.map(({ id, label, icon: I }) => {
          const on = subTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition-all ${
                on
                  ? 'bg-white text-teal-700 shadow-xs ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              <I size={13} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: KHỐI TOÁN 4 – KNTT (12 KHỐI SƯ PHẠM + ĐÁNH GIÁ) */}
      {subTab === 'math4' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">12 Khối sư phạm Toán 4 – KNTT</span>
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700">SGK T4</span>
            </div>
            <p className="mb-2.5 text-[11px] font-medium text-slate-500">Bấm chèn thẳng lên A4 · Tự đồng bộ Đáp án GV &amp; In Đen Trắng</p>
            <div className="flex flex-col gap-1.5">
              {filteredPed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => insertPed(item)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-teal-700">+ {item.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-xs font-extrabold tracking-tight text-slate-900">Đánh giá &amp; Khen thưởng Lớp 4</div>
            <div className="flex flex-col gap-1.5">
              <button type="button" onClick={() => onAdd('selfeval')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-teal-300 hover:bg-white hover:shadow-xs">
                <span>+ Góc tự đánh giá &amp; Chinh phục</span><span className="text-[10px] font-semibold text-slate-400">3 mức</span>
              </button>
              <button type="button" onClick={() => onAdd('praise')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-teal-300 hover:bg-white hover:shadow-xs">
                <span>+ Lời nhận xét của thầy/cô</span><span className="text-[10px] font-semibold text-slate-400">5 sao</span>
              </button>
              <button type="button" onClick={() => onAdd('footer')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-teal-200 bg-teal-50/70 px-2.5 text-xs font-bold text-teal-800 transition-all hover:border-teal-300 hover:bg-teal-100/70">
                <span>+ Cụm chân trang đầy đủ</span><span className="text-[10px] font-bold text-teal-600">Cả 2 khung</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 10 DẠNG BÀI TẬP SINH ĐỘNG + CƠ BẢN */}
      {subTab === 'games' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">10 Dạng bài tập tư duy Lớp 4</span>
              <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700">STEM</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {filteredGames.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onAdd(g.id)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">+ {g.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Dạng SGK &amp; Trò chơi mở rộng</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[...ADD_TYPES_CLASSIC, ...ADD_TYPES_NEW].map(([t, l]) => (
                <button key={t} type="button" onClick={() => onAdd(t)}
                  className="min-h-[34px] cursor-pointer rounded-xl border border-slate-200/80 bg-slate-50/60 px-2 text-left text-[11px] font-semibold text-slate-700 transition-all hover:border-teal-300 hover:bg-white hover:text-teal-700 hover:shadow-xs">
                  + {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 16 KHUNG & HÌNH KHỐI TRANG TRÍ LỚP 4 + KÍ TỰ TOÁN */}
      {subTab === 'frames' && (
        <div className="flex flex-col gap-3">
          {G4_FRAME_GROUPS.map((grp) => {
            const list = filteredFrames.filter((f) => f.group === grp.id)
            if (!list.length) return null
            return (
              <div key={grp.id} className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">{grp.label}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {list.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => onAddCanvas({ kind: 'g4frame', frameId: fr.id, w: fr.w, h: fr.h, text: fr.text })}
                      className="group flex min-h-[48px] cursor-pointer flex-col justify-center rounded-xl border border-slate-200/80 bg-slate-50/60 px-2.5 py-1.5 text-left transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
                    >
                      <span className="text-[11px] font-bold leading-tight text-slate-800 group-hover:text-teal-700">+ {fr.label}</span>
                      <span className="mt-0.5 truncate text-[9.5px] font-medium text-slate-500">{fr.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Kí tự &amp; Đơn vị Toán 4 rời</div>
            <div className="flex flex-wrap gap-1.5">
              {['+', '−', '×', ':', '=', '>', '<', '?', '(', ')', '°', 'mm²', 'cm²', 'dm²', 'm²', 'yến', 'tạ', 'tấn'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onAddCanvas({
                    kind: 'text',
                    text: sym,
                    w: sym.length > 1 ? 64 : 46,
                    h: 46,
                    style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 20, bold: true, align: 'center', color: '#0f172a' },
                  })}
                  className="flex h-8 min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50/60 px-2 font-head text-sm font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:text-teal-700 hover:shadow-xs"
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 60 STICKER SVG LỚP 4 (TRONG SUỐT 100%, 6 NHÓM) */}
      {subTab === 'stickers' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-extrabold tracking-tight text-slate-900">60 Sticker SVG Lớp 4</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Trong suốt 100%</span>
          </div>
          <div className="thin-scroll mb-2.5 flex gap-1 overflow-x-auto pb-1">
            {G4_STICKER_CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setStickerCat(c.id)}
                className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all ${
                  stickerCat === c.id
                    ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {filteredStickers.map((st) => (
              <button
                key={st.id}
                type="button"
                title={st.label}
                onClick={() => onAddCanvas({ kind: 'g4sticker', stickerId: st.id, w: 80, h: 80 })}
                className="group flex h-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50/40 p-1.5 transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
              >
                <G4StickerSvg id={st.id} size="36px" />
                <span className="mt-1 max-w-full truncate text-[9.5px] font-semibold text-slate-600 group-hover:text-teal-700">{st.label}</span>
              </button>
            ))}
          </div>
          {filteredStickers.length === 0 && (
            <p className="py-4 text-center text-xs font-medium text-slate-400">Không tìm thấy sticker phù hợp.</p>
          )}
        </div>
      )}
    </div>
  )
}
