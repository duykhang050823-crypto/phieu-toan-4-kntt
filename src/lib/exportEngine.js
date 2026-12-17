import { toPng } from 'html-to-image'

const waitNextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

// Khóa màu nền & màu chữ chuẩn rgb()/rgba() tường minh trước khi chụp PNG
// để 100% nền màu (.badge, .foot-card, .title-band, bảng...) không bao giờ mất nền khi vẽ canvas
function snapshotAndLockColors(root) {
  const restored = []
  const targets = root.querySelectorAll('.badge, .foot-card, .title-band, .box-given, .group-oval, .block-shell.has-custom-bg, .block-shell.has-custom-border, .canvas-box > div, header, th, td')
  targets.forEach((node) => {
    const cs = window.getComputedStyle(node)
    const prevBg = node.style.backgroundColor
    const prevColor = node.style.color
    const bg = cs.backgroundColor
    const col = cs.color
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
      node.style.backgroundColor = bg
    }
    if (col) {
      node.style.color = col
    }
    restored.push([node, prevBg, prevColor])
  })
  return () => {
    restored.forEach(([node, prevBg, prevColor]) => {
      node.style.backgroundColor = prevBg
      node.style.color = prevColor
    })
  }
}

// Xuất ảnh PNG siêu nét (3x pixelRatio) theo đúng danh sách trang đã chọn để gửi Zalo phụ huynh
// Tự động bật trạng thái xuất sạch (.export-clean) để loại bỏ hoàn toàn viền khung thiết kế & nút phụ trợ
export async function exportPagesToPng(pageItems, lessonNo) {
  const normalized = (pageItems || [])
    .map((item, idx) => (item && item.el ? { el: item.el, pageNo: item.pageNo ?? idx + 1 } : { el: item, pageNo: idx + 1 }))
    .filter((item) => Boolean(item.el))
  if (!normalized.length) throw new Error('Không tìm thấy trang phiếu để xuất ảnh.')

  const filter = (node) =>
    !(node?.classList && node.classList.contains('no-print')) &&
    !(node?.getAttribute && node.getAttribute('data-html2canvas-ignore') === 'true')

  for (let i = 0; i < normalized.length; i++) {
    const { el, pageNo } = normalized[i]
    el.classList.add('export-clean')
    let restoreColors = null
    let dataUrl
    try {
      await waitNextFrame()
      restoreColors = snapshotAndLockColors(el)
      await waitNextFrame()
      dataUrl = await toPng(el, {
        pixelRatio: 3,
        backgroundColor: '#ffffff',
        filter,
        cacheBust: true,
      })
    } finally {
      restoreColors?.()
      el.classList.remove('export-clean')
    }
    const a = document.createElement('a')
    a.download = `phieu-toan-4-bai-${lessonNo}-trang-${pageNo}.png`
    a.href = dataUrl
    a.click()
    if (normalized.length > 1) await new Promise((r) => setTimeout(r, 250))
  }
}
