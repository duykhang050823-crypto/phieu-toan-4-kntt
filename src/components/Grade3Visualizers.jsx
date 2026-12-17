import React from 'react'

export const GRADE3_VIZ_PRESETS = [
  {
    vizType: 'fraction',
    label: 'Một phần mấy (1/n)',
    desc: 'Tròn, vuông, CN, lục giác',
    w: 210, h: 145,
    params: { shape: 'circle', parts: 4, hideAnswer: true },
  },
  {
    vizType: 'flowCalc',
    label: 'Sơ đồ liên hoàn / Tam giác',
    desc: '× : gấp/giảm · Tam giác tích',
    w: 360, h: 110,
    params: { mode: 'chain', start: 12, op1: '× 4', op2: ': 6', top: 42, left: 6, right: 7, hide: 'top' },
  },
  {
    vizType: 'circleGeo',
    label: 'Hình tròn tâm O',
    desc: 'Tâm O, bán kính, đường kính',
    w: 195, h: 175,
    params: { showDiameter: true, showRadius: true, radiusVal: '3 cm', showLabels: true },
  },
  {
    vizType: 'angleGeo',
    label: 'Góc vuông & Ê ke',
    desc: 'Góc vuông / không vuông',
    w: 195, h: 155,
    params: { angleType: 'right', showSetSquare: true, vertex: 'O' },
  },
  {
    vizType: 'areaGrid',
    label: 'Lưới 1 cm² & Hình L/H',
    desc: 'Chu vi, diện tích ô vuông',
    w: 245, h: 170,
    params: { shape: 'L', w: 5, h: 4, cutW: 2, cutH: 2 },
  },
  {
    vizType: 'geo3dMid',
    label: 'Trung điểm & Khối 3D',
    desc: 'Trung điểm M · Nét đứt 3D',
    w: 225, h: 145,
    params: { mode: 'cube', len: '4 cm', w: '5 cm', h: '3 cm', segLen: 8 },
  },
  {
    vizType: 'measure3',
    label: 'Đo mm, g, ml, °C',
    desc: 'Thước mm, Cân g, Ca ml, °C',
    w: 240, h: 155,
    params: { mode: 'rulerMm', mm: 45, grams: 350, ml: 600, temp: 32 },
  },
  {
    vizType: 'calendar',
    label: 'Tờ lịch tháng',
    desc: 'Bảng 7 cột T2–CN tự động',
    w: 235, h: 185,
    params: { month: 10, year: 2026, highlightDay: 20 },
  },
  {
    vizType: 'vnMoney',
    label: 'Tiền Việt Nam',
    desc: '1 000 đ – 500 000 đ',
    w: 280, h: 125,
    params: { bills: [50000, 20000, 5000] },
  },
]

/* ---------- 1. MỘT PHẦN MẤY (1/2 – 1/9) ---------- */
export function FractionSvg({ p, lineArt, show }) {
  const n = Math.max(2, Math.min(9, Number(p.parts) || 4))
  const shape = p.shape || 'circle'
  const stroke = '#000000'
  const shadeFill = lineArt ? 'url(#g3-hatch)' : '#93c5fd'
  const showVal = show || !p.hideAnswer

  const renderShape = () => {
    if (shape === 'circle') {
      const cx = 56, cy = 56, r = 46
      const slices = Array.from({ length: n }).map((_, i) => {
        const a1 = (i * 2 * Math.PI) / n - Math.PI / 2
        const a2 = ((i + 1) * 2 * Math.PI) / n - Math.PI / 2
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1)
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2)
        const large = 2 * Math.PI / n > Math.PI ? 1 : 0
        const d = `M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`
        return <path key={i} d={d} fill={i === 0 ? shadeFill : '#fff'} stroke={stroke} strokeWidth="2" />
      })
      return <g>{slices}</g>
    }
    if (shape === 'hex') {
      const cx = 56, cy = 56, r = 46
      const sides = 6
      const pts = Array.from({ length: sides }).map((_, i) => {
        const a = (i * Math.PI) / 3 - Math.PI / 6
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
      })
      if (n <= 6 && 6 % n === 0) {
        const step = 6 / n
        return (
          <g>
            {Array.from({ length: n }).map((_, i) => {
              const pList = [[cx, cy]]
              for (let k = 0; k <= step; k++) pList.push(pts[(i * step + k) % 6])
              const d = pList.map((pt, j) => `${j === 0 ? 'M' : 'L'}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ') + ' Z'
              return <path key={i} d={d} fill={i === 0 ? shadeFill : '#fff'} stroke={stroke} strokeWidth="2" />
            })}
          </g>
        )
      }
      // Fallback for other n on hexagon: draw hexagon + radial divisions
      return (
        <g>
          <polygon points={pts.map((pt) => pt.map((v) => v.toFixed(1)).join(',')).join(' ')} fill="#fff" stroke={stroke} strokeWidth="2" />
          <polygon points={`${cx},${cy} ${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} ${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}`} fill={shadeFill} stroke={stroke} strokeWidth="2" />
          {pts.map((pt, i) => <line key={i} x1={cx} y1={cy} x2={pt[0]} y2={pt[1]} stroke={stroke} strokeWidth="1.6" />)}
        </g>
      )
    }
    // square or rect
    const isSq = shape === 'square'
    const x0 = isSq ? 14 : 8, y0 = isSq ? 14 : 26
    const w = isSq ? 84 : 98, h = isSq ? 84 : 60
    const cols = n === 4 && isSq ? 2 : n === 6 ? 3 : n === 8 ? 4 : n === 9 ? 3 : n
    const rows = Math.ceil(n / cols)
    const cw = w / cols, ch = h / rows
    return (
      <g>
        {Array.from({ length: rows * cols }).map((_, i) => {
          const rIdx = Math.floor(i / cols), cIdx = i % cols
          return (
            <rect
              key={i}
              x={x0 + cIdx * cw} y={y0 + rIdx * ch}
              width={cw} height={ch}
              fill={i === 0 ? shadeFill : '#fff'}
              stroke={stroke} strokeWidth="2"
            />
          )
        })}
      </g>
    )
  }

  return (
    <svg viewBox="0 0 186 114" className="h-full w-full" aria-label={`Một phần ${n}`}>
      <defs>
        <pattern id="g3-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#000" strokeWidth="1.6" />
        </pattern>
      </defs>
      {renderShape()}
      {/* Phân số chuẩn gạch ngang 1/n */}
      <g transform="translate(132, 22)">
        <rect x="0" y="0" width="44" height="70" rx="8" fill="#fff" stroke={stroke} strokeWidth="1.6" strokeDasharray={showVal ? 'none' : '3 2'} />
        <text x="22" y="28" textAnchor="middle" fontSize="20" fontWeight="800" fill={show && p.hideAnswer ? '#e11d48' : stroke}>
          {showVal ? '1' : '?'}
        </text>
        <line x1="10" y1="36" x2="34" y2="36" stroke={stroke} strokeWidth="2.4" />
        <text x="22" y="59" textAnchor="middle" fontSize="20" fontWeight="800" fill={show && p.hideAnswer ? '#e11d48' : stroke}>
          {showVal ? n : '?'}
        </text>
      </g>
    </svg>
  )
}

/* ---------- 2. SƠ ĐỒ PHÉP TÍNH LIÊN HOÀN & TAM GIÁC TÍCH SỐ ---------- */
function applyStepOp(val, opStr) {
  const s = String(opStr || '').trim().toLowerCase()
  const m = s.match(/(\d+)/)
  if (!m) return val
  const k = Number(m[1])
  if (s.includes('gấp') || s.includes('×') || s.includes('*') || s.includes('x')) return val * k
  if (s.includes('giảm') || s.includes(':') || s.includes('÷') || s.includes('/')) return k ? Math.round((val / k) * 100) / 100 : val
  if (s.includes('−') || s.includes('-')) return val - k
  if (s.includes('+')) return val + k
  return val
}

export function FlowCalcSvg({ p, lineArt, show }) {
  const stroke = '#000000'
  if (p.mode === 'triangle') {
    const left = Number(p.left) || 6
    const right = Number(p.right) || 7
    const top = Number(p.top) || left * right
    const hide = p.hide || 'top'
    const node = (cx, cy, val, isHidden) => (
      <g>
        <circle cx={cx} cy={cy} r="22" fill={isHidden ? '#fff' : (lineArt ? '#fff' : '#fef9c3')} stroke={stroke} strokeWidth="2.2" />
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill={isHidden && show ? '#e11d48' : (isHidden ? '#94a3b8' : stroke)}>
          {isHidden ? (show ? val : '?') : val}
        </text>
      </g>
    )
    return (
      <svg viewBox="0 0 220 130" className="h-full w-full" aria-label="Tam giác tích số">
        <polygon points="110,28 52,102 168,102" fill={lineArt ? '#fff' : '#eff6ff'} stroke={stroke} strokeWidth="2.2" />
        <text x="110" y="84" textAnchor="middle" fontSize="14" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>× / :</text>
        {node(110, 28, top, hide === 'top')}
        {node(52, 102, left, hide === 'left')}
        {node(168, 102, right, hide === 'right')}
      </svg>
    )
  }

  // Sơ đồ liên hoàn 3 ô
  const start = Number(p.start) || 12
  const v1 = applyStepOp(start, p.op1 || '× 4')
  const v2 = applyStepOp(v1, p.op2 || ': 6')
  const fillStart = lineArt ? '#fff' : '#dbeafe'
  return (
    <svg viewBox="0 0 360 92" className="h-full w-full" aria-label="Sơ đồ phép tính liên hoàn">
      {/* Ô 1 */}
      <circle cx="44" cy="54" r="24" fill={fillStart} stroke={stroke} strokeWidth="2.2" />
      <text x="44" y="60" textAnchor="middle" fontSize="16" fontWeight="800" fill={stroke}>{start}</text>
      {/* Mũi tên 1 */}
      <line x1="72" y1="54" x2="144" y2="54" stroke={stroke} strokeWidth="2.2" />
      <polygon points="150,54 140,48 140,60" fill={stroke} />
      <rect x="80" y="18" width="60" height="24" rx="12" fill={lineArt ? '#fff' : '#fef3c7'} stroke={stroke} strokeWidth="1.6" />
      <text x="110" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{p.op1 || '× 4'}</text>
      {/* Ô 2 */}
      <rect x="154" y="32" width="52" height="44" rx="10" fill="#fff" stroke={stroke} strokeWidth="2.2" />
      <text x="180" y="60" textAnchor="middle" fontSize="16" fontWeight="800" fill={show ? '#e11d48' : '#94a3b8'}>{show ? v1 : '?'}</text>
      {/* Mũi tên 2 */}
      <line x1="210" y1="54" x2="282" y2="54" stroke={stroke} strokeWidth="2.2" />
      <polygon points="288,54 278,48 278,60" fill={stroke} />
      <rect x="218" y="18" width="60" height="24" rx="12" fill={lineArt ? '#fff' : '#dcfce7'} stroke={stroke} strokeWidth="1.6" />
      <text x="248" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{p.op2 || ': 6'}</text>
      {/* Ô 3 */}
      <circle cx="316" cy="54" r="24" fill="#fff" stroke={stroke} strokeWidth="2.2" />
      <text x="316" y="60" textAnchor="middle" fontSize="16" fontWeight="800" fill={show ? '#e11d48' : '#94a3b8'}>{show ? v2 : '?'}</text>
    </svg>
  )
}

/* ---------- 3. HÌNH TRÒN TÂM O, BÁN KÍNH, ĐƯỜNG KÍNH ---------- */
export function CircleGeoSvg({ p, lineArt }) {
  const stroke = '#000000'
  const cx = 92, cy = 84, r = 62
  const mx = cx + r * Math.cos(-Math.PI / 4)
  const my = cy + r * Math.sin(-Math.PI / 4)
  return (
    <svg viewBox="0 0 184 168" className="h-full w-full" aria-label="Hình tròn tâm O">
      <circle cx={cx} cy={cy} r={r} fill={lineArt ? '#fff' : '#f0f9ff'} stroke={stroke} strokeWidth="2.4" />
      {p.showDiameter !== false && (
        <g>
          <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2.2" />
          <circle cx={cx - r} cy={cy} r="3.2" fill={stroke} />
          <circle cx={cx + r} cy={cy} r="3.2" fill={stroke} />
          {p.showLabels !== false && (
            <>
              <text x={cx - r - 12} y={cy + 4} fontSize="13" fontWeight="800" fill={stroke}>A</text>
              <text x={cx + r + 8} y={cy + 4} fontSize="13" fontWeight="800" fill={stroke}>B</text>
            </>
          )}
        </g>
      )}
      {p.showRadius !== false && (
        <g>
          <line x1={cx} y1={cy} x2={mx} y2={my} stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="2.2" />
          <circle cx={mx} cy={my} r="3.2" fill={stroke} />
          {p.showLabels !== false && <text x={mx + 6} y={my - 4} fontSize="13" fontWeight="800" fill={stroke}>M</text>}
          {p.radiusVal && (
            <text x={(cx + mx) / 2 - 12} y={(cy + my) / 2 - 6} fontSize="11.5" fontWeight="800" fill={lineArt ? '#000' : '#dc2626'}>{p.radiusVal}</text>
          )}
        </g>
      )}
      <circle cx={cx} cy={cy} r="3.8" fill={stroke} />
      {p.showLabels !== false && <text x={cx - 4} y={cy + 16} textAnchor="middle" fontSize="13" fontWeight="800" fill={stroke}>O</text>}
    </svg>
  )
}

/* ---------- 4. GÓC VUÔNG / KHÔNG VUÔNG & Ê KE ---------- */
export function AngleGeoSvg({ p, lineArt }) {
  const stroke = '#000000'
  const type = p.angleType || 'right' // 'right' | 'acute' | 'obtuse'
  const vx = 52, vy = 112
  const len = 82
  const deg = type === 'right' ? 90 : type === 'acute' ? 56 : 124
  const rad = (-deg * Math.PI) / 180
  const x2 = vx + len * Math.cos(rad), y2 = vy + len * Math.sin(rad)

  return (
    <svg viewBox="0 0 184 140" className="h-full w-full" aria-label="Góc và Ê ke">
      {/* Ê ke đặt kiểm tra góc */}
      {p.showSetSquare && (
        <g opacity={lineArt ? 0.9 : 0.78}>
          <polygon
            points={`${vx},${vy} ${vx + 72},${vy} ${vx},${vy - 52}`}
            fill={lineArt ? 'none' : '#fde68a'}
            stroke={lineArt ? '#000' : '#b45309'}
            strokeWidth="1.8"
            strokeDasharray={lineArt ? '4 2' : 'none'}
          />
          <polygon
            points={`${vx + 10},${vy - 10} ${vx + 44},${vy - 10} ${vx + 10},${vy - 34}`}
            fill="#fff"
            stroke={lineArt ? '#000' : '#b45309'}
            strokeWidth="1.2"
          />
        </g>
      )}
      {/* Hai cạnh góc */}
      <line x1={vx} y1={vy} x2={vx + len + 18} y2={vy} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
      <line x1={vx} y1={vy} x2={x2} y2={y2} stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />
      {/* Kí hiệu góc vuông */}
      {type === 'right' ? (
        <path d={`M${vx} ${vy - 14} H${vx + 14} V${vy}`} fill="none" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="2" />
      ) : (
        <path d={`M${vx + 18} ${vy} A18,18 0 0,0 ${vx + 18 * Math.cos(rad)} ${vy + 18 * Math.sin(rad)}`} fill="none" stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="1.8" />
      )}
      <circle cx={vx} cy={vy} r="3.5" fill={stroke} />
      <text x={vx - 12} y={vy + 14} fontSize="13" fontWeight="800" fill={stroke}>{p.vertex || 'O'}</text>
      <text x={vx + len + 10} y={vy + 16} fontSize="12" fontWeight="800" fill={stroke}>B</text>
      <text x={x2 - 12} y={y2 - 2} fontSize="12" fontWeight="800" fill={stroke}>A</text>
    </svg>
  )
}

/* ---------- 5. LƯỚI Ô VUÔNG 1 cm² & HÌNH GHÉP CHỮ L / H ---------- */
export function AreaGridSvg({ p, lineArt, show }) {
  const shape = p.shape || 'L' // 'rect' | 'square' | 'L' | 'H'
  const cell = 24
  const padL = 28, padT = 20
  const cols = shape === 'square' ? 4 : shape === 'H' ? 5 : Math.max(3, Math.min(7, Number(p.w) || 5))
  const rows = shape === 'square' ? 4 : shape === 'H' ? 5 : Math.max(2, Math.min(5, Number(p.h) || 4))
  const cutW = Math.min(cols - 1, Math.max(1, Number(p.cutW) || 2))
  const cutH = Math.min(rows - 1, Math.max(1, Number(p.cutH) || 2))

  const isFilled = (r, c) => {
    if (shape === 'rect' || shape === 'square') return true
    if (shape === 'L') return !(r < cutH && c >= cols - cutW)
    if (shape === 'H') return c === 0 || c === cols - 1 || r === Math.floor(rows / 2)
    return true
  }

  let area = 0
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const filled = isFilled(r, c)
      if (filled) area++
      cells.push({ r, c, filled })
    }
  }
  const peri = shape === 'H' ? (rows * 2 + 2 + (cols - 2) * 2 + (rows - 1) * 2) : (cols + rows) * 2

  const W = padL + cols * cell + 34
  const H = padT + rows * cell + 34
  const stroke = '#000000'
  const fill = lineArt ? '#e2e8f0' : '#bae6fd'

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-label="Lưới ô vuông 1 cm²">
      {cells.map(({ r, c, filled }) => (
        <rect
          key={`${r}-${c}`}
          x={padL + c * cell} y={padT + r * cell}
          width={cell} height={cell}
          fill={filled ? fill : '#ffffff'}
          stroke={filled ? stroke : '#cbd5e1'}
          strokeWidth={filled ? 1.8 : 0.8}
        />
      ))}
      {/* Nhãn kích thước cạnh */}
      <text x={padL + (cols * cell) / 2} y={padT + rows * cell + 15} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{cols} cm</text>
      <text x={padL - 8} y={padT + (rows * cell) / 2 + 4} textAnchor="end" fontSize="11.5" fontWeight="800" fill={stroke}>{rows} cm</text>
      {shape === 'L' && (
        <text x={padL + ((cols - cutW) * cell) / 2} y={padT - 5} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>{cols - cutW} cm</text>
      )}
      <text x={W - 4} y={13} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#475569">1 ô = 1 cm²</text>
      {show && (
        <text x={padL + (cols * cell) / 2} y={H - 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#e11d48">
          S = {area} cm² · P = {peri} cm
        </text>
      )}
    </svg>
  )
}

/* ---------- 6. TRUNG ĐIỂM ĐOẠN THẲNG & KHỐI 3D (NÉT ĐỨT CẠNH KHUẤT) ---------- */
export function Geo3dMidSvg({ p, lineArt, show }) {
  const stroke = '#000000'
  const mode = p.mode || 'cube'
  if (mode === 'midpoint') {
    const segLen = Number(p.segLen) || 8
    return (
      <svg viewBox="0 0 230 92" className="h-full w-full" aria-label="Trung điểm đoạn thẳng">
        <line x1="24" y1="46" x2="206" y2="46" stroke={stroke} strokeWidth="2.8" />
        <circle cx="24" cy="46" r="4" fill={stroke} />
        <circle cx="115" cy="46" r="4.5" fill={lineArt ? '#000' : '#dc2626'} />
        <circle cx="206" cy="46" r="4" fill={stroke} />
        {/* Dấu bằng nhau 2 bên */}
        <line x1="68" y1="39" x2="72" y2="53" stroke={stroke} strokeWidth="2" />
        <line x1="158" y1="39" x2="162" y2="53" stroke={stroke} strokeWidth="2" />
        <text x="24" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill={stroke}>A</text>
        <text x="115" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#dc2626'}>M</text>
        <text x="206" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill={stroke}>B</text>
        <text x="70" y="70" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={show ? '#e11d48' : '#475569'}>{show ? `${segLen / 2} cm` : '? cm'}</text>
        <text x="160" y="70" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{segLen / 2} cm</text>
        <text x="115" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">AB = {segLen} cm</text>
      </svg>
    )
  }

  // Khối lập phương & Khối hộp chữ nhật có cạnh khuất nét đứt
  const isCube = mode === 'cube'
  const w = isCube ? 72 : 104
  const h = isCube ? 72 : 62
  const dx = 28, dy = -22
  const x = isCube ? 56 : 40
  const y = 48
  return (
    <svg viewBox="0 0 210 135" className="h-full w-full" aria-label={isCube ? 'Khối lập phương' : 'Khối hộp chữ nhật'}>
      {/* Mặt sau & cạnh khuất (nét đứt) */}
      <line x1={x + dx} y1={y + dy} x2={x + dx} y2={y + h + dy} stroke={stroke} strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1={x + dx} y1={y + h + dy} x2={x + w + dx} y2={y + h + dy} stroke={stroke} strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1={x} y1={y + h} x2={x + dx} y2={y + h + dy} stroke={stroke} strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Mặt trên & mặt phải */}
      <polygon points={`${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}`} fill={lineArt ? 'none' : '#dbeafe'} stroke={stroke} strokeWidth="2.2" />
      <polygon points={`${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`} fill={lineArt ? 'none' : '#bfdbfe'} stroke={stroke} strokeWidth="2.2" />
      {/* Mặt trước */}
      <rect x={x} y={y} width={w} height={h} fill={lineArt ? 'none' : '#eff6ff'} stroke={stroke} strokeWidth="2.2" />
      {/* Nhãn kích thước */}
      <text x={x + w / 2} y={y + h + 15} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{p.len || '4 cm'}</text>
      {!isCube && (
        <>
          <text x={x - 6} y={y + h / 2 + 4} textAnchor="end" fontSize="11" fontWeight="800" fill={stroke}>{p.h || '3 cm'}</text>
          <text x={x + w + dx / 2 + 16} y={y + h + dy / 2 + 10} fontSize="11" fontWeight="800" fill={stroke}>{p.w || '5 cm'}</text>
        </>
      )}
    </svg>
  )
}

/* ---------- 7. ĐO LƯỜNG LỚP 3: THƯỚC mm, CÂN ĐỒNG HỒ g, CA ĐONG ml, NHIỆT KẾ °C ---------- */
export function Measure3Svg({ p, lineArt, show }) {
  const mode = p.mode || 'rulerMm'
  const stroke = '#000000'

  if (mode === 'rulerMm') {
    const mm = Math.max(10, Math.min(80, Number(p.mm) || 45))
    const maxCm = 8
    const pxPerMm = 2.6
    const x0 = 16
    return (
      <svg viewBox="0 0 245 104" className="h-full w-full" aria-label={`Thước kẻ ${mm} mm`}>
        {/* Vật đo (băng giấy / bút chì) */}
        <rect x={x0} y="16" width={mm * pxPerMm} height="16" rx="3" fill={lineArt ? '#fff' : '#fde68a'} stroke={stroke} strokeWidth="2" />
        <line x1={x0 + mm * pxPerMm} y1="32" x2={x0 + mm * pxPerMm} y2="48" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Thân thước */}
        <rect x="8" y="48" width={maxCm * 10 * pxPerMm + 20} height="34" rx="4" fill={lineArt ? '#fff' : '#e0f2fe'} stroke={stroke} strokeWidth="2" />
        {Array.from({ length: maxCm * 10 + 1 }).map((_, k) => {
          const tx = x0 + k * pxPerMm
          const isCm = k % 10 === 0
          const isHalf = k % 5 === 0
          const len = isCm ? 15 : isHalf ? 11 : 7
          return (
            <g key={k}>
              <line x1={tx} y1="48" x2={tx} y2={48 + len} stroke={stroke} strokeWidth={isCm ? 1.8 : 0.9} />
              {isCm && <text x={tx} y="75" textAnchor="middle" fontSize="10" fontWeight="800" fill={stroke}>{k / 10}</text>}
            </g>
          )
        })}
        <text x="234" y="75" textAnchor="end" fontSize="9.5" fontWeight="800" fill={stroke}>cm</text>
        <text x="122" y="98" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={show ? '#e11d48' : stroke}>
          Độ dài: {show ? `${mm} mm` : '……… mm'}
        </text>
      </svg>
    )
  }

  if (mode === 'dialScale') {
    const grams = Math.max(0, Math.min(1000, Number(p.grams) || 350))
    const deg = (grams / 1000) * 360
    return (
      <svg viewBox="0 0 180 155" className="h-full w-full" aria-label={`Cân đồng hồ ${grams} g`}>
        {/* Đĩa cân trên */}
        <path d="M46 24h88l-8 10H54z" fill={lineArt ? '#fff' : '#fde68a'} stroke={stroke} strokeWidth="2" />
        <rect x="84" y="34" width="12" height="10" fill="#94a3b8" stroke={stroke} strokeWidth="1.6" />
        {/* Thân cân */}
        <circle cx="90" cy="92" r="48" fill={lineArt ? '#fff' : '#e0f2fe'} stroke={stroke} strokeWidth="2.4" />
        <circle cx="90" cy="92" r="42" fill="#fff" stroke={stroke} strokeWidth="1.2" />
        {Array.from({ length: 20 }).map((_, i) => {
          const a = (i * 18 - 90) * (Math.PI / 180)
          const big = i % 2 === 0
          const r1 = big ? 32 : 36
          return (
            <g key={i}>
              <line x1={90 + r1 * Math.cos(a)} y1={92 + r1 * Math.sin(a)} x2={90 + 40 * Math.cos(a)} y2={92 + 40 * Math.sin(a)} stroke={stroke} strokeWidth={big ? 1.8 : 1} />
              {big && i < 20 && (
                <text x={90 + 25 * Math.cos(a)} y={92 + 25 * Math.sin(a) + 3} textAnchor="middle" fontSize="7.5" fontWeight="800" fill={stroke}>
                  {i === 0 ? '0' : `${i * 50}`}
                </text>
              )}
            </g>
          )
        })}
        <text x="90" y="109" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#475569">gam (g)</text>
        <line x1="90" y1="92" x2="90" y2="56" stroke={lineArt ? '#000' : '#dc2626'} strokeWidth="2.8" strokeLinecap="round" transform={`rotate(${deg} 90 92)`} />
        <circle cx="90" cy="92" r="4" fill={stroke} />
        <text x="90" y="151" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={show ? '#e11d48' : stroke}>
          {show ? `${grams} g` : '……… g'}
        </text>
      </svg>
    )
  }

  if (mode === 'beakerMl') {
    const ml = Math.max(0, Math.min(1000, Number(p.ml) || 600))
    const fillH = (ml / 1000) * 90
    return (
      <svg viewBox="0 0 180 150" className="h-full w-full" aria-label={`Ca đong ${ml} ml`}>
        {/* Nước */}
        <rect x="48" y={120 - fillH} width="84" height={fillH} fill={lineArt ? '#e2e8f0' : '#7dd3fc'} />
        {/* Thành ca đong */}
        <path d="M44 20 L48 120 L132 120 L136 20" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M134 38 C154 38 154 96 132 96" fill="none" stroke={stroke} strokeWidth="2.5" />
        {[200, 400, 600, 800, 1000].map((v) => {
          const y = 120 - (v / 1000) * 90
          return (
            <g key={v}>
              <line x1="48" y1={y} x2="66" y2={y} stroke={stroke} strokeWidth="1.6" />
              <text x="70" y={y + 3.5} fontSize="9.5" fontWeight="800" fill={stroke}>{v} ml</text>
            </g>
          )
        })}
        <text x="90" y="142" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={show ? '#e11d48' : stroke}>
          {show ? `${ml} ml` : '……… ml'}
        </text>
      </svg>
    )
  }

  // thermometer (°C)
  const temp = Math.max(0, Math.min(50, Number(p.temp) || 32))
  const barH = (temp / 50) * 86
  return (
    <svg viewBox="0 0 150 155" className="h-full w-full" aria-label={`Nhiệt kế ${temp} độ C`}>
      <rect x="52" y="12" width="18" height="100" rx="9" fill="#fff" stroke={stroke} strokeWidth="2.2" />
      <circle cx="61" cy="118" r="14" fill={lineArt ? '#000' : '#ef4444'} stroke={stroke} strokeWidth="2.2" />
      <rect x="57" y={108 - barH} width="8" height={barH + 8} fill={lineArt ? '#000' : '#ef4444'} />
      {[0, 10, 20, 30, 40, 50].map((t) => {
        const y = 106 - (t / 50) * 86
        return (
          <g key={t}>
            <line x1="70" y1={y} x2="80" y2={y} stroke={stroke} strokeWidth="1.6" />
            <text x="84" y={y + 3.5} fontSize="10" fontWeight="800" fill={stroke}>{t}°C</text>
          </g>
        )
      })}
      <text x="75" y="148" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={show ? '#e11d48' : stroke}>
        {show ? `${temp}°C` : '……°C'}
      </text>
    </svg>
  )
}

/* ---------- 8. TỜ LỊCH THÁNG (7 CỘT T2 – CN TỰ ĐỘNG) ---------- */
export function CalendarSvg({ p, lineArt }) {
  const month = Math.max(1, Math.min(12, Number(p.month) || 10))
  const year = Math.max(2020, Math.min(2035, Number(p.year) || 2026))
  const highlight = Number(p.highlightDay) || 0

  const firstDay = new Date(year, month - 1, 1).getDay() // 0=CN, 1=T2..6=T7
  const offset = (firstDay + 6) % 7 // 0=T2..6=CN
  const daysInMonth = new Date(year, month, 0).getDate()
  const cells = []
  for (let i = 0; i < offset; i++) cells.push('')
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push('')

  const headers = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border-2 border-slate-900 bg-white text-[10px]">
      <div
        className="border-b-2 border-slate-900 py-1 text-center font-head text-[11px] font-extrabold uppercase"
        style={{ background: lineArt ? '#ffffff' : 'var(--band)', color: lineArt ? '#000000' : 'var(--accent)' }}
      >
        Tháng {month} / {year}
      </div>
      <div className="grid flex-1 grid-cols-7 text-center">
        {headers.map((h, i) => (
          <div
            key={h}
            className="flex items-center justify-center border-b border-r border-slate-300 font-extrabold last:border-r-0"
            style={{ background: lineArt ? '#ffffff' : '#f8fafc', color: i === 6 && !lineArt ? '#dc2626' : '#0f172a' }}
          >
            {h}
          </div>
        ))}
        {cells.map((d, idx) => {
          const isSun = idx % 7 === 6
          const isHi = d && d === highlight
          return (
            <div
              key={idx}
              className="flex items-center justify-center border-b border-r border-slate-200 font-bold"
              style={{
                background: isHi ? (lineArt ? '#e2e8f0' : '#fef08a') : '#ffffff',
                color: isSun && !lineArt ? '#dc2626' : '#0f172a',
              }}
            >
              {d ? (
                <span className={isHi ? 'rounded-full border border-slate-900 px-1 font-extrabold' : ''}>{d}</span>
              ) : ''}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- 9. THẺ TIỀN VIỆT NAM (1 000 đ – 500 000 đ) ---------- */
export const VN_DENOMS = [
  { v: 1000, label: '1 000 đ', bg: '#fef3c7', border: '#92400e', text: '#78350f' },
  { v: 2000, label: '2 000 đ', bg: '#f1f5f9', border: '#475569', text: '#1e293b' },
  { v: 5000, label: '5 000 đ', bg: '#dbeafe', border: '#1d4ed8', text: '#1e3a8a' },
  { v: 10000, label: '10 000 đ', bg: '#fef9c3', border: '#a16207', text: '#713f12' },
  { v: 20000, label: '20 000 đ', bg: '#e0f2fe', border: '#0369a1', text: '#0c4a6e' },
  { v: 50000, label: '50 000 đ', bg: '#fce7f3', border: '#be185d', text: '#831843' },
  { v: 100000, label: '100 000 đ', bg: '#dcfce7', border: '#15803d', text: '#14532d' },
  { v: 200000, label: '200 000 đ', bg: '#ffedd5', border: '#c2410c', text: '#7c2d12' },
  { v: 500000, label: '500 000 đ', bg: '#cffafe', border: '#0e7490', text: '#164e63' },
]

export function VnMoneySvg({ p, lineArt, show }) {
  const bills = Array.isArray(p.bills) && p.bills.length ? p.bills : [50000, 20000, 5000]
  const total = bills.reduce((s, v) => s + Number(v || 0), 0)
  const fmtMoney = (n) => `${n.toLocaleString('vi-VN').replace(/\./g, ' ')} đ`

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {bills.map((v, idx) => {
          const d = VN_DENOMS.find((x) => x.v === Number(v)) || VN_DENOMS[0]
          const bg = lineArt ? '#ffffff' : d.bg
          const bd = lineArt ? '#000000' : d.border
          const tx = lineArt ? '#000000' : d.text
          return (
            <svg key={idx} viewBox="0 0 116 58" className="h-[46px] w-[92px]" aria-label={`Tờ tiền ${d.label}`}>
              <rect x="2" y="2" width="112" height="54" rx="5" fill={bg} stroke={bd} strokeWidth="2.2" />
              <rect x="6" y="6" width="104" height="46" rx="3" fill="none" stroke={bd} strokeWidth="1" strokeDasharray="3 2" />
              <circle cx="24" cy="29" r="11" fill="#ffffff" stroke={bd} strokeWidth="1.2" />
              <text x="24" y="33" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={tx}>VN</text>
              <text x="72" y="34" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={tx}>{d.label}</text>
              <text x="72" y="46" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={tx}>NGÂN HÀNG NHÀ NƯỚC VN</text>
            </svg>
          )
        })}
      </div>
      <div className="text-[11px] font-extrabold text-slate-900">
        Tổng số tiền: <span className={show ? 'ans' : ''}>{show ? fmtMoney(total) : '………………… đ'}</span>
      </div>
    </div>
  )
}

/* ---------- TRÌNH CHỈNH THÔNG SỐ CHO CÁC CÔNG CỤ SVG TOÁN 3 ---------- */
export function Grade3ParamEditor({ vizType, params, set }) {
  if (vizType === 'fraction') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[['circle', 'Hình tròn'], ['square', 'Hình vuông'], ['rect', 'Hình CN'], ['hex', 'Lục giác']].map(([k, lb]) => (
            <button key={k} type="button" onClick={() => set({ shape: k })}
              className={`cursor-pointer rounded border py-1 text-[11px] font-bold ${params.shape === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>
              {lb}
            </button>
          ))}
        </div>
        <label className="text-xs font-bold">Chia đều thành {params.parts || 4} phần (1/{params.parts || 4})
          <input type="range" min={2} max={9} value={params.parts || 4} onChange={(e) => set({ parts: Number(e.target.value) })} className="w-full accent-amber-500" />
        </label>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold">
          <input type="checkbox" checked={params.hideAnswer !== false} onChange={(e) => set({ hideAnswer: e.target.checked })} /> Ẩn phân số thành ? (HS điền)
        </label>
      </div>
    )
  }
  if (vizType === 'flowCalc') {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {[['chain', 'Chuỗi liên hoàn'], ['triangle', 'Tam giác tích']].map(([k, lb]) => (
            <button key={k} type="button" onClick={() => set({ mode: k })}
              className={`flex-1 cursor-pointer rounded border py-1 text-[11px] font-bold ${params.mode === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>
              {lb}
            </button>
          ))}
        </div>
        {params.mode === 'triangle' ? (
          <>
            <div className="grid grid-cols-3 gap-1">
              <label className="text-[10px] font-bold">Tích<input type="number" value={params.top ?? 42} onChange={(e) => set({ top: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
              <label className="text-[10px] font-bold">Thừa số 1<input type="number" value={params.left ?? 6} onChange={(e) => set({ left: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
              <label className="text-[10px] font-bold">Thừa số 2<input type="number" value={params.right ?? 7} onChange={(e) => set({ right: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
            </div>
            <div className="flex gap-1">
              {[['top', 'Ẩn Tích'], ['left', 'Ẩn Trái'], ['right', 'Ẩn Phải']].map(([k, lb]) => (
                <button key={k} type="button" onClick={() => set({ hide: k })} className={`flex-1 cursor-pointer rounded border py-0.5 text-[10px] font-bold ${params.hide === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{lb}</button>
              ))}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-3 gap-1">
            <label className="text-[10px] font-bold">Số đầu<input type="number" value={params.start ?? 12} onChange={(e) => set({ start: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
            <label className="text-[10px] font-bold">Bước 1<input value={params.op1 ?? '× 4'} onChange={(e) => set({ op1: e.target.value })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
            <label className="text-[10px] font-bold">Bước 2<input value={params.op2 ?? ': 6'} onChange={(e) => set({ op2: e.target.value })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          </div>
        )}
      </div>
    )
  }
  if (vizType === 'circleGeo') {
    return (
      <div className="flex flex-col gap-1.5">
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={params.showDiameter !== false} onChange={(e) => set({ showDiameter: e.target.checked })} /> Vẽ đường kính AB</label>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={params.showRadius !== false} onChange={(e) => set({ showRadius: e.target.checked })} /> Vẽ bán kính OM</label>
        <label className="text-xs font-bold">Nhãn bán kính<input value={params.radiusVal ?? '3 cm'} onChange={(e) => set({ radiusVal: e.target.value })} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1" /></label>
      </div>
    )
  }
  if (vizType === 'angleGeo') {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {[['right', 'Góc vuông'], ['acute', 'Góc nhọn'], ['obtuse', 'Góc tù']].map(([k, lb]) => (
            <button key={k} type="button" onClick={() => set({ angleType: k })} className={`flex-1 cursor-pointer rounded border py-1 text-[11px] font-bold ${params.angleType === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{lb}</button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={!!params.showSetSquare} onChange={(e) => set({ showSetSquare: e.target.checked })} /> Đặt ê ke kiểm tra góc</label>
      </div>
    )
  }
  if (vizType === 'areaGrid') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[['rect', 'Hình CN'], ['square', 'Hình vuông'], ['L', 'Hình chữ L'], ['H', 'Hình chữ H']].map(([k, lb]) => (
            <button key={k} type="button" onClick={() => set({ shape: k })} className={`cursor-pointer rounded border py-1 text-[11px] font-bold ${params.shape === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{lb}</button>
          ))}
        </div>
        {(params.shape === 'rect' || params.shape === 'L') && (
          <div className="grid grid-cols-2 gap-1.5">
            <label className="text-[11px] font-bold">Rộng (cm)<input type="number" min={3} max={7} value={params.w ?? 5} onChange={(e) => set({ w: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1.5 py-0.5" /></label>
            <label className="text-[11px] font-bold">Cao (cm)<input type="number" min={2} max={5} value={params.h ?? 4} onChange={(e) => set({ h: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1.5 py-0.5" /></label>
          </div>
        )}
      </div>
    )
  }
  if (vizType === 'geo3dMid') {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1">
          {[['midpoint', 'Trung điểm'], ['cube', 'Lập phương'], ['box', 'Hộp CN']].map(([k, lb]) => (
            <button key={k} type="button" onClick={() => set({ mode: k })} className={`flex-1 cursor-pointer rounded border py-1 text-[11px] font-bold ${params.mode === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{lb}</button>
          ))}
        </div>
        {params.mode === 'midpoint' ? (
          <label className="text-xs font-bold">Độ dài AB (cm)<input type="number" min={2} max={40} step={2} value={params.segLen ?? 8} onChange={(e) => set({ segLen: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1" /></label>
        ) : (
          <label className="text-xs font-bold">Nhãn cạnh<input value={params.len ?? '4 cm'} onChange={(e) => set({ len: e.target.value })} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1" /></label>
        )}
      </div>
    )
  }
  if (vizType === 'measure3') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[['rulerMm', 'Thước mm'], ['dialScale', 'Cân đồng hồ g'], ['beakerMl', 'Ca đong ml'], ['thermometer', 'Nhiệt kế °C']].map(([k, lb]) => (
            <button key={k} type="button" onClick={() => set({ mode: k })} className={`cursor-pointer rounded border py-1 text-[11px] font-bold ${params.mode === k ? 'border-amber-500 bg-amber-100' : 'border-slate-200'}`}>{lb}</button>
          ))}
        </div>
        {params.mode === 'rulerMm' && (
          <label className="text-xs font-bold">Độ dài ({params.mm ?? 45} mm)<input type="range" min={10} max={80} value={params.mm ?? 45} onChange={(e) => set({ mm: Number(e.target.value) })} className="w-full accent-amber-500" /></label>
        )}
        {params.mode === 'dialScale' && (
          <label className="text-xs font-bold">Khối lượng ({params.grams ?? 350} g)<input type="range" min={50} max={950} step={50} value={params.grams ?? 350} onChange={(e) => set({ grams: Number(e.target.value) })} className="w-full accent-amber-500" /></label>
        )}
        {params.mode === 'beakerMl' && (
          <label className="text-xs font-bold">Dung tích ({params.ml ?? 600} ml)<input type="range" min={100} max={1000} step={50} value={params.ml ?? 600} onChange={(e) => set({ ml: Number(e.target.value) })} className="w-full accent-amber-500" /></label>
        )}
        {params.mode === 'thermometer' && (
          <label className="text-xs font-bold">Nhiệt độ ({params.temp ?? 32}°C)<input type="range" min={0} max={50} value={params.temp ?? 32} onChange={(e) => set({ temp: Number(e.target.value) })} className="w-full accent-amber-500" /></label>
        )}
      </div>
    )
  }
  if (vizType === 'calendar') {
    return (
      <div className="grid grid-cols-3 gap-1.5">
        <label className="text-[11px] font-bold">Tháng<input type="number" min={1} max={12} value={params.month ?? 10} onChange={(e) => set({ month: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1.5 py-1" /></label>
        <label className="text-[11px] font-bold">Năm<input type="number" min={2020} max={2035} value={params.year ?? 2026} onChange={(e) => set({ year: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1.5 py-1" /></label>
        <label className="text-[11px] font-bold">Đánh dấu<input type="number" min={0} max={31} value={params.highlightDay ?? 20} onChange={(e) => set({ highlightDay: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1.5 py-1" /></label>
      </div>
    )
  }
  // vnMoney
  const bills = Array.isArray(params.bills) ? params.bills : [50000, 20000, 5000]
  return (
    <div className="flex flex-col gap-1.5">
      <div className="text-[11px] font-bold text-slate-600">Bấm thêm tờ tiền (tối đa 5 tờ):</div>
      <div className="grid grid-cols-3 gap-1">
        {VN_DENOMS.map((d) => (
          <button key={d.v} type="button" onClick={() => set({ bills: [...bills.slice(0, 4), d.v] })}
            className="cursor-pointer rounded border border-slate-200 bg-slate-50 py-0.5 text-[10px] font-bold hover:bg-amber-50">
            +{d.label}
          </button>
        ))}
      </div>
      {bills.length > 0 && (
        <button type="button" onClick={() => set({ bills: bills.slice(0, -1) })} className="cursor-pointer rounded border border-rose-200 bg-rose-50 py-1 text-[11px] font-bold text-rose-700">
          Xóa tờ cuối ({bills.length} tờ)
        </button>
      )}
    </div>
  )
}
