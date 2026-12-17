import React from 'react'
import { MathFrac } from './MathFrac'
import { fmtVN } from '../lib/math'

export const GRADE4_VIZ_PRESETS = [
  {
    vizType: 'protractor',
    label: 'Thước đo góc 180° & Góc',
    desc: 'Nhọn · Vuông · Tù · Bẹt',
    w: 250, h: 175,
    params: { deg: 60, showProtractor: true, vertex: 'O', ray1: 'Ox', ray2: 'Oy' },
  },
  {
    vizType: 'abacus4',
    label: 'Bàn tính 3 lớp (Triệu–Nghìn–ĐV)',
    desc: '9 cột hạt trực quan SGK',
    w: 360, h: 175,
    params: { value: 2304512 },
  },
  {
    vizType: 'geo4',
    label: 'Hình học Lớp 4 (Lưới ô vuông)',
    desc: 'Vuông góc · Song song · Bình hành · Thoi',
    w: 240, h: 165,
    params: { mode: 'parallelogram', labelA: 'A', labelB: 'B', labelC: 'C', labelD: 'D', showMarks: true },
  },
  {
    vizType: 'fracModel4',
    label: 'Mô hình Phân số trực quan',
    desc: 'Băng giấy / Hình tròn chia phần',
    w: 250, h: 145,
    params: { shape: 'strip', num: 3, den: 5, showAnswer: true },
  },
  {
    vizType: 'prob4',
    label: 'Vòng quay & Hộp bi Xác suất',
    desc: 'Đếm số lần xuất hiện sự kiện',
    w: 240, h: 165,
    params: { mode: 'spinner', sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'], counts: [5, 3, 2] },
  },
  {
    vizType: 'barChart4',
    label: 'Biểu đồ cột thống kê',
    desc: '4–6 cột tự chia vạch trục tung',
    w: 320, h: 195,
    params: {
      title: 'Số quyển sách các tổ quyên góp',
      unit: 'quyển',
      hideValues: false,
      bars: [
        { label: 'Tổ 1', value: 25 },
        { label: 'Tổ 2', value: 35 },
        { label: 'Tổ 3', value: 20 },
        { label: 'Tổ 4', value: 40 },
      ],
    },
  },
]

/* ============================================================================
 * 1. THƯỚC ĐO GÓC 180° & GÓC (NHỌN – VUÔNG – TÙ – BẸT)
 * ============================================================================ */
export function ProtractorSvg({ p = {}, lineArt = false, show = false }) {
  const deg = Math.max(10, Math.min(180, Number(p.deg) || 60))
  const showProtractor = p.showProtractor !== false
  const cx = 130, cy = 122, R = 86
  const rad = (-deg * Math.PI) / 180
  const x2 = cx + (R + 14) * Math.cos(rad)
  const y2 = cy + (R + 14) * Math.sin(rad)
  const stroke = '#000000'
  const rayCol = lineArt ? '#000000' : '#0f766e'
  const protFill = lineArt ? 'rgba(255,255,255,0.65)' : 'rgba(204,251,241,0.38)'
  const protStroke = lineArt ? '#334155' : '#0284c7'

  const angleKind = deg < 90 ? 'Góc nhọn' : deg === 90 ? 'Góc vuông' : deg < 180 ? 'Góc tù' : 'Góc bẹt'

  // Cung nhỏ đánh dấu góc
  const arcR = 26
  const ax = cx + arcR * Math.cos(rad)
  const ay = cy + arcR * Math.sin(rad)

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox="0 0 260 148" className="max-h-[82%] w-full" aria-label={`Góc ${deg} độ`}>
        {/* Thước đo góc bán nguyệt trong suốt */}
        {showProtractor && (
          <g>
            <path
              d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`}
              fill={protFill}
              stroke={protStroke}
              strokeWidth="1.6"
            />
            <path
              d={`M ${cx - R * 0.62} ${cy} A ${R * 0.62} ${R * 0.62} 0 0 1 ${cx + R * 0.62} ${cy}`}
              fill="none"
              stroke={protStroke}
              strokeWidth="0.9"
              strokeDasharray="3 2"
            />
            {Array.from({ length: 37 }).map((_, i) => {
              const aDeg = i * 5
              const a = (-aDeg * Math.PI) / 180
              const major = aDeg % 30 === 0
              const mid = aDeg % 10 === 0
              const r1 = major ? R - 11 : mid ? R - 7 : R - 4
              return (
                <g key={i}>
                  <line
                    x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
                    x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)}
                    stroke={protStroke}
                    strokeWidth={major ? 1.4 : 0.75}
                  />
                  {major && (
                    <text
                      x={cx + (R - 20) * Math.cos(a)}
                      y={cy + (R - 20) * Math.sin(a) + 3}
                      textAnchor="middle"
                      fontSize="7.5"
                      fontWeight="700"
                      fill={lineArt ? '#000' : '#0369a1'}
                    >
                      {aDeg}°
                    </text>
                  )}
                </g>
              )
            })}
            <circle cx={cx} cy={cy} r="3" fill="none" stroke={protStroke} strokeWidth="1.2" />
          </g>
        )}

        {/* Hai cạnh của góc */}
        <line x1={cx} y1={cy} x2={cx + R + 16} y2={cy} stroke={rayCol} strokeWidth="2.8" strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={rayCol} strokeWidth="2.8" strokeLinecap="round" />

        {/* Kí hiệu góc vuông hoặc cung góc */}
        {deg === 90 ? (
          <path d={`M ${cx + 14} ${cy} L ${cx + 14} ${cy - 14} L ${cx} ${cy - 14}`} fill="none" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="1.8" />
        ) : (
          <path
            d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${deg > 180 ? 1 : 0} 0 ${ax} ${ay}`}
            fill="none"
            stroke={lineArt ? '#000' : '#ea580c'}
            strokeWidth="2"
          />
        )}

        <circle cx={cx} cy={cy} r="3.2" fill={stroke} />
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>{p.vertex || 'O'}</text>
        <text x={cx + R + 18} y={cy + 4} fontSize="10" fontWeight="700" fill={stroke}>{p.ray1 || 'x'}</text>
        <text x={x2 + (deg > 90 ? -10 : 6)} y={y2 - 4} fontSize="10" fontWeight="700" fill={stroke}>{p.ray2 || 'y'}</text>
      </svg>

      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
        <span>Số đo:</span>
        <span className="inline-flex min-w-[2.6em] justify-center border-b-2 border-dotted border-slate-600 px-1">
          {show ? <span className="ans">{deg}°</span> : <span>&nbsp;</span>}
        </span>
        <span>· Loại:</span>
        <span className="inline-flex min-w-[4.6em] justify-center border-b-2 border-dotted border-slate-600 px-1">
          {show ? <span className="ans">{angleKind}</span> : <span>&nbsp;</span>}
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
 * 2. BÀN TÍNH CỘT HẠT 3 LỚP (LỚP TRIỆU – LỚP NGHÌN – LỚP ĐƠN VỊ)
 * ============================================================================ */
export function Abacus4Svg({ p = {}, lineArt = false, show = false }) {
  const num = Math.max(0, Math.min(999999999, Math.abs(Math.floor(Number(String(p.value ?? 2304512).replace(/\s+/g, '')) || 0))))
  const padded = String(num).padStart(9, '0')
  const digits = padded.split('').map(Number)
  const colLabels = ['Tr.Tr', 'Ch.Tr', 'Tr', 'Tr.N', 'Ch.N', 'N', 'Trăm', 'Chục', 'ĐV']
  const classCols = lineArt
    ? ['#ffffff', '#ffffff', '#ffffff']
    : ['#ccfbf1', '#e0f2fe', '#fef3c7']
  const beadCols = lineArt
    ? ['#ffffff', '#ffffff', '#ffffff']
    : ['#0d9488', '#0284c7', '#d97706']

  const W = 360, H = 148
  const colW = 36
  const startX = 28

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="max-h-[82%] w-full" aria-label={`Bàn tính biểu diễn số ${fmtVN(num)}`}>
        {/* 3 khung nền lớp */}
        {[
          { idx: 0, title: 'Lớp triệu' },
          { idx: 1, title: 'Lớp nghìn' },
          { idx: 2, title: 'Lớp đơn vị' },
        ].map((cls) => {
          const x = startX + cls.idx * 3 * colW - 14
          return (
            <g key={cls.idx}>
              <rect
                x={x} y={6} width={3 * colW - 4} height={20} rx={5}
                fill={classCols[cls.idx]} stroke="#000" strokeWidth="1.2"
              />
              <text x={x + (3 * colW - 4) / 2} y={20} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
                {cls.title}
              </text>
            </g>
          )
        })}

        {/* Thanh đế bàn tính */}
        <rect x={12} y={118} width={W - 24} height={10} rx={4} fill={lineArt ? '#fff' : '#334155'} stroke="#000" strokeWidth="1.4" />

        {/* 9 cọc & hạt */}
        {digits.map((d, i) => {
          const cx = startX + i * colW + 2
          const clsIdx = Math.floor(i / 3)
          return (
            <g key={i}>
              <line x1={cx} y1={32} x2={cx} y2={118} stroke="#475569" strokeWidth="2" />
              {Array.from({ length: d }).map((_, b) => (
                <ellipse
                  key={b}
                  cx={cx}
                  cy={112 - b * 8.6}
                  rx={10.5}
                  ry={4}
                  fill={beadCols[clsIdx]}
                  stroke="#000"
                  strokeWidth="1.2"
                />
              ))}
              <text x={cx} y={141} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f172a">
                {colLabels[i]}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="mt-0.5 text-[11px] font-bold text-slate-800">
        Viết số:{' '}
        <span className="inline-block min-w-[7em] border-b-2 border-dotted border-slate-600 px-1 text-center">
          {show ? <span className="ans">{fmtVN(num)}</span> : <span>&nbsp;</span>}
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
 * 3. HÌNH HỌC LỚP 4 TRÊN LƯỚI Ô VUÔNG (VUÔNG GÓC, SONG SONG, BÌNH HÀNH, THOI)
 * ============================================================================ */
export function Geo4Svg({ p = {}, lineArt = false, show = false }) {
  const mode = p.mode || 'parallelogram' // 'perp' | 'parallel' | 'parallelogram' | 'rhombus'
  const showMarks = p.showMarks !== false
  const stroke = lineArt ? '#000000' : '#0f766e'
  const accent = lineArt ? '#000000' : '#dc2626'
  const fill = lineArt ? 'none' : 'rgba(20,184,166,0.12)'
  const gridCol = lineArt ? '#cbd5e1' : '#e2e8f0'

  const W = 220, H = 132, step = 18
  const labels = {
    perp: 'Hai đường thẳng vuông góc',
    parallel: 'Hai đường thẳng song song',
    parallelogram: 'Hình bình hành ABCD',
    rhombus: 'Hình thoi MNPQ',
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="max-h-[82%] w-full" aria-label={labels[mode]}>
        {/* Lưới ô vuông */}
        <rect x="6" y="6" width={W - 12} height={H - 12} fill="#fff" stroke="#94a3b8" strokeWidth="1" rx="4" />
        {Array.from({ length: Math.floor((W - 12) / step) }).map((_, i) => (
          <line key={`v${i}`} x1={6 + (i + 1) * step} y1="6" x2={6 + (i + 1) * step} y2={H - 6} stroke={gridCol} strokeWidth="0.7" />
        ))}
        {Array.from({ length: Math.floor((H - 12) / step) }).map((_, i) => (
          <line key={`h${i}`} x1="6" y1={6 + (i + 1) * step} x2={W - 6} y2={6 + (i + 1) * step} stroke={gridCol} strokeWidth="0.7" />
        ))}

        {mode === 'perp' && (
          <g>
            <line x1="24" y1="78" x2="196" y2="78" stroke={stroke} strokeWidth="2.6" />
            <line x1="96" y1="18" x2="96" y2="116" stroke={stroke} strokeWidth="2.6" />
            {showMarks && <path d="M 96 66 L 108 66 L 108 78" fill="none" stroke={accent} strokeWidth="1.8" />}
            <text x="184" y="72" fontSize="11" fontWeight="800" fill="#000">a</text>
            <text x="102" y="28" fontSize="11" fontWeight="800" fill="#000">b</text>
            <text x="84" y="92" fontSize="11" fontWeight="800" fill="#000">O</text>
          </g>
        )}

        {mode === 'parallel' && (
          <g>
            <line x1="24" y1="42" x2="196" y2="42" stroke={stroke} strokeWidth="2.6" />
            <line x1="24" y1="90" x2="196" y2="90" stroke={stroke} strokeWidth="2.6" />
            {showMarks && (
              <>
                <path d="M 105 37 L 114 42 L 105 47" fill="none" stroke={accent} strokeWidth="1.8" />
                <path d="M 105 85 L 114 90 L 105 95" fill="none" stroke={accent} strokeWidth="1.8" />
              </>
            )}
            <text x="32" y="35" fontSize="11" fontWeight="800" fill="#000">A</text>
            <text x="182" y="35" fontSize="11" fontWeight="800" fill="#000">B</text>
            <text x="32" y="106" fontSize="11" fontWeight="800" fill="#000">C</text>
            <text x="182" y="106" fontSize="11" fontWeight="800" fill="#000">D</text>
          </g>
        )}

        {mode === 'parallelogram' && (
          <g>
            <polygon points="60,28 176,28 148,104 32,104" fill={fill} stroke={stroke} strokeWidth="2.5" />
            {showMarks && (
              <>
                <line x1="115" y1="23" x2="115" y2="33" stroke={accent} strokeWidth="1.8" />
                <line x1="87" y1="99" x2="87" y2="109" stroke={accent} strokeWidth="1.8" />
                <line x1="42" y1="64" x2="50" y2="68" stroke={accent} strokeWidth="1.8" />
                <line x1="158" y1="64" x2="166" y2="68" stroke={accent} strokeWidth="1.8" />
              </>
            )}
            <text x="50" y="24" fontSize="11" fontWeight="800" fill="#000">{p.labelA || 'A'}</text>
            <text x="180" y="24" fontSize="11" fontWeight="800" fill="#000">{p.labelB || 'B'}</text>
            <text x="152" y="116" fontSize="11" fontWeight="800" fill="#000">{p.labelC || 'C'}</text>
            <text x="20" y="116" fontSize="11" fontWeight="800" fill="#000">{p.labelD || 'D'}</text>
          </g>
        )}

        {mode === 'rhombus' && (
          <g>
            <polygon points="110,18 182,66 110,114 38,66" fill={fill} stroke={stroke} strokeWidth="2.5" />
            {showMarks && (
              <>
                <line x1="110" y1="18" x2="110" y2="114" stroke="#64748b" strokeWidth="1.1" strokeDasharray="4 3" />
                <line x1="38" y1="66" x2="182" y2="66" stroke="#64748b" strokeWidth="1.1" strokeDasharray="4 3" />
                <path d="M 110 56 L 120 56 L 120 66" fill="none" stroke={accent} strokeWidth="1.5" />
              </>
            )}
            <text x="110" y="15" textAnchor="middle" fontSize="11" fontWeight="800" fill="#000">M</text>
            <text x="190" y="70" fontSize="11" fontWeight="800" fill="#000">N</text>
            <text x="110" y="126" textAnchor="middle" fontSize="11" fontWeight="800" fill="#000">P</text>
            <text x="24" y="70" fontSize="11" fontWeight="800" fill="#000">Q</text>
          </g>
        )}
      </svg>
      <div className="mt-0.5 text-[11px] font-bold text-slate-700">
        {show ? <span className="ans">{labels[mode]}</span> : <span>Tên hình: ............................</span>}
      </div>
    </div>
  )
}

/* ============================================================================
 * 4. MÔ HÌNH PHÂN SỐ TRỰC QUAN (BĂNG GIẤY & HÌNH TRÒN CHIA PHẦN)
 * ============================================================================ */
export function FracModel4Svg({ p = {}, lineArt = false, show = false }) {
  const den = Math.max(2, Math.min(12, Number(p.den) || 5))
  const num = Math.max(0, Math.min(den, Number(p.num) ?? 3))
  const shape = p.shape || 'strip' // 'strip' | 'circle'
  const fillCol = lineArt ? '#cbd5e1' : '#14b8a6'

  return (
    <div className="flex h-full w-full items-center justify-center gap-3 px-1">
      {shape === 'circle' ? (
        <svg viewBox="0 0 110 110" className="h-[92px] w-[92px] flex-none" aria-label={`Hình tròn tô màu ${num}/${den}`}>
          <circle cx="55" cy="55" r="46" fill="#fff" stroke="#000" strokeWidth="2" />
          {Array.from({ length: den }).map((_, i) => {
            const a1 = ((i * 360) / den - 90) * (Math.PI / 180)
            const a2 = (((i + 1) * 360) / den - 90) * (Math.PI / 180)
            const x1 = 55 + 46 * Math.cos(a1), y1 = 55 + 46 * Math.sin(a1)
            const x2 = 55 + 46 * Math.cos(a2), y2 = 55 + 46 * Math.sin(a2)
            const largeArc = 360 / den > 180 ? 1 : 0
            return (
              <path
                key={i}
                d={`M 55 55 L ${x1} ${y1} A 46 46 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={i < num ? fillCol : '#ffffff'}
                stroke="#000000"
                strokeWidth="1.5"
              />
            )
          })}
        </svg>
      ) : (
        <svg viewBox="0 0 180 44" className="h-[44px] w-[165px] flex-none" aria-label={`Băng giấy tô màu ${num}/${den}`}>
          {Array.from({ length: den }).map((_, i) => {
            const w = 168 / den
            return (
              <rect
                key={i}
                x={6 + i * w}
                y={6}
                width={w}
                height={32}
                fill={i < num ? fillCol : '#ffffff'}
                stroke="#000000"
                strokeWidth="1.6"
              />
            )
          })}
        </svg>
      )}
      {p.showAnswer !== false && (
        <div className="flex items-center gap-1 text-sm font-extrabold text-slate-900">
          <MathFrac n={num} d={den} blankN blankD show={show} size="1.05em" />
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 5. VÒNG QUAY & BẢNG KIỂM ĐẾM XÁC SUẤT LỚP 4 (SỐ LẦN XUẤT HIỆN SỰ KIỆN)
 * ============================================================================ */
export function Prob4Svg({ p = {}, lineArt = false, show = false }) {
  const sectors = Array.isArray(p.sectors) && p.sectors.length ? p.sectors : ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ']
  const n = sectors.length
  const colorMap = {
    'Đỏ': lineArt ? '#e2e8f0' : '#fca5a5',
    'Xanh': lineArt ? '#cbd5e1' : '#7dd3fc',
    'Vàng': lineArt ? '#f8fafc' : '#fde047',
    'Tím': lineArt ? '#94a3b8' : '#d8b4fe',
  }
  const freq = {}
  sectors.forEach((s) => { freq[s] = (freq[s] || 0) + 1 })
  const entries = Object.entries(freq)

  return (
    <div className="flex h-full w-full items-center justify-center gap-2 px-1">
      <svg viewBox="0 0 120 120" className="h-[104px] w-[104px] flex-none" aria-label="Vòng quay xác suất">
        {sectors.map((label, i) => {
          const a1 = ((i * 360) / n - 90) * (Math.PI / 180)
          const a2 = (((i + 1) * 360) / n - 90) * (Math.PI / 180)
          const mid = (((i + 0.5) * 360) / n - 90) * (Math.PI / 180)
          const x1 = 60 + 46 * Math.cos(a1), y1 = 60 + 46 * Math.sin(a1)
          const x2 = 60 + 46 * Math.cos(a2), y2 = 60 + 46 * Math.sin(a2)
          const lx = 60 + 30 * Math.cos(mid), ly = 60 + 30 * Math.sin(mid)
          return (
            <g key={i}>
              <path
                d={`M 60 60 L ${x1} ${y1} A 46 46 0 0 1 ${x2} ${y2} Z`}
                fill={colorMap[label] || '#f1f5f9'}
                stroke="#000"
                strokeWidth="1.5"
              />
              <text x={lx} y={ly + 3} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">{label}</text>
            </g>
          )
        })}
        {/* Kim chỉ */}
        <polygon points="60,8 55,20 65,20" fill={lineArt ? '#000' : '#dc2626'} stroke="#000" strokeWidth="1" />
        <circle cx="60" cy="60" r="6" fill="#0f172a" />
      </svg>

      <div className="flex flex-col gap-1 text-[10.5px] font-bold text-slate-800">
        <div className="font-extrabold text-teal-800">Số phần trên vòng quay:</div>
        {entries.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-2">
            <span>{k}:</span>
            <span className="inline-block min-w-[2.2em] border-b border-dotted border-slate-600 text-center">
              {show ? <span className="ans">{v}</span> : <span>&nbsp;</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * 6. BIỂU ĐỒ CỘT THỐNG KÊ TỰ SINH (SVG)
 * ============================================================================ */
export function BarChart4Svg({ p = {}, lineArt = false, show = false }) {
  const bars = Array.isArray(p.bars) && p.bars.length ? p.bars : [
    { label: 'Tổ 1', value: 25 },
    { label: 'Tổ 2', value: 35 },
    { label: 'Tổ 3', value: 20 },
    { label: 'Tổ 4', value: 40 },
  ]
  const rawMax = Math.max(...bars.map((b) => Number(b.value) || 0), 10)
  const step = rawMax <= 20 ? 5 : rawMax <= 50 ? 10 : rawMax <= 100 ? 20 : Math.ceil(rawMax / 5 / 10) * 10
  const yMax = Math.ceil(rawMax / step) * step
  const ticks = Math.round(yMax / step)

  const W = 320, H = 165
  const padL = 38, padR = 14, padT = 24, padB = 28
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const barSlot = plotW / bars.length
  const barW = Math.min(34, barSlot * 0.56)
  const palette = ['#0d9488', '#0284c7', '#f59e0b', '#8b5cf6', '#ec4899', '#10b981']

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-label={p.title || 'Biểu đồ cột'}>
        {p.title && (
          <text x={W / 2} y="13" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">
            {p.title}
          </text>
        )}
        {/* Đường lưới ngang & nhãn trục tung */}
        {Array.from({ length: ticks + 1 }).map((_, i) => {
          const val = i * step
          const y = padT + plotH - (val / yMax) * plotH
          return (
            <g key={i}>
              <line x1={padL} y1={y} x2={W - padR} y2={y} stroke={i === 0 ? '#000' : '#cbd5e1'} strokeWidth={i === 0 ? 1.6 : 0.8} strokeDasharray={i === 0 ? undefined : '3 2'} />
              <text x={padL - 5} y={y + 3} textAnchor="end" fontSize="8.5" fontWeight="700" fill="#334155">{val}</text>
            </g>
          )
        })}
        {/* Trục tung */}
        <line x1={padL} y1={padT - 4} x2={padL} y2={padT + plotH} stroke="#000" strokeWidth="1.6" />
        {p.unit && <text x={padL - 4} y={padT - 7} textAnchor="end" fontSize="7.5" fontWeight="700" fill="#475569">({p.unit})</text>}

        {/* Các cột dữ liệu */}
        {bars.map((b, i) => {
          const v = Number(b.value) || 0
          const bh = (v / yMax) * plotH
          const x = padL + i * barSlot + (barSlot - barW) / 2
          const y = padT + plotH - bh
          const fill = lineArt ? '#e2e8f0' : palette[i % palette.length]
          const hideVal = !!p.hideValues
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={bh} rx="3" fill={fill} stroke="#000" strokeWidth="1.2" />
              <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={hideVal && show ? '#dc2626' : '#0f172a'}>
                {hideVal ? (show ? v : '?') : v}
              </text>
              <text x={x + barW / 2} y={padT + plotH + 13} textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">
                {b.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ============================================================================
 * TRÌNH CHỈNH THÔNG SỐ CHO CÁC CÔNG CỤ SVG TOÁN 4
 * ============================================================================ */
export function Grade4ParamEditor({ vizType, params, set }) {
  if (vizType === 'protractor') {
    return (
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold">Số đo góc: {params.deg ?? 60}°
          <input type="range" min={15} max={180} step={5} value={params.deg ?? 60} onChange={(e) => set({ deg: Number(e.target.value) })} className="w-full accent-teal-600" />
        </label>
        <div className="flex flex-wrap gap-1">
          {[30, 45, 60, 90, 120, 150, 180].map((d) => (
            <button key={d} type="button" onClick={() => set({ deg: d })} className={`cursor-pointer rounded border px-1.5 py-0.5 text-[10px] font-bold ${params.deg === d ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200'}`}>
              {d}°
            </button>
          ))}
        </div>
        <label className="inline-flex items-center gap-1.5 text-[11px] font-bold">
          <input type="checkbox" checked={params.showProtractor !== false} onChange={(e) => set({ showProtractor: e.target.checked })} />
          Hiển thị thước đo góc 180°
        </label>
      </div>
    )
  }
  if (vizType === 'abacus4') {
    return (
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold">Số biểu diễn (đến lớp triệu):
          <input
            type="number"
            min={0}
            max={999999999}
            value={params.value ?? 2304512}
            onChange={(e) => set({ value: Number(e.target.value) || 0 })}
            className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1 font-bold"
          />
        </label>
      </div>
    )
  }
  if (vizType === 'geo4') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[
            ['perp', 'Vuông góc'],
            ['parallel', 'Song song'],
            ['parallelogram', 'Hình bình hành'],
            ['rhombus', 'Hình thoi'],
          ].map(([m, lb]) => (
            <button key={m} type="button" onClick={() => set({ mode: m })} className={`cursor-pointer rounded border py-1 text-[10.5px] font-bold ${params.mode === m ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200'}`}>
              {lb}
            </button>
          ))}
        </div>
        <label className="inline-flex items-center gap-1.5 text-[11px] font-bold">
          <input type="checkbox" checked={params.showMarks !== false} onChange={(e) => set({ showMarks: e.target.checked })} />
          Hiện kí hiệu góc vuông / cạnh bằng nhau
        </label>
      </div>
    )
  }
  if (vizType === 'fracModel4') {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {[['strip', 'Băng giấy'], ['circle', 'Hình tròn']].map(([s, lb]) => (
            <button key={s} type="button" onClick={() => set({ shape: s })} className={`flex-1 cursor-pointer rounded border py-1 text-[11px] font-bold ${params.shape === s ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200'}`}>
              {lb}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <label className="text-[11px] font-bold">Tử số (tô màu)
            <input type="number" min={0} max={params.den || 8} value={params.num ?? 3} onChange={(e) => set({ num: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" />
          </label>
          <label className="text-[11px] font-bold">Mẫu số (tổng phần)
            <input type="number" min={2} max={12} value={params.den ?? 5} onChange={(e) => set({ den: Math.max(2, Math.min(12, Number(e.target.value))) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" />
          </label>
        </div>
      </div>
    )
  }
  if (vizType === 'prob4') {
    return (
      <div className="flex flex-col gap-2">
        <div className="text-[11px] font-bold">Mẫu vòng quay nhanh:</div>
        <div className="flex flex-wrap gap-1">
          <button type="button" onClick={() => set({ sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'] })} className="cursor-pointer rounded border border-slate-200 px-2 py-0.5 text-[10px] font-bold hover:bg-teal-50">6 phần (3Đ-2X-1V)</button>
          <button type="button" onClick={() => set({ sectors: ['Đỏ', 'Xanh', 'Vàng', 'Tím', 'Đỏ', 'Xanh', 'Vàng', 'Đỏ'] })} className="cursor-pointer rounded border border-slate-200 px-2 py-0.5 text-[10px] font-bold hover:bg-teal-50">8 phần (4 màu)</button>
          <button type="button" onClick={() => set({ sectors: ['Xanh', 'Xanh', 'Đỏ', 'Vàng'] })} className="cursor-pointer rounded border border-slate-200 px-2 py-0.5 text-[10px] font-bold hover:bg-teal-50">4 phần</button>
        </div>
      </div>
    )
  }
  if (vizType === 'barChart4') {
    const bars = params.bars || []
    const updBar = (idx, patch) => set({ bars: bars.map((b, i) => (i === idx ? { ...b, ...patch } : b)) })
    return (
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold">Tiêu đề biểu đồ
          <input value={params.title || ''} onChange={(e) => set({ title: e.target.value })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-1" />
        </label>
        <div className="flex flex-col gap-1">
          {bars.map((b, i) => (
            <div key={i} className="flex gap-1">
              <input value={b.label} onChange={(e) => updBar(i, { label: e.target.value })} className="w-20 rounded border border-slate-300 px-1 py-0.5 text-[11px]" />
              <input type="number" min={0} value={b.value} onChange={(e) => updBar(i, { value: Number(e.target.value) })} className="w-16 rounded border border-slate-300 px-1 py-0.5 text-[11px]" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-1">
          <button type="button" disabled={bars.length >= 6} onClick={() => set({ bars: [...bars, { label: `Tổ ${bars.length + 1}`, value: 30 }] })} className="cursor-pointer rounded border border-teal-300 bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800 disabled:opacity-40">+ Cột</button>
          <button type="button" disabled={bars.length <= 2} onClick={() => set({ bars: bars.slice(0, -1) })} className="cursor-pointer rounded border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 disabled:opacity-40">− Cột</button>
          <label className="inline-flex items-center gap-1 text-[10px] font-bold">
            <input type="checkbox" checked={!!params.hideValues} onChange={(e) => set({ hideValues: e.target.checked })} /> Ẩn số (?)
          </label>
        </div>
      </div>
    )
  }
  return null
}
