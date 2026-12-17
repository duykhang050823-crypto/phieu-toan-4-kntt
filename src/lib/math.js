// Bộ tính toán Toán 4 – KNTT (số có nhiều chữ số, đặt tính nhân/chia 2 chữ số, phân số chuẩn).

// Định dạng số chuẩn SGK Việt Nam (cách 3 chữ số: 125 400)
export function fmtVN(n) {
  if (n == null || n === '') return ''
  const s = String(n).replace(/\s+/g, '')
  if (!/^-?\d+$/.test(s)) return String(n)
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

// Tính biểu thức đơn giản an toàn (hỗ trợ số có khoảng trắng hàng nghìn như 12 500 + 3 400).
export function evalExpr(input) {
  if (input == null) return null
  let s = String(input)
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1*')
    .replace(/[×·]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/\p{L}+/gu, '')
    .replace(/,/g, '.')
  if (!/\d/.test(s) || !/^[\d\s+\-*/().]+$/.test(s)) return null
  try {
    const v = Function(`"use strict";return (${s})`)()
    return Number.isFinite(v) ? Math.round(v * 1e9) / 1e9 : null
  } catch {
    return null
  }
}

export const fmt = (n) => (n == null ? '' : String(n))

export function calcVertical(a, b, op) {
  const x = Number(String(a ?? '').replace(/\s+/g, ''))
  const y = Number(String(b ?? '').replace(/\s+/g, ''))
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null
  if (op === '×' || op === '*') return x * y
  return op === '−' || op === '-' ? x - y : x + y
}

// Đặt tính nhân với số có 1 hoặc 2 chữ số (hiện đủ 2 tích riêng lùi cột & tích chung)
export function computeLongMultiplication(aInput, bInput) {
  const a = Math.max(0, Math.abs(Math.floor(Number(String(aInput ?? '').replace(/\s+/g, '')) || 0)))
  const b = Math.max(0, Math.abs(Math.floor(Number(String(bInput ?? '').replace(/\s+/g, '')) || 0)))
  const product = a * b
  const bStr = String(b)
  const partials = []
  if (bStr.length >= 2) {
    for (let i = bStr.length - 1; i >= 0; i--) {
      const d = Number(bStr[i])
      const shift = bStr.length - 1 - i
      partials.push({ digit: d, text: String(a * d), shift })
    }
  }
  return {
    a,
    b,
    aStr: String(a),
    bStr,
    product,
    productStr: String(product),
    partials,
  }
}

// Dịch tất cả số trong một chuỗi đi d đơn vị.
export const shiftNumbers = (str, d) =>
  typeof str === 'string' ? str.replace(/\d+/g, (m) => String(Math.max(0, Number(m) + d))) : str

export function minNumber(str) {
  const m = typeof str === 'string' ? str.match(/\d+/g) : null
  return m ? Math.min(...m.map(Number)) : Infinity
}

export const hasCarryAdd = (a, b) => {
  let c = 0
  while (a > 0 || b > 0) {
    if ((a % 10) + (b % 10) + c >= 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}
export const hasBorrow = (a, b) => {
  while (b > 0) {
    if (a % 10 < b % 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}

// Đặt tính chia cột dọc chuẩn Tiểu học VN (hỗ trợ số bị chia đến lớp triệu & số chia 1–2 chữ số)
export function computeLongDivision(dividendInput, divisorInput) {
  const dividend = Math.max(10, Math.min(99999999, Math.abs(Math.floor(Number(String(dividendInput ?? '').replace(/\s+/g, '')) || 0))))
  const divisor = Math.max(1, Math.min(999, Math.abs(Math.floor(Number(String(divisorInput ?? '').replace(/\s+/g, '')) || 2))))
  const digits = String(dividend).split('')
  const n = digits.length

  // Tìm cụm chữ số đầu tiên >= divisor
  let idx = 0
  let cur = Number(digits[0])
  while (cur < divisor && idx + 1 < n) {
    idx++
    cur = cur * 10 + Number(digits[idx])
  }

  let quotient = ''
  const rows = []

  while (idx < n) {
    const qDigit = Math.floor(cur / divisor)
    const rem = cur % divisor
    quotient += String(qDigit)
    if (idx + 1 < n) {
      const nextDigit = digits[idx + 1]
      rows.push({
        colEnd: idx + 1,
        text: `${rem}${nextDigit}`,
        isFinal: false,
      })
      cur = rem * 10 + Number(nextDigit)
    } else {
      rows.push({
        colEnd: idx,
        text: String(rem),
        isFinal: true,
      })
    }
    idx++
  }

  return {
    dividend,
    divisor,
    digits,
    quotient: quotient || '0',
    remainder: dividend % divisor,
    rows,
  }
}

// Tính giá trị biểu thức số Toán 4 (hỗ trợ ngoặc, nhân/chia trước cộng/trừ, số cách nghìn)
export function evalExpressionStep(input) {
  if (!input || typeof input !== 'string') return { step1: '', finalVal: '' }
  const clean = input.trim().replace(/\s+/g, ' ')
  const compact = clean
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
  const finalNum = evalExpr(compact)
  if (finalNum == null) return { step1: '', finalVal: '' }

  const fmtVal = (v) => (Number.isInteger(v) ? (Math.abs(v) >= 10000 ? fmtVN(v) : String(v)) : String(v))
  let step1 = ''

  const parenRe = /\(([^()]+)\)/
  const pm = compact.match(parenRe)
  if (pm) {
    const inner = evalExpr(pm[1])
    if (inner != null) {
      step1 = compact.replace(parenRe, String(inner)).replace(/\s+/g, ' ').trim()
    }
  } else {
    const mulDivRe = /(\d+(?:\.\d+)?)\s*([×*÷:])\s*(\d+(?:\.\d+)?)/
    const addSubRe = /(\d+(?:\.\d+)?)\s*([+−–\-])\s*(\d+(?:\.\d+)?)/
    const hasAddSub = addSubRe.test(compact)
    const mdm = compact.match(mulDivRe)
    if (mdm && hasAddSub) {
      const subVal = evalExpr(mdm[0])
      if (subVal != null) step1 = compact.replace(mulDivRe, String(subVal)).replace(/\s+/g, ' ').trim()
    } else {
      const firstOpRe = /(\d+(?:\.\d+)?)\s*([×*÷:+−–\-])\s*(\d+(?:\.\d+)?)/
      const fm = compact.match(firstOpRe)
      if (fm) {
        const subVal = evalExpr(fm[0])
        if (subVal != null) {
          const cand = compact.replace(firstOpRe, String(subVal)).replace(/\s+/g, ' ').trim()
          if (cand !== String(finalNum)) step1 = cand
        }
      }
    }
  }

  if (step1 === String(finalNum) || step1 === fmtVal(finalNum)) step1 = ''
  return { step1, finalVal: fmtVal(finalNum) }
}

/* ============================================================================
 * BỘ TÍNH TOÁN PHÂN SỐ CHUẨN TOÁN 4 (Rút gọn, Quy đồng, So sánh, + − × :)
 * ============================================================================ */
export function gcd(a, b) {
  let x = Math.abs(Math.floor(Number(a) || 0))
  let y = Math.abs(Math.floor(Number(b) || 0))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

export function lcm(a, b) {
  const x = Math.abs(Math.floor(Number(a) || 1))
  const y = Math.abs(Math.floor(Number(b) || 1))
  return (x * y) / gcd(x, y)
}

export function simplifyFraction(num, den = 1) {
  const n = Math.floor(Number(num) || 0)
  const d = Math.max(1, Math.floor(Number(den) || 1))
  if (n === 0) return { n: 0, d: 1 }
  const g = gcd(n, d)
  return { n: n / g, d: d / g }
}

export function compareFractions(n1, d1, n2, d2) {
  const left = Number(n1) * Number(d2)
  const right = Number(n2) * Number(d1)
  if (left > right) return '>'
  if (left < right) return '<'
  return '='
}

export function calcFractionOp(f1, op, f2) {
  const n1 = Number(f1?.n ?? f1 ?? 0)
  const d1 = Math.max(1, Number(f1?.d ?? 1))
  const n2 = Number(f2?.n ?? f2 ?? 0)
  const d2 = Math.max(1, Number(f2?.d ?? 1))

  let rawN = 0
  let rawD = 1
  if (op === '+') {
    const mc = lcm(d1, d2)
    rawN = n1 * (mc / d1) + n2 * (mc / d2)
    rawD = mc
  } else if (op === '−' || op === '-') {
    const mc = lcm(d1, d2)
    rawN = n1 * (mc / d1) - n2 * (mc / d2)
    rawD = mc
  } else if (op === '×' || op === '*') {
    rawN = n1 * n2
    rawD = d1 * d2
  } else if (op === ':' || op === '÷' || op === '/') {
    rawN = n1 * d2
    rawD = d1 * Math.max(1, n2)
  }

  const simp = simplifyFraction(rawN, rawD)
  return {
    raw: { n: rawN, d: rawD },
    ans: simp,
    isWhole: simp.d === 1,
  }
}

/* ============================================================================
 * ĐỌC SỐ TIẾNG VIỆT CHUẨN SGK ĐẾN LỚP TRIỆU (0 – 999 999 999)
 * ============================================================================ */
const DIGITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']

function readTriple(num, full) {
  const tr = Math.floor(num / 100)
  const ch = Math.floor((num % 100) / 10)
  const dv = num % 10
  const out = []
  if (full || tr > 0) out.push(`${DIGITS_VI[tr]} trăm`)
  if (ch > 1) {
    out.push(`${DIGITS_VI[ch]} mươi`)
    if (dv === 1) out.push('mốt')
    else if (dv === 5) out.push('lăm')
    else if (dv > 0) out.push(DIGITS_VI[dv])
  } else if (ch === 1) {
    out.push('mười')
    if (dv === 5) out.push('lăm')
    else if (dv > 0) out.push(DIGITS_VI[dv])
  } else {
    if ((full || tr > 0) && dv > 0) out.push('linh')
    if (dv > 0) out.push(DIGITS_VI[dv])
  }
  return out.join(' ')
}

export function readNumberVi(input) {
  const n = Math.abs(Math.floor(Number(String(input ?? '').replace(/\s+/g, '')) || 0))
  if (n === 0) return 'Không'
  if (n === 1000000000) return 'Một tỉ'
  const millions = Math.floor(n / 1000000)
  const thousands = Math.floor((n % 1000000) / 1000)
  const units = n % 1000
  const parts = []
  if (millions > 0) parts.push(`${readTriple(millions, false)} triệu`)
  if (thousands > 0) parts.push(`${readTriple(thousands, millions > 0)} nghìn`)
  if (units > 0) parts.push(readTriple(units, millions > 0 || thousands > 0))
  const s = parts.join(' ').trim()
  return s ? s[0].toUpperCase() + s.slice(1) : 'Không'
}

export function toRomanCentury(year) {
  const c = Math.ceil(Math.max(1, Number(year) || 2024) / 100)
  const vals = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ]
  let rem = c, out = ''
  for (const [v, sym] of vals) {
    while (rem >= v) { out += sym; rem -= v }
  }
  return out
}
