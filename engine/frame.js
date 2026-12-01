// Draws one moment of a reel. The film script loads a plan with window.reelLoad(plan) and then
// asks for each frame with window.reelAt(ms): every frame is worked out from the time alone, so
// filming is exact and needs no clock. window.reelEvents() lists the moments the sound marks
// (cuts, pops, stamps, ticks) for the score.
//
// Every card is a scene that fills the frame and keeps moving: words land as they are said, the
// camera drifts in, things count, grow, cross out and stamp at the word that names them. Cuts are
// 280 ms: a push between cards on the same paper, a diagonal wipe when the paper changes.

(function () {
  const stageRoot = document.getElementById('stage')
  const src = document.getElementById('src')
  const cap = document.getElementById('cap')
  const reel = document.getElementById('reel')

  /**
   * The stage each scene is composed in: under the source stamp, above the captions, inside every
   * app's buttons. A scene's composition is centered in it once built, so no card is top-heavy.
   */
  const BOX = { left: 80, top: 372, width: 900, bottom: 1300 }
  const CENTRE = (BOX.top + BOX.bottom) / 2
  const CUT = 280

  let plan = null
  let scenes = []
  let events = []
  let stampKey = ''
  let stampBorn = 0

  const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x))
  const out3 = (x) => 1 - Math.pow(1 - clamp(x), 3)
  const out5 = (x) => 1 - Math.pow(1 - clamp(x), 5)
  const inOut = (x) => {
    x = clamp(x)
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
  }
  const back = (x) => {
    x = clamp(x)
    const c1 = 2.2
    return 1 + (c1 + 1) * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
  }
  const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '')
  const make = (tag, cls, html) => {
    const el = document.createElement(tag)
    if (cls) el.className = cls
    if (html !== undefined) el.innerHTML = html
    return el
  }
  /** The same "random" every time, so a refilm is the same film. */
  function rng(seed) {
    let a = seed >>> 0
    return () => {
      a = (a + 0x6d2b79f5) >>> 0
      let t = a
      t = Math.imul(t ^ (t >>> 15), t | 1)
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  }
  const mark = (t, kind, gain = 1) => events.push({ t: Math.round(t), kind, gain })

  /** When a cue happens: the first word of the beat that starts with it, or a share of the beat. */
  function cueAt(beat, cue, share) {
    if (typeof cue === 'number') return beat.start + cue * (beat.end - beat.start)
    if (typeof cue === 'string' && cue) {
      const [text, nth] = cue.split('#')
      const key = norm(text)
      const word = beat.words.filter((w) => norm(w.w).startsWith(key))[Math.max(0, Number(nth || 1) - 1)]
      if (word) return word.s
    }
    return beat.start + (share ?? 0.2) * (beat.end - beat.start)
  }

  /** Words as spans, the highlighted run wrapped once so the marker crosses the spaces too. */
  function tokens(text, hl) {
    const parts = String(text).split(/\s+/).filter(Boolean)
    let lo = -1
    let hi = -1
    if (hl) {
      const want = String(hl).split(/\s+/).map(norm)
      for (let i = 0; i + want.length <= parts.length; i++) {
        if (want.every((w, k) => norm(parts[i + k]) === w)) {
          lo = i
          hi = i + want.length - 1
          break
        }
      }
    }
    const span = (p, i) => `<span class="w" data-i="${i}">${esc(p)}</span>`
    const html = []
    parts.forEach((p, i) => {
      if (i === lo) html.push(`<span class="hl">${span(p, i)}`)
      else html.push(span(p, i))
      if (i === hi) html[html.length - 1] += '</span>'
    })
    return { html: html.join(' '), parts, lo, hi }
  }

  /** When each written word lands: on its spoken twin where there is one, spread between where not. */
  function timesFor(parts, beat, hurry) {
    if (hurry) return parts.map((_, i) => i * 60)
    const spoken = beat.words
    const times = parts.map(() => null)
    let j = 0
    parts.forEach((p, i) => {
      const key = norm(p)
      if (!key) return
      for (let k = j; k < Math.min(spoken.length, j + 5); k++) {
        const said = norm(spoken[k].w)
        if (said === key || (key.length >= 4 && said.startsWith(key.slice(0, 4))) || (said.length >= 4 && key.startsWith(said))) {
          times[i] = spoken[k].s
          j = k + 1
          break
        }
      }
    })
    // Words that aren't the ones being said land together as the card arrives.
    const matched = times.filter((x) => x !== null).length
    if (matched < parts.length * 0.6) return parts.map((_, i) => beat.start + 120 + i * 55)
    const first = beat.start
    const last = spoken.length ? spoken[spoken.length - 1].s : beat.start + 800
    for (let i = 0; i < times.length; i++) {
      if (times[i] !== null) continue
      let a = i - 1
      while (a >= 0 && times[a] === null) a--
      let b = i + 1
      while (b < times.length && times[b] === null) b++
      const ta = a >= 0 ? times[a] : first
      const tb = b < times.length ? times[b] : last
      const span = b - a
      times[i] = ta + ((tb - ta) * (i - a)) / span
    }
    for (let i = 1; i < times.length; i++) times[i] = Math.max(times[i], times[i - 1])
    return times
  }

  function reveal(el, times, t) {
    el.querySelectorAll('.w').forEach((w, i) => {
      const p = out3((t - times[i] + 90) / 170)
      w.style.opacity = String(p)
      w.style.transform = `translateY(${((1 - p) * 0.28).toFixed(3)}em) scale(${(0.93 + 0.07 * p).toFixed(3)})`
    })
  }
  /**
   * The marker crosses each line of the run at once (box-decoration-break: clone), so a word takes
   * the marker's ink only once the marker has passed it on its own line.
   */
  function swipe(el, at, t) {
    const hl = el && el.querySelector('.hl')
    if (!hl) return
    const p = out3((t - at) / 300)
    hl.style.backgroundSize = `${(p * 100).toFixed(1)}% ${hl.closest('.tone--marker') ? '0.16em' : getComputedStyle(hl).getPropertyValue('--hl-height').trim() || '0.84em'}`
    const words = [...hl.querySelectorAll('.w')]
    if (!hl._ends) {
      const lines = new Map()
      words.forEach((w) => {
        const line = lines.get(w.offsetTop) || { from: Infinity, to: -Infinity }
        line.from = Math.min(line.from, w.offsetLeft)
        line.to = Math.max(line.to, w.offsetLeft + w.offsetWidth)
        lines.set(w.offsetTop, line)
      })
      hl._ends = words.map((w) => {
        const line = lines.get(w.offsetTop)
        return (w.offsetLeft + w.offsetWidth - line.from) / Math.max(1, line.to - line.from)
      })
    }
    words.forEach((w, k) => w.classList.toggle('w--marked', p >= hl._ends[k]))
  }

  /** The biggest size between `lo` and `hi` px at which the element fits w × h. */
  function fit(el, w, h, lo, hi) {
    el.style.width = `${w}px`
    el.style.boxSizing = 'border-box'
    const fits = () => el.scrollHeight <= h && el.scrollWidth <= el.clientWidth + 1
    let a = lo
    let b = hi
    el.style.fontSize = `${b}px`
    if (fits()) return b
    while (b - a > 1) {
      const m = (a + b) / 2
      el.style.fontSize = `${m}px`
      if (fits()) a = m
      else b = m
    }
    el.style.fontSize = `${Math.floor(a)}px`
    return a
  }

  // ---------- Parts several scenes share ----------

  /** A line of words at the top of a scene, landing as said. Returns its bottom edge. */
  function head(cam, text, hl, beat, max = 124, room = 300) {
    if (!text) return { bottom: BOX.top, update() {} }
    const { html, parts, lo, hi } = tokens(text, hl)
    const el = make('h2', 'scene__head', html)
    el.style.left = `${BOX.left}px`
    el.style.top = `${BOX.top}px`
    cam.appendChild(el)
    fit(el, BOX.width, room, 64, max)
    const times = timesFor(parts, beat, beat.index === 0)
    const swipeAt = (lo >= 0 ? times[hi] : 0) + 180
    if (lo >= 0) mark(swipeAt, 'swipe', 0.5)
    return {
      bottom: BOX.top + el.offsetHeight,
      update(t) {
        reveal(el, times, t)
        if (lo >= 0) swipe(el, swipeAt, t)
      },
    }
  }

  /** A rubber stamp that lands at its cue with a thud and shakes the card. */
  function slam(cam, s, beat, x, y) {
    if (!s) return { shake: () => [0, 0], update() {} }
    const el = make('div', 'slam', `<span>${esc(s.text)}</span>`)
    el.style.left = `${x}px`
    el.style.top = `${y}px`
    cam.appendChild(el)
    // Centred on x, turned 8°, and a little larger as the camera moves in: it keeps inside the
    // margins with room to spare, however long the words.
    const room = 2 * Math.min(x - BOX.left, BOX.left + BOX.width - x) - 60
    let size = 118
    while (el.offsetWidth > room && size > 56) {
      size -= 4
      el.style.fontSize = `${size}px`
    }
    const at = cueAt(beat, s.on, 0.82)
    mark(at + 120, 'thud', 1)
    return {
      shake(t) {
        const dt = t - (at + 140)
        if (dt < 0 || dt > 320) return [0, 0]
        const k = 1 - dt / 320
        return [Math.sin(dt / 17) * 12 * k, Math.cos(dt / 23) * 9 * k]
      },
      update(t) {
        const p = (t - at) / 150
        el.style.opacity = String(clamp(p * 2.5))
        const k = out3(p)
        el.style.transform = `translate(-50%, -50%) rotate(-8deg) scale(${(2.3 - 1.3 * k).toFixed(3)})`
      },
    }
  }

  const PERSON = '<circle cx="20" cy="11" r="9"/><path d="M3 47c0-13 7.6-21 17-21s17 8 17 21z"/>'
  // A day on a calendar, in the same 40 × 48 box: a page with its binding rings.
  const DAY = '<rect x="2" y="8" width="36" height="38" rx="5"/><rect class="day__top" x="2" y="8" width="36" height="11" rx="5"/><rect x="11" y="3" width="4" height="10" rx="2"/><rect x="25" y="3" width="4" height="10" rx="2"/>'

  // ---------- The scenes ----------

  const builders = {
    title(beat, cam) {
      const show = beat.show
      const { html, parts, lo, hi } = tokens(show.text, show.hl)
      const box = make('div', 'scene__box')
      const el = make('h1', 'scene__title', html)
      box.appendChild(el)
      cam.appendChild(box)
      fit(el, BOX.width, 720, 96, 190)
      const times = timesFor(parts, beat, beat.index === 0)
      const swipeAt = (lo >= 0 ? times[hi] : 0) + 200
      if (lo >= 0) mark(swipeAt, 'swipe', 0.5)
      const st = slam(cam, show.slam, beat, 540, 900)
      return {
        shake: st.shake,
        update(t) {
          reveal(el, times, t)
          if (lo >= 0) swipe(el, swipeAt, t)
          st.update(t)
        },
      }
    },

    head(beat, cam) {
      return builders.title({ ...beat, show: { kind: 'title', text: beat.show.text, hl: beat.show.hl } }, cam)
    },

    people(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, show.hl, beat, 120, 290)
      const total = show.total || 100
      const cols = show.cols || (total <= 12 ? total : total <= 100 ? 10 : 20)
      const rows = Math.ceil(total / cols)
      // One row of people sits high with its figure under it; a crowd fills down to the captions.
      const single = rows <= 2 && Boolean(show.label)
      const areaTop = top.bottom + (show.head ? 70 : 0)
      const areaH = single ? 190 * rows : Math.min(760, BOX.bottom - areaTop)
      const cell = Math.min(BOX.width / cols, areaH / rows, 170)
      const gridW = cell * cols
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('class', 'people')
      svg.setAttribute('width', String(gridW))
      svg.setAttribute('height', String(cell * rows))
      svg.style.left = `${BOX.left + (BOX.width - gridW) / 2}px`
      svg.style.top = `${areaTop}px`
      const scale = (cell * 0.78) / 40
      const icons = []
      for (let i = 0; i < total; i++) {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
        const x = (i % cols) * cell + (cell - 40 * scale) / 2
        const y = Math.floor(i / cols) * cell + (cell - 48 * scale) / 2
        g.innerHTML = show.icon === 'day' ? DAY : PERSON
        g.dataset.x = String(x)
        g.dataset.y = String(y)
        g.setAttribute('class', 'person')
        svg.appendChild(g)
        icons.push({ g, x, y, row: Math.floor(i / cols) })
      }
      cam.appendChild(svg)
      // Who leaves: scattered through the crowd, the same ones every take.
      const pick = rng(total * 31 + show.cut)
      const order = icons.map((_, i) => i).sort(() => pick() - 0.5)
      const cut = new Set(order.slice(0, show.cut))
      const leaving = order.slice(0, show.cut)
      const at = cueAt(beat, show.on, 0.3)
      const stagger = Math.min(22, 500 / Math.max(1, show.cut))
      mark(at, 'pop', 0.7)
      let label = null
      const landAt = at + 260 + leaving.length * stagger
      if (show.label) {
        label = make('div', 'people__label', `<b>${esc(show.label)}</b>${show.note ? `<small>${esc(show.note)}</small>` : ''}`)
        cam.appendChild(label)
        const b = label.querySelector('b')
        fit(b, 760, 280, 120, rows === 1 ? 260 : 220)
        b.style.width = 'auto'
        label.style.left = '540px'
        // Under a single row; over the lower part of a crowd, so the gaps stay in sight.
        const gridBottom = areaTop + cell * rows
        label.style.top = single ? `${gridBottom + 50 + label.offsetHeight / 2}px` : `${gridBottom - label.offsetHeight / 2}px`
        mark(landAt, 'hit', 0.8)
      }
      return {
        update(t) {
          top.update(t)
          const since = t - beat.start
          icons.forEach((icon, i) => {
            const enter = beat.index === 0 ? 1 : out3((since - icon.row * 25) / 260)
            let dy = (1 - enter) * 30
            let opacity = enter
            let cls = 'person'
            if (cut.has(i)) {
              const k = leaving.indexOf(i)
              const red = t - (at + k * stagger)
              if (red >= 0) cls = 'person person--cut'
              const fall = out3((red - 200) / 360)
              dy += fall * 46
              opacity *= 1 - 0.8 * fall
            }
            icon.g.setAttribute('class', cls)
            icon.g.setAttribute('transform', `translate(${icon.x.toFixed(1)} ${(icon.y + dy).toFixed(1)}) scale(${scale.toFixed(3)})`)
            icon.g.style.opacity = String(opacity)
          })
          if (label) {
            const p = (t - landAt) / 340
            label.style.opacity = String(clamp(p * 3))
            label.style.transform = `translate(-50%, -50%) scale(${(0.6 + 0.4 * back(p)).toFixed(3)})`
          }
        },
      }
    },

    count(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, null, beat, 112, 260)
      const decimals = show.decimals || 0
      const from = show.from || 0
      const format = (v) =>
        `${show.prefix || ''}${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${show.suffix || ''}`
      const box = make('div', 'count')
      box.style.top = `${top.bottom + (show.head ? 40 : 0)}px`
      const n = make('div', `count__n count__n--${show.tone || 'plain'}`, esc(format(show.to)))
      box.appendChild(n)
      let line = null
      if (show.line) {
        line = make('p', 'count__line', esc(show.line))
        box.appendChild(line)
      }
      let shops = []
      if (show.stores) {
        const row = make('div', 'count__shops')
        const size = Math.min(120, (BOX.width - (show.stores.total - 1) * 12) / show.stores.total)
        for (let k = 0; k < show.stores.total; k++) {
          const shop = make('i', 'shop', `<svg viewBox="0 0 40 40" width="${size}" height="${size}"><path class="shop__roof" d="M3 15 7 5h26l4 10z"/><path class="shop__body" d="M6 15h28v21H6z"/><path class="shop__door" d="M16 24h8v12h-8z"/></svg>`)
          row.appendChild(shop)
          shops.push(shop)
        }
        box.appendChild(row)
      }
      cam.appendChild(box)
      fit(n, BOX.width, 340, 140, 320)
      n.style.width = 'auto'
      if (line) fit(line, BOX.width, 200, 44, 70)
      const at = cueAt(beat, show.on, 0.15)
      const run = 900
      const lightAt = at + run + 150
      if (show.stores) for (let k = 0; k < show.stores.lit; k++) mark(lightAt + k * 90, 'tick', 0.45)
      for (let k = 0; k < 6; k++) mark(at + k * 120, 'tick', 0.5 - k * 0.05)
      mark(at + run, 'pop', 0.9)
      const st = slam(cam, show.slam, beat, 540, top.bottom + 280)
      return {
        shake: st.shake,
        update(t) {
          top.update(t)
          const p = out5((t - at) / run)
          n.textContent = format(from + (show.to - from) * p)
          const land = (t - at - run) / 220
          const pop = land > 0 && land < 1 ? 1 + 0.06 * Math.sin(Math.PI * land) : 1
          n.style.opacity = String(clamp((t - at + 200) / 200))
          n.style.transform = `scale(${pop.toFixed(3)})`
          if (line) line.style.opacity = String(out3((t - at - 300) / 300))
          shops.forEach((shop, k) => {
            const enter = out3((t - beat.start - 150 - k * 40) / 260)
            shop.style.opacity = String(enter)
            shop.style.transform = `translateY(${((1 - enter) * 30).toFixed(1)}px)`
            const lit = k < show.stores.lit && t >= lightAt + k * 90
            shop.classList.toggle('shop--lit', lit)
            const pop = lit ? (t - lightAt - k * 90) / 200 : 1
            if (lit && pop < 1) shop.style.transform = `scale(${(1 + 0.15 * Math.sin(Math.PI * pop)).toFixed(3)})`
          })
          st.update(t)
        },
      }
    },

    bars(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, show.hl, beat, 116, 270)
      const n = show.bars.length
      const base = Math.min(BOX.bottom - 80, top.bottom + (show.gap ? 150 : 20) + 110 + 560)
      const room = show.gap ? 150 : 20
      const topLimit = top.bottom + room + 100
      const maxH = base - topLimit
      const most = Math.max(...show.bars.map((b) => b.value))
      const gapX = n === 2 ? 150 : 70
      const barW = Math.min(300, (BOX.width - 80 - (n - 1) * gapX) / n)
      const totalW = n * barW + (n - 1) * gapX
      const x0 = BOX.left + (BOX.width - totalW) / 2
      const rule = make('div', 'bars__rule')
      rule.style.left = `${x0 - 30}px`
      rule.style.width = `${totalW + 60}px`
      rule.style.top = `${base}px`
      cam.appendChild(rule)
      const bars = show.bars.map((bar, i) => {
        const x = x0 + i * (barW + gapX)
        const h = (bar.value / most) * maxH
        const el = make('div', `bar bar--${bar.tone || 'plain'}`)
        el.style.left = `${x}px`
        el.style.width = `${barW}px`
        const val = make('div', `bar__val bar__val--${bar.tone || 'plain'}`, esc(bar.text))
        val.style.left = `${x + barW / 2}px`
        const label = make('div', 'bar__label', esc(bar.label))
        label.style.left = `${x + barW / 2}px`
        label.style.top = `${base + 14}px`
        label.style.width = `${barW + gapX - 20}px`
        cam.append(el, val, label)
        fit(val, barW + gapX - 10, 120, 56, 92)
        val.style.width = 'auto'
        fit(label, barW + gapX - 20, 64, 40, 54)
        const at = cueAt(beat, bar.on, 0.1 + i * 0.35)
        mark(at, 'rise', 0.8)
        mark(at + 620, 'pop', 0.6)
        return { el, val, label, h, x, at }
      })
      let gap = null
      if (show.gap && n >= 2) {
        const first = bars[0]
        const last = bars[n - 1]
        const line = make('div', 'bars__gapline')
        line.style.left = `${first.x}px`
        line.style.width = `${last.x + barW - first.x}px`
        line.style.top = `${base - first.h}px`
        const hatch = make('div', 'bars__hatch')
        hatch.style.left = `${last.x}px`
        hatch.style.width = `${barW}px`
        hatch.style.top = `${base - last.h}px`
        hatch.style.height = `${last.h - first.h}px`
        const pill = make('div', 'bars__gap', esc(show.gap.text))
        pill.style.left = '540px'
        pill.style.top = `${top.bottom + 40}px`
        cam.append(hatch, line, pill)
        fit(pill, BOX.width - 40, 140, 60, 100)
        pill.style.width = 'auto'
        const at = cueAt(beat, show.gap.on, 0.75)
        mark(at, 'hit', 1)
        gap = { line, hatch, pill, at }
      }
      return {
        update(t) {
          top.update(t)
          bars.forEach((bar) => {
            const p = out5((t - bar.at) / 700)
            const h = bar.h * p
            bar.el.style.top = `${base - h}px`
            bar.el.style.height = `${h}px`
            bar.val.style.top = `${base - h - 14}px`
            bar.val.style.opacity = String(clamp((t - bar.at - 350) / 200))
            bar.label.style.opacity = String(clamp((t - bar.at + 150) / 200))
          })
          if (gap) {
            const p = (t - gap.at) / 300
            gap.line.style.opacity = String(clamp(p * 2))
            gap.line.style.transform = `scaleX(${out3(p).toFixed(3)})`
            gap.hatch.style.opacity = String(clamp(p * 2) * (0.75 + 0.25 * Math.sin(Math.max(0, t - gap.at) / 90)))
            gap.pill.style.opacity = String(clamp((p - 0.3) * 3))
            gap.pill.style.transform = `translate(-50%, 0) scale(${(0.7 + 0.3 * back(p - 0.3)).toFixed(3)})`
          }
        },
      }
    },

    doc(beat, cam) {
      const show = beat.show
      const page = make('div', 'doc')
      const lines = (k, seed) => {
        const pick = rng(seed)
        return Array.from({ length: k }, (_, i) => `<i class="doc__ln" style="width:${i === k - 1 ? 40 + pick() * 30 : 86 + pick() * 14}%"></i>`).join('')
      }
      const { html, parts, lo, hi } = tokens(show.text, show.hl)
      page.innerHTML = `<header class="doc__top"><span>${esc(show.source)}</span></header><h3 class="doc__title">${esc(show.title)}</h3>${lines(4, 7)}<p class="doc__q">${html}</p>${lines(6, 11)}`
      cam.appendChild(page)
      const q = page.querySelector('.doc__q')
      fit(q, 740, 440, 44, 66)
      q.style.width = 'auto'
      const center = q.offsetTop + q.offsetHeight / 2
      page.style.top = `${Math.max(250, CENTRE - 40 - center)}px`
      page.style.transformOrigin = `50% ${center}px`
      const at = cueAt(beat, show.on, 0.4)
      mark(at, 'swipe', 0.8)
      const st = slam(cam, show.slam, beat, 540, 1000)
      q.querySelectorAll('.w').forEach((w) => (w.style.opacity = '1'))
      void parts
      void lo
      void hi
      return {
        shake: st.shake,
        update(t) {
          const since = t - beat.start
          const life = clamp(since / Math.max(1, beat.end - beat.start))
          const enter = out5(since / 450)
          const zoom = 0.9 + 0.16 * inOut(life)
          page.style.transform = `translateY(${((1 - enter) * 500).toFixed(1)}px) rotate(${(-2 + 1.4 * life).toFixed(2)}deg) scale(${zoom.toFixed(3)})`
          swipe(q, at, t)
          st.update(t)
        },
      }
    },

    quote(beat, cam) {
      const show = beat.show
      const markEl = make('div', 'quote__mark', '“')
      cam.appendChild(markEl)
      const { html, parts, lo, hi } = tokens(show.text, show.hl)
      const el = make('blockquote', 'quote__text', html)
      el.style.left = `${BOX.left}px`
      el.style.top = '520px'
      cam.appendChild(el)
      fit(el, BOX.width, 400, 60, 104)
      const who = make('div', 'quote__who', esc(show.who))
      who.style.left = `${BOX.left}px`
      who.style.top = `${520 + el.offsetHeight + 36}px`
      cam.appendChild(who)
      fit(who, BOX.width, 120, 40, 46)
      const times = timesFor(parts, beat, false)
      const swipeAt = (lo >= 0 ? times[hi] : 0) + 200
      if (lo >= 0) mark(swipeAt, 'swipe', 0.6)
      return {
        update(t) {
          const since = t - beat.start
          markEl.style.opacity = String(out3(since / 300))
          markEl.style.transform = `scale(${(0.6 + 0.4 * back(since / 420)).toFixed(3)})`
          reveal(el, times, t)
          if (lo >= 0) swipe(el, swipeAt, t)
          who.style.opacity = String(out3((t - times[times.length - 1]) / 300))
        },
      }
    },

    timeline(beat, cam) {
      const show = beat.show
      const counter = make('div', 'tl__n', `<b>0</b><span>${esc(show.unit)}</span>`)
      cam.appendChild(counter)
      const num = counter.querySelector('b')
      const unitEl = counter.querySelector('span')
      const y = 920
      const x0 = 150
      const x1 = 930
      const track = make('div', 'tl__track')
      track.style.cssText = `left:${x0}px;width:${x1 - x0}px;top:${y}px`
      const fill = make('div', 'tl__fill')
      fill.style.cssText = `left:${x0}px;top:${y}px`
      cam.append(track, fill)
      const ticks = []
      for (let i = 0; i <= show.count; i++) {
        const tk = make('i', 'tl__tick')
        tk.style.left = `${x0 + ((x1 - x0) * i) / show.count}px`
        tk.style.top = `${y}px`
        cam.appendChild(tk)
        ticks.push(tk)
      }
      const label = (side, x, align) => {
        const el = make('div', `tl__label tl__label--${align}`, `<b>${esc(side.label)}</b>${side.sub ? `<small>${esc(side.sub)}</small>` : ''}`)
        el.style.left = `${x}px`
        el.style.top = `${y - 210}px`
        cam.appendChild(el)
        return el
      }
      const a = label(show.from, x0, 'start')
      const b = label(show.to, x1, 'end')
      const begin = beat.start + 300
      const run = Math.max(1400, (beat.end - beat.start) * 0.72)
      for (let i = 1; i <= show.count; i++) mark(begin + inverse(i / show.count) * run, 'tick', 0.7)
      const st = slam(cam, show.slam, beat, 700, 1010)
      function inverse(p) {
        // the time share at which inOut reaches p
        let lo = 0
        let hi = 1
        for (let k = 0; k < 20; k++) {
          const m = (lo + hi) / 2
          if (inOut(m) < p) lo = m
          else hi = m
        }
        return lo
      }
      return {
        shake: st.shake,
        update(t) {
          const p = inOut((t - begin) / run)
          fill.style.width = `${(x1 - x0) * p}px`
          const n = Math.floor(p * show.count + 1e-6)
          num.textContent = String(n)
          unitEl.textContent = n === 1 ? show.unit.replace(/s$/, '') : show.unit
          ticks.forEach((tk, i) => tk.classList.toggle('tl__tick--on', i / show.count <= p + 1e-6))
          a.style.opacity = String(out3((t - beat.start) / 300))
          b.style.opacity = String(clamp((p - 0.85) * 8))
          counter.style.opacity = String(out3((t - beat.start) / 250))
          st.update(t)
        },
      }
    },

    // ---------- The app's own surfaces (Chief): a conversation, the board, the approval ----------

    /** A channel or a DM: messages land one by one as they're said, people and agents alike. */
    chat(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, show.hl, beat, 110, 260)
      const app = make('div', 'app app--chat')
      app.style.left = `${BOX.left}px`
      app.style.top = `${top.bottom + (show.head ? 56 : 0)}px`
      app.style.width = `${BOX.width}px`
      app.appendChild(make('div', 'app__bar', `<span class="app__where">${esc(show.where)}</span>`))
      cam.appendChild(app)
      const rows = show.messages.map((m, k) => {
        const initials = m.who.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
        // One of the brand's named workers gets their own face; anyone else, their initials.
        const member = (plan.brand.team || {})[m.who]
        const avatar = member ? `<div class="av av--face"><img alt="" src="${esc(member.face)}"></div>` : `<div class="av av--${k % 4}">${esc(initials)}</div>`
        const row = make(
          'div',
          `msg msg--${m.agent ? 'agent' : 'person'}`,
          `${avatar}<div class="msg__body"><div class="msg__who">${esc(m.who)}${m.agent ? `<span class="badge">${esc(plan.brand.badge || 'Agent')}</span>` : ''}</div><div class="msg__text">${esc(m.text).replace(/@([A-Za-z][\w-]*)/g, '<span class="mention">@$1</span>')}</div></div>`,
        )
        app.appendChild(row)
        const at = k === 0 && m.on === undefined ? beat.start + 120 : cueAt(beat, m.on, 0.15 + (0.7 * k) / Math.max(1, show.messages.length))
        mark(at, 'pop', 0.7)
        return { row, at }
      })
      // The words as big as the card allows: the longest message sets the size for all.
      const texts = [...app.querySelectorAll('.msg__text')]
      let size = 62
      const room = 900 - (show.head ? 300 : 0)
      while (size > 42 && app.offsetHeight > room) {
        size -= 2
        texts.forEach((el) => (el.style.fontSize = `${size}px`))
      }
      return {
        update(t) {
          top.update(t)
          app.style.opacity = String(out3((t - beat.start) / 220))
          for (const { row, at } of rows) {
            const p = out3((t - at) / 260)
            row.style.opacity = String(p)
            row.style.transform = `translateY(${((1 - p) * 40).toFixed(1)}px)`
          }
        },
      }
    },

    /** One task on the board: its status moves column by column as it's said. */
    board(beat, cam) {
      const show = beat.show
      const steps = show.steps || ['To do', 'In progress', 'Needs review', 'Done']
      const top = head(cam, show.head, show.hl, beat, 110, 260)
      const y = top.bottom + (show.head ? 60 : 0)
      const lanes = make('div', 'lanes', steps.map((s) => `<span class="lane">${esc(s)}</span>`).join(''))
      lanes.style.left = `${BOX.left}px`
      lanes.style.top = `${y}px`
      lanes.style.width = `${BOX.width}px`
      cam.appendChild(lanes)
      const card = make(
        'div',
        'app task',
        `<div class="task__title">${esc(show.title)}</div><div class="task__who">${esc(show.who)}</div><div class="task__status"><span class="status"><span class="dot"></span><span class="status__text"></span></span></div>`,
      )
      card.style.left = `${BOX.left}px`
      card.style.top = `${y + lanes.offsetHeight + 40}px`
      card.style.width = `${BOX.width}px`
      cam.appendChild(card)
      fit(card.querySelector('.task__title'), BOX.width - 110, 320, 64, 104)
      const laneEls = [...lanes.children]
      const status = card.querySelector('.status')
      const text = card.querySelector('.status__text')
      const from = show.from ?? 0
      const moves = (show.on || []).map((cue, k) => ({ step: from + k + 1, at: cueAt(beat, cue, 0.3 + 0.25 * k) }))
      moves.forEach((m) => mark(m.at, 'tick', 1))
      const kinds = ['todo', 'working', 'needs', 'done']
      return {
        update(t) {
          top.update(t)
          let step = from
          let since = t - beat.start
          for (const m of moves) if (t >= m.at) {
            step = m.step
            since = t - m.at
          }
          laneEls.forEach((el, k) => el.classList.toggle('lane--on', k === step))
          status.className = `status status--${kinds[Math.min(step, kinds.length - 1)]}`
          text.textContent = steps[step]
          const pop = back(since / 360)
          status.style.transform = `scale(${(0.85 + 0.15 * pop).toFixed(3)})`
          const p = out3((t - beat.start) / 280)
          card.style.opacity = String(p)
          lanes.style.opacity = String(p)
          card.style.transform = `translateY(${((1 - p) * 50).toFixed(1)}px)`
        },
      }
    },

    /** A draft waiting for a person: the Approve button is pressed as it's said. */
    approve(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, show.hl, beat, 110, 240)
      const card = make(
        'div',
        'app draft',
        `<div class="draft__label">${esc(show.label)}</div><div class="draft__title">${esc(show.title)}</div>${show.body ? `<div class="draft__body">${esc(show.body)}</div>` : ''}<div class="draft__buttons"><span class="btn btn--primary">${esc(show.yes || 'Approve')}</span><span class="btn btn--quiet">${esc(show.no || 'Request changes')}</span></div><div class="draft__done"><span class="status status--done"><span class="dot"></span>${esc(show.result || 'Approved')}</span></div>`,
      )
      card.style.left = `${BOX.left}px`
      card.style.top = `${top.bottom + (show.head ? 56 : 0)}px`
      card.style.width = `${BOX.width}px`
      cam.appendChild(card)
      fit(card.querySelector('.draft__title'), BOX.width - 110, 300, 60, 96)
      const btn = card.querySelector('.btn--primary')
      const done = card.querySelector('.draft__done')
      const at = cueAt(beat, show.on, 0.6)
      mark(at, 'thud', 0.7)
      return {
        update(t) {
          top.update(t)
          const p = out3((t - beat.start) / 280)
          card.style.opacity = String(p)
          card.style.transform = `translateY(${((1 - p) * 50).toFixed(1)}px)`
          const press = t - at
          const k = press < 0 ? 1 : press < 140 ? 1 - 0.08 * (press / 140) : 0.92 + 0.08 * out3((press - 140) / 200)
          btn.style.transform = `scale(${k.toFixed(3)})`
          btn.classList.toggle('btn--pressed', press >= 0)
          const d = out3((press - 180) / 260)
          done.style.opacity = String(press < 0 ? 0 : d)
          done.style.transform = `translateY(${((1 - d) * 20).toFixed(1)}px)`
        },
      }
    },

    missing(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, null, beat, 112, 280)
      let y = top.bottom + 60
      // The rows share the room above the captions; each label is as big as its share allows.
      const share = Math.min(220, (BOX.bottom - y) / show.items.length - 26)
      const rows = show.items.map((item, i) => {
        const glyph =
          show.mark === 'tick'
            ? '<svg class="miss__x miss__x--tick" viewBox="0 0 100 100"><path d="M20 54 42 74 82 28"/></svg>'
            : show.mark === 'ask'
              ? '<svg class="miss__x miss__x--ask" viewBox="0 0 100 100"><path d="M34 34c0-12 8-18 17-18s17 6 17 16c0 14-17 15-17 30"/><path d="M51 80v2"/></svg>'
              : '<svg class="miss__x" viewBox="0 0 100 100"><path d="M22 22 78 78"/><path d="M78 22 22 78"/></svg>'
        const row = make('div', `miss miss--${show.mark || 'cross'}`, `<span class="miss__label">${esc(item.label)}</span>${glyph}`)
        row.style.top = `${y}px`
        cam.appendChild(row)
        const words = row.querySelector('.miss__label')
        fit(words, BOX.width - 200, Math.min(180, share - 36), 48, 84)
        words.style.width = 'auto'
        y += row.offsetHeight + 28
        const at = cueAt(beat, item.on, 0.15 + i * 0.22)
        mark(at + 120, 'tick', 0.9)
        return { row, at, paths: row.querySelectorAll('path') }
      })
      const st = slam(cam, show.slam, beat, 540, (top.bottom + 60 + y) / 2 + 20)
      return {
        shake: st.shake,
        update(t) {
          top.update(t)
          rows.forEach(({ row, at, paths }, i) => {
            // The list is there from the start; each cross lands as its item is said.
            const p = out3((t - beat.start - 120 - i * 110) / 300)
            row.style.opacity = String(p)
            row.style.transform = `translateX(${((1 - p) * 120).toFixed(1)}px)`
            paths.forEach((path, k) => {
              const d = out3((t - at - k * 110) / 160)
              path.style.strokeDashoffset = String(110 * (1 - d))
            })
          })
          st.update(t)
        },
      }
    },

    scan(beat, cam) {
      const show = beat.show
      const top = head(cam, show.head, show.hl, beat, 120, 290)
      const svgTop = top.bottom + 60
      const W = BOX.width
      const H = Math.min(640, BOX.bottom - svgTop)
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('class', 'scan')
      svg.setAttribute('width', String(W))
      svg.setAttribute('height', String(H))
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
      svg.style.left = `${BOX.left}px`
      svg.style.top = `${svgTop}px`
      const shelves = 3
      const perShelf = 6
      const rowH = H / shelves
      const pick = rng(97)
      const items = []
      let body = ''
      for (let s = 0; s < shelves; s++) {
        const floor = (s + 1) * rowH - 14
        body += `<rect class="scan__shelf" x="0" y="${floor}" width="${W}" height="14" rx="3"/>`
        for (let k = 0; k < perShelf; k++) {
          const cx = (W / perShelf) * (k + 0.5)
          const kind = Math.floor(pick() * 3)
          const h = rowH * (0.5 + pick() * 0.25)
          const w = kind === 0 ? 74 : kind === 1 ? 96 : 60
          const tone = ['scan__item--a', 'scan__item--b', 'scan__item--c'][Math.floor(pick() * 3)]
          let shape
          if (kind === 0) shape = `<path class="scan__item ${tone}" d="M${cx - w / 2} ${floor - h} h${w} l-10 ${h} h${-(w - 20)} z"/>`
          else if (kind === 1) shape = `<rect class="scan__item ${tone}" x="${cx - w / 2}" y="${floor - h}" width="${w}" height="${h}" rx="6"/>`
          else shape = `<rect class="scan__item ${tone}" x="${cx - w / 2}" y="${floor - h + 30}" width="${w}" height="${h - 30}" rx="14"/><rect class="scan__item ${tone}" x="${cx - 14}" y="${floor - h + 6}" width="28" height="30" rx="5"/>`
          body += shape
          items.push({ cx, top: floor - h - 10, w: w + 24, h: h + 18 })
        }
      }
      items.forEach((it, i) => {
        body += `<g class="scan__box" data-i="${i}"><rect x="${it.cx - it.w / 2}" y="${it.top}" width="${it.w}" height="${it.h}" rx="10"/><text x="${it.cx}" y="${it.top + it.h / 2 + 22}">?</text></g>`
      })
      body += `<g class="scan__finder"><path d="M0 60V0h60M${W * 0.28 - 60} 0h60v60M${W * 0.28} ${H - 60}v60h-60M60 ${H}H0v-60"/></g>`
      svg.innerHTML = body
      cam.appendChild(svg)
      const boxes = [...svg.querySelectorAll('.scan__box')]
      const finder = svg.querySelector('.scan__finder')
      const wrong = new Set()
      const pickWrong = rng(13 + (show.wrong || 0))
      while (wrong.size < Math.min(show.wrong || 0, items.length)) wrong.add(Math.floor(pickWrong() * items.length))
      const settled = (show.wrong || 0) > 0
      const sweepStart = beat.start + 200
      const sweepRun = Math.max(1200, (beat.end - beat.start) * 0.7)
      const at = cueAt(beat, show.on, 0.35)
      if (!settled) for (let k = 0; k < 4; k++) mark(sweepStart + (sweepRun * (k + 0.5)) / 4, 'tick', 0.4)
      else mark(at, 'thud', 0.5)
      return {
        update(t) {
          top.update(t)
          const sweep = settled ? 1.2 : clamp((t - sweepStart) / sweepRun) * 1.2
          const fx = (sweep / 1.2) * (W * 0.72)
          finder.style.opacity = settled ? '0' : String(clamp(1.2 - sweep) * 3)
          finder.setAttribute('transform', `translate(${fx.toFixed(1)} 0)`)
          boxes.forEach((box, i) => {
            const it = items[i]
            const seen = settled ? 1 : out3(((fx + W * 0.28) - it.cx) / 80)
            box.style.opacity = String(seen)
            const bad = settled && wrong.has(i)
            const flip = bad ? out3((t - at - (i % 5) * 70) / 200) : 0
            box.setAttribute('class', `scan__box${flip > 0.5 ? ' scan__box--wrong' : ''}`)
            const jitter = flip > 0 && flip < 1 ? Math.sin((t - at) / 20) * 6 * (1 - flip) : 0
            box.setAttribute('transform', `translate(${jitter.toFixed(1)} 0)`)
          })
        },
      }
    },

    fig(beat, cam) {
      const show = beat.show
      const box = make('div', 'count')
      box.style.top = `${BOX.top}px`
      box.style.height = `${BOX.bottom - BOX.top}px`
      const n = make('div', 'count__n count__n--plain', `<span class="hl"><span class="w w--still">${esc(show.value)}</span></span>`)
      box.appendChild(n)
      let line = null
      if (show.line) {
        line = make('p', 'count__line', esc(show.line))
        box.appendChild(line)
      }
      cam.appendChild(box)
      fit(n, BOX.width, 380, 140, 330)
      n.style.width = 'auto'
      const at = beat.start + 260
      return {
        update(t) {
          n.style.opacity = String(out3((t - beat.start) / 250))
          swipe(n, at, t)
        },
      }
    },

    receipt(beat, cam) {
      const show = beat.show
      const el = make(
        'div',
        'receipt',
        `${show.lines.map(([a, b]) => `<div class="receipt__line"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}<div class="receipt__total"><span>${esc(show.total[0])}</span><span class="hl"><span class="w w--still">${esc(show.total[1])}</span></span></div>`,
      )
      el.style.left = `${BOX.left}px`
      el.style.top = '420px'
      cam.appendChild(el)
      fit(el, BOX.width, 640, 56, 84)
      const rows = [...el.children]
      rows.forEach((_, k) => mark(beat.start + 200 + k * 300, 'tick', 0.7))
      return {
        update(t) {
          const since = t - beat.start
          rows.forEach((row, k) => (row.style.opacity = String(out3((since - 200 - k * 300) / 200))))
          swipe(el, beat.start + 200 + rows.length * 300, t)
        },
      }
    },

    /**
     * One of the brand's named workers: their portrait, name and role, and what they did landing one
     * update at a time (a time, the words, a status chip). With no updates the portrait is shown
     * large. A level chip under the role can change at its cue: a promotion, with a thud.
     */
    worker(beat, cam) {
      const show = beat.show
      const member = (plan.brand.team || {})[show.who] || { role: '', portrait: '' }
      const top = head(cam, show.head, show.hl, beat, 110, 240)
      const updates = show.updates || []
      const big = updates.length === 0
      const LABEL = { done: 'Done', sent: 'Sent', posted: 'Posted', scheduled: 'Scheduled', 'needs-you': 'Needs you' }
      const level = show.level
        ? `<div class="wk__lvl"><span class="wk__lvl-old">${esc(show.level)}</span>${show.promote ? `<span class="wk__lvl-new">${esc(show.promote.to)}</span>` : ''}</div>`
        : ''
      const card = make(
        'div',
        `app wk ${big ? 'wk--big' : ''}`,
        `<div class="wk__top"><div class="wk__pic"><img alt="" src="${esc(member.portrait)}"></div><div class="wk__id"><div class="wk__name">${esc(show.who)}</div><div class="wk__role">${esc(member.role)}</div>${level}</div></div>` +
          (big
            ? ''
            : `<div class="wk__ups">${updates
                .map(
                  (u) =>
                    `<div class="wk__up"><div class="wk__meta">${u.time ? `<span class="wk__time">${esc(u.time)}</span>` : '<span></span>'}${u.status ? `<span class="st st--${u.status}"><span class="dot"></span>${LABEL[u.status] || esc(u.status)}</span>` : ''}</div><div class="wk__text">${esc(u.text)}</div></div>`,
                )
                .join('')}</div>`),
      )
      card.style.left = `${BOX.left}px`
      card.style.top = `${top.bottom + (show.head ? 56 : 0)}px`
      card.style.width = `${BOX.width}px`
      cam.appendChild(card)
      // The updates as big as the card allows: the longest sets the size for all.
      const texts = [...card.querySelectorAll('.wk__text')]
      const room = (big ? 920 : 900) - (show.head ? 300 : 0)
      let size = 58
      while (size > 42 && card.offsetHeight > room) {
        size -= 2
        texts.forEach((el) => (el.style.fontSize = `${size}px`))
      }
      const pic = card.querySelector('.wk__pic img')
      const rows = [...card.querySelectorAll('.wk__up')].map((row, k) => {
        const u = updates[k]
        const at = k === 0 && u.on === undefined ? beat.start + 260 : cueAt(beat, u.on, 0.18 + (0.68 * k) / Math.max(1, updates.length))
        mark(at, 'pop', 0.7)
        return { row, at }
      })
      const oldLvl = card.querySelector('.wk__lvl-old')
      const newLvl = card.querySelector('.wk__lvl-new')
      const promoteAt = show.promote ? cueAt(beat, show.promote.on, 0.6) : Infinity
      if (show.promote) mark(promoteAt, 'thud', 0.8)
      return {
        update(t) {
          top.update(t)
          const p = out3((t - beat.start) / 280)
          card.style.opacity = String(p)
          card.style.transform = `translateY(${((1 - p) * 50).toFixed(1)}px)`
          // The portrait moves in slowly the whole time it's on screen.
          const life = clamp((t - beat.start) / 4000)
          pic.style.transform = `scale(${(1.02 + 0.1 * inOut(life)).toFixed(4)})`
          for (const { row, at } of rows) {
            const q = out3((t - at) / 260)
            row.style.opacity = String(q)
            row.style.transform = `translateY(${((1 - q) * 36).toFixed(1)}px)`
          }
          if (newLvl) {
            // The old level is gone in a tenth of a second; the new one pops in over it and stays.
            const q = (t - promoteAt) / 320
            oldLvl.style.opacity = String(1 - clamp(q * 3.2))
            oldLvl.style.visibility = q >= 0.32 ? 'hidden' : 'visible'
            oldLvl.style.transform = `translateY(${(-clamp(q) * 30).toFixed(1)}px)`
            newLvl.style.opacity = String(clamp(q * 3.2))
            newLvl.style.transform = `scale(${(q <= 0 ? 0.6 : 0.6 + 0.4 * back(q)).toFixed(3)})`
          }
        },
      }
    },

    end(beat, cam) {
      // Silent and simple: the series, then the brand and where to find it.
      const series = make('h1', 'end__series', esc(plan.brand.series || plan.brand.name))
      series.style.left = `${BOX.left}px`
      series.style.top = `${BOX.top}px`
      cam.appendChild(series)
      fit(series, BOX.width, 400, 110, 190)
      const y = BOX.top + series.offsetHeight + 60
      const brand = make('div', 'end__brand', `<span class="end__name">${plan.brand.mark || ''}${esc(plan.brand.name)}</span><span class="end__url"><span class="hl"><span class="w w--still">${esc(plan.brand.address)}</span></span></span>`)
      brand.style.left = `${BOX.left}px`
      brand.style.top = `${y}px`
      cam.appendChild(brand)
      // The address as big as fits with room for the camera's slow move in.
      fit(brand.querySelector('.end__url'), BOX.width - 70, 130, 60, 96)
      // What to do there, in one quiet line under the address.
      // One sentence a line, never broken inside: "Get your team." / "Free 30-minute setup call."
      const cta = plan.brand.cta
        ? make('div', 'end__cta', String(plan.brand.cta).split(/(?<=[.!?])\s+/).map((line) => `<span class="end__cta-line">${esc(line)}</span>`).join(''))
        : null
      if (cta) {
        cta.style.left = `${BOX.left}px`
        cta.style.top = `${y + brand.offsetHeight + 44}px`
        cam.appendChild(cta)
        fit(cta, BOX.width - 70, 140, 44, 58)
      }
      const t0 = beat.start
      mark(t0 + 650, 'swipe', 0.6)
      return {
        update(t) {
          const a = out3((t - t0 - 60) / 320)
          series.style.opacity = String(a)
          series.style.transform = `translateY(${((1 - a) * 40).toFixed(1)}px)`
          const b = out3((t - t0 - 300) / 320)
          brand.style.opacity = String(b)
          brand.style.transform = `translateY(${((1 - b) * 30).toFixed(1)}px)`
          swipe(brand, t0 + 650, t)
          if (cta) {
            const c = out3((t - t0 - 520) / 320)
            cta.style.opacity = String(c)
            cta.style.transform = `translateY(${((1 - c) * 24).toFixed(1)}px)`
          }
        },
      }
    },
  }

  // ---------- Loading and drawing ----------

  window.reelLoad = (given) => {
    plan = given
    events = []
    stampKey = ''
    stageRoot.innerHTML = ''
    reel.classList.toggle('reel--guides', Boolean(plan.guides))
    scenes = plan.beats.map((beat, index) => {
      const tone = beat.tone || 'paper'
      const el = make('section', `scene scene--${beat.show.kind} tone--${tone}`)
      const bg = make('div', 'scene__bg')
      const cam = make('div', 'scene__cam')
      const frame = make('div', 'scene__frame')
      cam.appendChild(frame)
      el.append(bg, cam)
      stageRoot.appendChild(el)
      const built = (builders[beat.show.kind] || builders.title)({ ...beat, index }, frame)
      // Centre the finished composition on the stage: drawn at its last moment, measured, moved.
      built.update(beat.end - 1)
      const box = [...frame.children].reduce(
        (acc, child) => {
          const r = child.getBoundingClientRect()
          return r.height ? { top: Math.min(acc.top, r.top), bottom: Math.max(acc.bottom, r.bottom) } : acc
        },
        { top: Infinity, bottom: -Infinity },
      )
      if (Number.isFinite(box.top) && beat.show.kind !== 'doc') {
        const low = BOX.top - box.top
        const high = BOX.bottom - box.bottom
        const want = CENTRE - (box.top + box.bottom) / 2
        frame.style.transform = `translateY(${(low > high ? low : Math.max(low, Math.min(high, want))).toFixed(1)}px)`
      }
      el.style.visibility = 'hidden'
      if (index > 0) mark(beat.start - 140, (plan.beats[index - 1].tone || 'paper') === tone ? 'whoosh' : 'wipe', 1)
      if (beat.drop) mark(cueAt({ ...beat, index }, typeof beat.drop === 'boolean' ? undefined : beat.drop, 0), 'drop', 1)
      return { el, bg, cam, tone, beat: { ...beat, index }, ...built }
    })
    events.sort((a, b) => a.t - b.t)
  }

  window.reelEvents = () => events

  /**
   * What a viewer would see wrong in the frame now: words cut off by their box, words outside the
   * area every app leaves clear, and words too small to read on a phone. The film script asks at
   * the end of every card (everything landed, nothing moving between cards) and halfway through
   * every caption, and holds back a film that has any.
   */
  const SAFE = { left: 60, right: 1020, top: 250, bottom: 1500 }
  const CAPTION_TOP = 1318
  const SMALLEST = 34
  /** Ornaments that may hang past the margin on purpose. */
  const ORNAMENT = '.quote__mark'
  window.reelInspect = (ms, part = 'card') => {
    window.reelAt(ms)
    const problems = []
    const seen = (el) => {
      let opacity = 1
      for (let node = el; node && node !== document.body; node = node.parentElement) {
        const css = getComputedStyle(node)
        if (css.visibility === 'hidden' || css.display === 'none') return false
        opacity *= Number(css.opacity)
      }
      return opacity > 0.5
    }
    const leaves = [...document.querySelectorAll(part === 'caption' ? '.reel__cap' : '.scene, .reel__src')]
      .filter((root) => getComputedStyle(root).visibility !== 'hidden')
      .flatMap((root) => [...root.querySelectorAll('*')])
      .filter((el) => !el.closest(ORNAMENT) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && seen(el))
    for (const el of leaves) {
      // The letters themselves, not the box around them: a full-width line of short words is fine.
      const range = document.createRange()
      const rects = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => {
        range.selectNodeContents(n)
        return range.getBoundingClientRect()
      })
      if (!rects.length) continue
      const r = {
        left: Math.min(...rects.map((x) => x.left)),
        right: Math.max(...rects.map((x) => x.right)),
        top: Math.min(...rects.map((x) => x.top)),
        bottom: Math.max(...rects.map((x) => x.bottom)),
      }
      if (r.right - r.left < 1 || r.bottom - r.top < 1) continue
      const words = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)
      if (r.left < SAFE.left - 0.5 || r.right > SAFE.right + 0.5 || r.top < SAFE.top - 0.5 || r.bottom > SAFE.bottom + 0.5)
        problems.push(`"${words}" runs outside the safe area (${Math.round(r.left)}–${Math.round(r.right)} across, ${Math.round(r.top)}–${Math.round(r.bottom)} down)`)
      // A card's words stay above the caption band, so the two never sit on top of each other.
      else if (part === 'card' && !el.closest('.reel__src') && r.bottom > CAPTION_TOP + 0.5)
        problems.push(`"${words}" reaches into the captions (down to ${Math.round(r.bottom)}; the captions start at ${CAPTION_TOP})`)
      const size = parseFloat(getComputedStyle(el).fontSize)
      if (size < SMALLEST) problems.push(`"${words}" is ${Math.round(size)} px, under ${SMALLEST}`)
      for (let box = el; box && !box.classList.contains('scene') && box !== document.body; box = box.parentElement) {
        const css = getComputedStyle(box)
        if (css.overflow === 'visible' && css.overflowX === 'visible' && css.overflowY === 'visible') continue
        const b = box.getBoundingClientRect()
        if (r.left < b.left - 2 || r.right > b.right + 2 || r.top < b.top - 2 || r.bottom > b.bottom + 2) {
          problems.push(`"${words}" is cut off by its box`)
          break
        }
      }
    }
    return [...new Set(problems)]
  }

  window.reelAt = (ms) => {
    if (!plan) return
    reel.style.setProperty('--drift', `${(-ms * 0.03).toFixed(1)}px`)
    let i = 0
    plan.beats.forEach((beat, k) => {
      if (beat.start <= ms) i = k
    })
    const cur = scenes[i]
    const prev = scenes[i - 1]
    const since = ms - cur.beat.start
    const p = i === 0 ? 1 : out3(since / CUT)
    scenes.forEach((scene, k) => {
      if (k !== i && !(k === i - 1 && p < 1)) scene.el.style.visibility = 'hidden'
    })

    const draw = (scene) => {
      scene.el.style.visibility = 'visible'
      scene.update(ms)
      const life = clamp((ms - scene.beat.start) / Math.max(1, scene.beat.end - scene.beat.start))
      const [sx, sy] = scene.shake ? scene.shake(ms) : [0, 0]
      scene.cam.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) scale(${(1 + 0.03 * life).toFixed(4)})`
    }

    draw(cur)
    cur.el.style.zIndex = '2'
    if (prev && p < 1) {
      draw(prev)
      prev.el.style.zIndex = '1'
      if (prev.tone !== cur.tone) {
        const y1 = 100 - 170 * p
        cur.el.style.clipPath = `polygon(0 100%, 0 ${y1.toFixed(1)}%, 100% ${(y1 + 70).toFixed(1)}%, 100% 100%)`
        cur.bg.style.opacity = '1'
        cur.cam.style.opacity = '1'
        cur.el.style.transform = `translateY(${((1 - p) * 90).toFixed(1)}px)`
        prev.el.style.transform = `translateY(${(-p * 60).toFixed(1)}px)`
        prev.cam.style.opacity = '1'
      } else {
        cur.el.style.clipPath = 'none'
        cur.bg.style.opacity = '0'
        cur.el.style.transform = `translateY(${((1 - p) * 170).toFixed(1)}px) scale(${(1.05 - 0.05 * p).toFixed(4)})`
        cur.cam.style.opacity = String(p)
        prev.el.style.transform = `translateY(${(-p * 170).toFixed(1)}px)`
        prev.cam.style.opacity = String(1 - p)
      }
    } else {
      cur.el.style.clipPath = 'none'
      cur.el.style.transform = 'none'
      cur.bg.style.opacity = '1'
      cur.cam.style.opacity = '1'
    }

    // The source of what's on screen, in the same place on every card that has one.
    const stamp = cur.beat.show.kind === 'doc' ? null : cur.beat.stamp
    const key = stamp ? `${stamp.grade}|${stamp.text}|${cur.tone}` : ''
    if (key !== stampKey) {
      stampKey = key
      stampBorn = i === 0 ? -1000 : cur.beat.start
      src.className = `reel__src tone--${cur.tone}`
      src.innerHTML = stamp ? `<span class="stamp stamp--${stamp.grade === 'press' ? 'claim' : stamp.grade}">${esc(stamp.text)}</span>` : ''
    }
    src.style.opacity = String(out3((ms - stampBorn - 120) / 260))

    // The caption: the words being said now, three at a time, the word being said marked.
    const chunk = plan.captions.find((c) => c.start <= ms && ms < c.end)
    const id = chunk ? `${chunk.start}` : ''
    if (cap.dataset.id !== id) {
      cap.dataset.id = id
      cap.innerHTML = chunk ? `<span class="cap">${chunk.words.map((w) => `<span class="cap__w">${esc(w.w)}</span>`).join(' ')}</span>` : ''
    }
    if (chunk) {
      cap.className = `reel__cap tone--${cur.tone}`
      const spans = cap.querySelectorAll('.cap__w')
      let on = 0
      chunk.words.forEach((w, k) => {
        if (w.s <= ms) on = k
      })
      spans.forEach((span, k) => span.classList.toggle('cap__w--on', k === on))
      const pop = out3((ms - chunk.start) / 110)
      cap.firstChild.style.transform = `scale(${(0.9 + 0.1 * pop).toFixed(3)})`
      cap.firstChild.style.opacity = String(pop)
    }
  }

  /**
   * Resolves once the brand's stylesheets and their fonts have loaded. Web fonts load only when
   * something asks for them, so every face the frame uses is asked for here, before anything is
   * measured: a headline fitted in a stand-in font would be the wrong size in the real one.
   */
  window.reelReady = async () => {
    const css = getComputedStyle(reel)
    const families = ['--display', '--serif', '--mono'].map((v) => css.getPropertyValue(v).split(',')[0].trim()).filter(Boolean)
    const asks = []
    for (const family of families) for (const weight of [400, 500, 600, 700, 800, 850, 900]) asks.push(document.fonts.load(`${weight} 100px ${family}`, 'Ab1%$'))
    await Promise.all(asks)
    await document.fonts.ready
    return true
  }
})()
