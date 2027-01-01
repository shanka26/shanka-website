// Drawn example screens, one per service. Generic on purpose: they show the
// type of work, not a particular client. Used as laptop textures, and as a
// plain <canvas> when WebGL is unavailable.
export const SCREEN_SIZE = { w: 1280, h: 800 }

const INK = '#1e1e1e'
const TEAL = '#005252'
const ACCENT = '#44bdbb'
const PAPER = '#f1f4f4'
const SOFT = '#d5dfdf'
const GREY = '#667070'

function kit(ctx) {
  const box = (x, y, w, h, color, r = 0) => {
    ctx.fillStyle = color
    ctx.beginPath()
    if (r && ctx.roundRect) ctx.roundRect(x, y, w, h, r)
    else ctx.rect(x, y, w, h)
    ctx.fill()
  }
  const text = (str, x, y, size, color, { weight = 500, align = 'left' } = {}) => {
    ctx.fillStyle = color
    ctx.font = `${weight} ${size}px Inter, Arial, sans-serif`
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.fillText(str, x, y)
  }
  const dot = (x, y, r, color) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const button = (str, x, y, w, h, bg, color, size = 24) => {
    box(x, y, w, h, bg, h / 2)
    text(str, x + w / 2, y + h / 2 + 1, size, color, { align: 'center' })
  }
  return { box, text, dot, button }
}

const DRAW = {
  landing(ctx, { w, h }) {
    const { box, text, dot, button } = kit(ctx)
    box(0, 0, w, h, TEAL)
    dot(w / 2, h + 260, 560, '#006a6a')
    dot(w / 2, h + 330, 480, '#0a8584')
    text('Your brand', 64, 64, 28, '#e0e0e0')
    text('One clear offer.', w / 2, 270, 116, '#ffffff', { align: 'center' })
    text('Everything a visitor needs, and nothing they don’t.', w / 2, 380, 32, '#cfe5e5', { align: 'center' })
    button('Get started', w / 2 - 150, 450, 300, 84, '#ffffff', TEAL, 32)
  },

  website(ctx, { w, h }) {
    const { box, text, dot, button } = kit(ctx)
    box(0, 0, w, h, PAPER)
    text('Your business', 56, 58, 30, INK)
    ;['Services', 'About', 'Visit'].forEach((s, i) => text(s, 780 + i * 120, 58, 22, GREY))
    button('Book', 1130, 32, 104, 52, TEAL, '#ffffff', 22)
    // A shopfront
    box(660, 120, 564, 400, '#bfe0df', 16)
    dot(1130, 200, 38, '#ffffff')
    box(740, 270, 404, 250, '#ffffff')
    for (let i = 0; i < 8; i++) box(720 + i * 55.5, 250, 55.5, 62, i % 2 ? '#ffffff' : TEAL)
    box(772, 344, 200, 128, SOFT)
    box(1010, 344, 98, 176, TEAL)
    dot(1026, 436, 6, '#ffffff')
    text('Good work,', 56, 220, 82, INK)
    text('close to home.', 56, 312, 82, INK)
    text('Open today until 6 pm', 58, 398, 26, GREY)
    button('Book a visit', 56, 440, 230, 70, TEAL, '#ffffff', 26)
    ;['What we do', 'Who we are', 'Find us'].forEach((s, i) => {
      const x = 56 + i * 396
      box(x, 570, 376, 260, '#ffffff', 14)
      text(s, x + 28, 620, 28, INK)
      box(x + 28, 660, 290, 12, SOFT, 6)
      box(x + 28, 688, 230, 12, SOFT, 6)
    })
  },

  store(ctx, { w, h }) {
    const { box, text, dot, button } = kit(ctx)
    box(0, 0, w, h, '#ffffff')
    text('Your store', 56, 58, 30, INK)
    ;['New', 'Best sellers', 'All'].forEach((s, i) => text(s, [640, 730, 900][i], 58, 22, GREY))
    button('Cart  2', 1094, 32, 130, 52, INK, '#ffffff', 22)
    const tints = ['#d3ecea', '#f6e3c5', '#e3e0f3', '#f5d9d3']
    const items = [['Mug', '$18'], ['Candle', '$24'], ['Print', '$32'], ['Bottle', '$28']]
    const shapes = [
      (x, y) => { box(x - 52, y - 46, 92, 104, TEAL, 12); ctx.strokeStyle = TEAL; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x + 44, y + 4, 26, -1.5, 1.5); ctx.stroke() },
      (x, y) => { box(x - 48, y - 26, 96, 88, '#c98a2d', 10); box(x - 3, y - 48, 6, 24, INK); dot(x, y - 58, 11, '#f0a92e') },
      (x, y) => { box(x - 58, y - 72, 116, 144, '#ffffff'); box(x - 44, y - 58, 88, 116, '#6d62b5'); dot(x + 12, y - 18, 20, '#f6e3c5') },
      (x, y) => { box(x - 16, y - 84, 32, 50, '#a84a36', 6); box(x - 38, y - 44, 76, 122, '#c65c45', 18) },
    ]
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const x = 56 + c * 296
        const y = 124 + r * 366
        const k = (c + r * 2) % 4
        box(x, y, 280, 256, tints[k], 14)
        shapes[k](x + 140, y + 130)
        text(items[k][0], x, y + 290, 26, INK)
        text(items[k][1], x + 280, y + 290, 26, GREY, { align: 'right' })
      }
    }
  },

  saas(ctx, { w, h }) {
    const { box, text, dot } = kit(ctx)
    box(0, 0, w, h, '#142020')
    box(0, 0, 250, h, '#0d1717')
    dot(52, 58, 16, ACCENT)
    text('Your app', 82, 59, 26, '#ffffff')
    ;['Overview', 'Customers', 'Billing', 'Settings'].forEach((s, i) => {
      if (i === 0) box(20, 118, 210, 56, TEAL, 10)
      text(s, 44, 147 + i * 66, 24, i === 0 ? '#ffffff' : '#9fb3b3')
    })
    text('Overview', 296, 62, 40, '#ffffff')
    ;['Sign-ups', 'Active users', 'Plans'].forEach((s, i) => {
      const x = 296 + i * 316
      box(x, 118, 296, 144, '#1e2e2e', 14)
      text(s, x + 26, 156, 22, '#9fb3b3')
      box(x + 26, 192, 130 - i * 22, 34, '#ffffff', 8)
      box(x + 200, 200, 68, 22, i === 2 ? '#35504f' : ACCENT, 11)
    })
    box(296, 286, 928, 474, '#1e2e2e', 14)
    text('Growth', 326, 332, 26, '#ffffff')
    for (let i = 0; i < 4; i++) box(326, 410 + i * 92, 868, 2, '#2d4141')
    const pts = [680, 650, 662, 600, 612, 540, 500, 516, 440, 400]
    ctx.beginPath()
    pts.forEach((y, i) => (i ? ctx.lineTo(326 + i * 96, y) : ctx.moveTo(326, y)))
    ctx.strokeStyle = ACCENT
    ctx.lineWidth = 7
    ctx.lineJoin = 'round'
    ctx.stroke()
    dot(326 + 9 * 96, 400, 13, '#ffffff')
  },

  crm(ctx, { w, h }) {
    const { box, text, dot, button } = kit(ctx)
    box(0, 0, w, h, PAPER)
    box(0, 0, w, 100, INK)
    text('Your pipeline', 48, 51, 32, '#ffffff')
    button('Add customer', 1032, 24, 200, 54, ACCENT, INK, 22)
    const cols = [
      ['New', '#e8a13a', ['Call back', 'Send quote', 'Site visit']],
      ['Quoted', '#5b7fd6', ['Follow up Friday', 'Waiting on reply']],
      ['Booked', '#2f9a78', ['Starts Monday', 'Deposit paid', 'Crew assigned']],
    ]
    cols.forEach(([name, color, cards], c) => {
      const x = 48 + c * 402
      box(x, 132, 380, 700, '#e0e7e7', 16)
      dot(x + 34, 172, 10, color)
      text(name, x + 56, 173, 28, INK)
      text(String(cards.length), x + 346, 173, 24, GREY, { align: 'right' })
      cards.forEach((label, i) => {
        const y = 210 + i * 178
        box(x + 18, y, 344, 160, '#ffffff', 12)
        dot(x + 58, y + 48, 22, color)
        box(x + 96, y + 34, 170 - i * 22, 16, '#3c4848', 8)
        box(x + 96, y + 60, 110, 10, SOFT, 5)
        text(label, x + 38, y + 118, 24, INK)
      })
    })
  },

  leads(ctx, { w, h }) {
    const { box, text, dot, button } = kit(ctx)
    box(0, 0, w, h, PAPER)
    box(0, 0, 500, h, '#ffffff')
    text('Replies', 44, 62, 40, INK)
    ;['Sounds good, tell me more', 'Can we talk Tuesday?', 'What would it cost?', 'Forwarding to my partner', 'Yes, send it over'].forEach((s, i) => {
      const y = 116 + i * 136
      if (i === 1) box(0, y, 500, 136, '#d3ecea')
      dot(70, y + 68, 28, [TEAL, '#c65c45', '#6d62b5', '#c98a2d', '#2f9a78'][i])
      box(118, y + 38, 150 + ((i * 37) % 70), 14, '#3c4848', 7)
      text(s, 118, y + 86, 24, GREY)
      if (i < 3) dot(464, y + 46, 8, ACCENT)
    })
    text('Can we talk Tuesday?', 556, 74, 42, INK)
    box(556, 126, 660, 210, '#ffffff', 16)
    text('Your email was the first one that', 588, 180, 28, INK)
    text('made sense for us. Tuesday at 10?', 588, 222, 28, INK)
    box(588, 274, 170, 14, SOFT, 7)
    box(626, 366, 590, 190, TEAL, 16)
    text('Tuesday at 10 works.', 658, 420, 28, '#ffffff')
    text('I’ll send an invite now.', 658, 462, 28, '#ffffff')
    box(556, 600, 660, 140, '#ffffff', 16)
    text('Write a reply', 588, 670, 26, GREY)
    button('Send', 1066, 640, 120, 60, INK, '#ffffff', 24)
  },
}

export function drawServiceScreen(canvas, id) {
  canvas.width = SCREEN_SIZE.w
  canvas.height = SCREEN_SIZE.h
  const ctx = canvas.getContext('2d')
  if (ctx && DRAW[id]) DRAW[id](ctx, SCREEN_SIZE)
  return canvas
}
