<script setup lang="ts">
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useLanguageStore } from '~/stores/languageStore'

/**
 * "Our Business": the business holdings as a scroll-driven tour, travelling
 * north to south.
 *
 * Each holding is a pinned chapter. Scrolling moves a camera forward along a
 * path of that holding's photos, which sit in 3D space and fly past the
 * viewer. Without JavaScript, or with reduced motion, the same markup reads as
 * an ordinary page: title, description, a photo grid and the links.
 */
useHead({
  htmlAttrs: { class: 'holdings-tour-html' },
  bodyAttrs: { class: 'holdings-tour-body' },
})

interface Frame { src: string; w: number; h: number }
interface Chapter {
  key: string
  route: string
  video?: string
  tag: string
  name: string
  place: string
  text: string
  coords: [number, number]
  /** Tall crop for the opening screen and the closing cards. */
  slice: string
  /** Tiny pre-blurred image behind the chapter. */
  backdrop: string
  /** frames[0] is the cover shown next to the chapter title. */
  frames: Frame[]
}

const languageStore = useLanguageStore()
const t = computed<any>(() => languageStore.t)
const L = computed<any>(() => t.value.holdingsTour)

const IMG = '/eishi'
const TOUR = '/eishi/holdings_tour'
const pangasinan = (id: string): Frame => ({ src: `${IMG}/pangasinan_farm/images/dji_fly_${id}_photo.webp`, w: 600, h: 338 })
const cebu = (id: string, h = 800): Frame => ({ src: `${IMG}/cebu_condo/images/${id}.webp`, w: 600, h })

const chapters = computed<Chapter[]>(() => {
  const tt = t.value
  const tags = L.value.tags
  return [
    {
      key: 'kalinga',
      route: '/business_holdings/kalinga_residential',
      tag: tags.realEstate,
      name: tt.residentialLands || 'Residential Lands',
      place: tt.tabukKalinganProvince || 'Tabuk City, Kalinga Province',
      text: tt.residentialLotsDescription || '',
      coords: [17.4179, 121.4447],
      slice: `${TOUR}/slice-kalinga.webp`,
      backdrop: `${TOUR}/bg-kalinga.webp`,
      frames: [
        { src: `${IMG}/kalinga_residential/images/Gemini_Generated_Image_yuh9kbyuh9kbyuh9.webp`, w: 768, h: 1376 },
        { src: `${IMG}/kalinga_residential/images/DJI_0591-min.webp`, w: 600, h: 449 },
        { src: `${IMG}/kalinga_residential/images/DJI_0595-min.webp`, w: 600, h: 449 },
        { src: `${IMG}/kalinga_residential/images/DJI_0598+(1)-min.webp`, w: 600, h: 449 },
      ],
    },
    {
      key: 'pangasinan',
      route: '/business_holdings/pangasinan_farm',
      tag: tags.agriculture,
      name: tt.pangasinanFarm || 'Pangasinan Farm',
      place: tt.balungaoLocation || 'Balungao, Pangasinan, Philippines',
      text: tt.balungaoAgriDescription || '',
      coords: [15.8686, 120.6713],
      slice: `${TOUR}/slice-pangasinan.webp`,
      backdrop: `${TOUR}/bg-pangasinan.webp`,
      frames: [
        { src: `${IMG}/pangasinan_farm/images/Gemini_Generated_Image_cs6b9xcs6b9xcs6b.webp`, w: 768, h: 1376 },
        pangasinan('20250311_151954_0036_1741678753512'),
        pangasinan('20250311_152328_0046_1741678719333'),
        pangasinan('20250311_161950_0099_1741681464833'),
        pangasinan('20250311_152442_0049_1741678708540'),
        pangasinan('20250311_161920_0098_1741681467332'),
        pangasinan('20250311_162100_0102_1741681456944'),
      ],
    },
    {
      key: 'car-rental',
      route: '/business_holdings/car_rental',
      tag: tags.transport,
      name: tt.carRental || 'Car Rental',
      place: tt.carRentalLocation || 'Metro Manila and surrounding regions',
      text: tt.carRentalDescription || '',
      coords: [14.5995, 120.9842],
      slice: `${TOUR}/slice-car-rental.webp`,
      backdrop: `${TOUR}/bg-car-rental.webp`,
      frames: [
        { src: `${IMG}/car_rental/images/car01-portrait.webp`, w: 1023, h: 1537 },
        { src: `${IMG}/car_rental/images/car01.webp`, w: 600, h: 310 },
        { src: `${IMG}/car_rental/images/car03.webp`, w: 600, h: 310 },
        { src: `${IMG}/car_rental/images/car04.webp`, w: 600, h: 310 },
        { src: `${IMG}/car_rental/images/car02.webp`, w: 600, h: 310 },
      ],
    },
    {
      key: 'poultry',
      route: '/business_holdings/batangas/poultry_farm',
      video: '/tour/batangas-poultry-farm',
      tag: tags.agriculture,
      name: tt.batangasPoultry || 'Poultry Farm',
      place: tt.sanJoseMunicipality || 'San Jose, Batangas',
      text: tt.poultrySubtitle || '',
      coords: [13.8797, 121.0034],
      slice: `${TOUR}/slice-poultry.webp`,
      backdrop: `${TOUR}/bg-poultry.webp`,
      frames: [
        { src: `${IMG}/batangas_tokyo_farm/images/Gemini_Generated_Image_pamyzvpamyzvpamy.webp`, w: 768, h: 1376 },
        { src: `${IMG}/batangas_tokyo_farm/images/66eef9be9036e731ae73337bde23afa1.webp`, w: 600, h: 410 },
        { src: `${TOUR}/poultry-hens.webp`, w: 825, h: 1100 },
        { src: `${TOUR}/poultry-egg-sorting.webp`, w: 1100, h: 772 },
        { src: `${TOUR}/poultry-egg-trays.webp`, w: 1100, h: 773 },
        { src: `${TOUR}/poultry-office.webp`, w: 825, h: 1100 },
        { src: `${TOUR}/poultry-building.webp`, w: 1100, h: 825 },
      ],
    },
    {
      key: 'feed-mill',
      route: '/business_holdings/feed_mill',
      tag: tags.agriculture,
      name: tt.feedMillDetails?.businessNameValue || 'Feed Mill',
      place: tt.sanJoseMunicipality || 'San Jose, Batangas',
      text: tt.feedMillText?.paragraph1 || '',
      coords: [13.8797, 121.0034],
      slice: `${TOUR}/slice-feedmill.webp`,
      backdrop: `${TOUR}/bg-feedmill.webp`,
      frames: [
        { src: `${IMG}/feed_mill/images/Gemini_Generated_Image_6b94vl6b94vl6b94.webp`, w: 768, h: 1376 },
        { src: `${TOUR}/feedmill-mixer.webp`, w: 1100, h: 764 },
        { src: `${TOUR}/feedmill-pellet-mill.webp`, w: 1100, h: 1001 },
        { src: `${TOUR}/feedmill-sacks.webp`, w: 1100, h: 783 },
        { src: `${TOUR}/feedmill-tower.webp`, w: 1100, h: 825 },
        { src: `${TOUR}/feedmill-warehouse.webp`, w: 1100, h: 780 },
        { src: `${TOUR}/feedmill-truck.webp`, w: 1100, h: 825 },
      ],
    },
    {
      key: 'cebu',
      route: '/business_holdings/cebu_condominium',
      video: '/tour/cebu-condominium',
      tag: tags.realEstate,
      name: tt.cebuCondo || 'Cebu Condominiums',
      // The translation reads "Location: Cebu City, ..."; the label is not needed here.
      place: (tt.cebuCondoLocation || 'Cebu City, Cebu, Philippines').replace(/^[^:：]+[:：]\s*/, ''),
      text: tt.cebuPremiumCondo || '',
      coords: [10.3160, 123.9052],
      slice: `${TOUR}/slice-cebu.webp`,
      backdrop: `${TOUR}/bg-cebu.webp`,
      frames: [
        cebu('20240626_094216', 1066),
        cebu('20240626_094939', 1066),
        cebu('20250415_141525', 464),
        cebu('20250415_141254'),
        cebu('20250415_142349'),
        cebu('20250415_143729'),
        cebu('20250415_143755'),
      ],
    },
  ]
})

const pad = (n: number) => String(n).padStart(2, '0')
const formatCoords = ([lat, lng]: [number, number]) => `${lat.toFixed(4)}° N · ${lng.toFixed(4)}° E`

// Where the photos sit around the path, as fractions of the spread set in CSS
// (--sx / --sy). The cover (frame 0) is placed by CSS instead.
const SLOTS: [number, number][] = [
  [-0.95, -0.3], [0.95, 0.28], [-0.7, 0.6], [0.8, -0.55], [-1, 0.12], [0.62, 0.62],
]
const slotFor = (j: number) => SLOTS[(j - 1) % SLOTS.length]

function frameStyle(j: number, frame: Frame, count: number) {
  const style: Record<string, string | number> = {
    aspectRatio: `${frame.w} / ${frame.h}`,
    // Nearer photos always come first in the list, so a fixed order is enough.
    zIndex: count - j,
  }
  if (j > 0) {
    const [fx, fy] = slotFor(j)
    style['--fx'] = fx
    style['--fy'] = fy
  }
  return style
}

/* ── Navigation ─────────────────────────────────────────── */

const lenis = getCurrentInstance()?.appContext.config.globalProperties.$lenis as
  | { scrollTo: (target: number, options?: Record<string, unknown>) => void }
  | undefined

function scrollToY(y: number) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const distance = Math.abs(y - window.scrollY)
  if (lenis) lenis.scrollTo(y, reduce ? { immediate: true } : { duration: Math.min(2.6, 0.9 + distance / 12000) })
  else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
}

const rootEl = ref<HTMLElement | null>(null)
let chapterTriggers: ScrollTrigger[] = []

function goTo(index: number) {
  if (index < 0) return scrollToY(0)
  const trigger = chapterTriggers[index]
  if (trigger) return scrollToY(trigger.start + 1)
  const section = rootEl.value?.querySelectorAll<HTMLElement>('.chapter')[index]
  if (section) scrollToY(section.getBoundingClientRect().top + window.scrollY)
}

/* ── HUD: chapter rail and coordinates ──────────────────── */

const active = ref(0)
const inTour = ref(false)
const stops = ref<number[]>([])
const litSlice = ref(-1)
const latEl = ref<HTMLElement | null>(null)
const lngEl = ref<HTMLElement | null>(null)
const railFill = ref<HTMLElement | null>(null)
const railMarker = ref<HTMLElement | null>(null)
const coord = { lat: 0, lng: 0 }

function writeCoords() {
  if (latEl.value) latEl.value.textContent = `${coord.lat.toFixed(4)}° N`
  if (lngEl.value) lngEl.value.textContent = `${coord.lng.toFixed(4)}° E`
}

function setActive(index: number) {
  if (active.value === index) return
  active.value = index
  const [lat, lng] = chapters.value[index].coords
  // The readout counts towards the next holding, like a position display.
  gsap.to(coord, { lat, lng, duration: 1.4, ease: 'power2.inOut', overwrite: true, onUpdate: writeCoords })
}

function stopPosition(index: number) {
  const known = stops.value[index]
  return `${(known ?? index / (chapters.value.length - 1)) * 100}%`
}

/* ── The tour ───────────────────────────────────────────── */

// Depths along the z axis, in px. The CSS perspective is 1000px, so a photo at
// z = 0 is shown at its own size and one at z = -1000 at half size.
const GAP = 1150 // between two photos
const FIRST = 2400 // from the cover to the first photo behind it
const FAR = -3600 // photos start fading in from the distance here…
const FAR_FULL = -2300 // …and are fully visible from here
const NEAR_FADE = 200 // they fade out while passing the camera…
const NEAR = 650 // …and are gone here
const Z_PER_SECOND = 1250 // camera travel per second of timeline
const SCROLL_PER_SECOND = 0.45 // screen heights of scrolling per second of timeline

// The camera's path bends from side to side, and its view widens at speed.
const SWAY = 6 // how far the vanishing point swings each way, in % of the screen
const FOV = 1000 // the resting perspective, in px (as in the CSS)
const FOV_KICK = 170 // how much shorter the perspective gets at full speed
const FOV_PER_SPEED = 24 // per px of camera travel per ms

// Each chapter opens up like a window as it slides in.
const WINDOW_SHUT = 'inset(9% 7% 0% 7% round 28px)'
const WINDOW_SHUT_MOBILE = 'inset(5% 4% 0% 4% round 18px)'
const WINDOW_OPEN = 'inset(0% 0% 0% 0% round 0px)'

function fog(z: number) {
  if (z <= FAR || z >= NEAR) return 0
  if (z < FAR_FULL) return (z - FAR) / (FAR_FULL - FAR)
  if (z > NEAR_FADE) return 1 - (z - NEAR_FADE) / (NEAR - NEAR_FADE)
  return 1
}

function buildChapter(section: HTMLElement, mobile: boolean) {
  const q = gsap.utils.selector(section)
  const space = q('.ch-space')[0] as HTMLElement
  const cam = { z: 0 }
  // Photos behind the cover stay hidden until the title has made way for them.
  const reveal = { v: 0 }

  const frames = (q('.ch-frame') as HTMLElement[]).map((el, j) => {
    const cover = j === 0
    const fx = cover ? 0 : slotFor(j)[0]
    gsap.set(el, {
      xPercent: -50,
      yPercent: -50,
      // Turn each photo slightly towards the path, like pictures on a wall.
      rotationY: cover ? (mobile ? 0 : -8) : -fx * (mobile ? 6 : 12),
      rotationZ: cover ? 0 : ((j * 37) % 5 - 2) * 0.6,
    })
    return {
      el,
      cover,
      base: cover ? 0 : -(FIRST + (j - 1) * GAP),
      setZ: gsap.quickSetter(el, 'z', 'px') as (value: number) => void,
      opacity: -1,
    }
  })

  // Travel until the last photo has passed the camera.
  const travel = -frames[frames.length - 1].base + NEAR + 40
  const travelTime = travel / Z_PER_SECOND

  // Camera life: the vanishing point swings out to one side and back across
  // the chapter (the view banks with it, see the CSS), and the perspective
  // shortens while moving fast, which reads as speed.
  const sway = mobile ? SWAY / 2 : SWAY
  const kick = mobile ? FOV_KICK * 0.6 : FOV_KICK
  const lens = { fov: FOV }
  const setFov = gsap.quickTo(lens, 'fov', {
    duration: 0.8,
    ease: 'power3.out',
    onUpdate: () => space.style.setProperty('--fov', lens.fov.toFixed(1)),
  })
  // Back to the resting view once the camera has stopped.
  const rest = gsap.delayedCall(0.12, () => setFov(FOV)).pause()
  let lastZ = 0
  let lastTime = 0

  const render = () => {
    for (const frame of frames) {
      const z = Math.min(frame.base + cam.z, NEAR)
      const opacity = fog(z) * (frame.cover ? 1 : reveal.v)
      frame.setZ(z)
      if (opacity !== frame.opacity) {
        frame.opacity = opacity
        frame.el.style.opacity = String(opacity)
        frame.el.style.visibility = opacity > 0.001 ? 'visible' : 'hidden'
      }
    }
    space.style.setProperty('--sway', (Math.sin((cam.z / travel) * Math.PI * 2) * sway).toFixed(3))
    const now = performance.now()
    const elapsed = now - lastTime
    const moved = Math.abs(cam.z - lastZ)
    // Big jumps are refreshes and resizes, not speed.
    if (elapsed > 0 && elapsed < 250 && moved < 1500) {
      setFov(FOV - Math.min(kick, (moved / elapsed) * FOV_PER_SPEED))
      rest.restart(true)
    }
    lastZ = cam.z
    lastTime = now
  }

  const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: render })
  tl.to(cam, { z: travel, duration: travelTime }, 0.1)
    .to(reveal, { v: 1, duration: 0.5 }, 0.2)
    .to(q('.ch-intro > *'), { autoAlpha: 0, y: -36, stagger: 0.04, duration: 0.4, ease: 'power1.in' }, 0.18)
    .to(q('.ch-bignum'), { autoAlpha: 0, yPercent: -12, duration: 0.6 }, 0.15)
    .fromTo(q('.ch-backdrop'), { scale: 1.3 }, { scale: 1.06, duration: travelTime + 0.6 }, 0)
    // The closing card comes in line by line: the chapter, the links, the next stop.
    .fromTo(q('.ch-outro'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, travelTime - 0.25)
    .fromTo(
      q('.ch-outro-kicker, .ch-actions > *, .ch-next'),
      { autoAlpha: 0, y: 44 },
      { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
      travelTime - 0.22,
    )
    // Hold on the closing card for a moment before moving on.
    .to({}, { duration: 0.5 })
  render()

  return ScrollTrigger.create({
    trigger: section,
    pin: true,
    start: 'top top',
    end: () => `+=${Math.round(tl.duration() * window.innerHeight * SCROLL_PER_SECOND)}`,
    scrub: 0.3,
    animation: tl,
  })
}

/**
 * While the next section slides in, the current one lags behind, sinks back
 * and darkens, and the next one opens up like a window.
 */
function buildPassage(stage: Element, shade: Element, next: Element, mobile: boolean) {
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
  })
    .to(stage, { yPercent: 30, scale: 0.9 }, 0)
    .to(shade, { opacity: 0.85 }, 0)
  const nextStage = next.querySelector('.ch-stage')
  if (nextStage) openWindow(tl, nextStage, mobile)
}

function openWindow(tl: gsap.core.Timeline, stage: Element, mobile: boolean) {
  tl.fromTo(stage, { clipPath: mobile ? WINDOW_SHUT_MOBILE : WINDOW_SHUT }, { clipPath: WINDOW_OPEN, ease: 'power1.out' }, 0)
}

/* ── Chapter arrival ────────────────────────────────────── */

// Two beats, played in time rather than scrubbed, and rewound when scrolling
// back above the chapter: once a chapter is halfway in, its cover develops and
// its number rises; once its words are on screen, the title rises letter by
// letter and the details follow.

interface Split { chars: HTMLElement[]; revert: () => void }
interface Words {
  tl: gsap.core.Timeline
  shown: boolean
  /** Puts the plain title and coordinates back. */
  restore: () => void
}

let words: Words[] = []
let wordSections: HTMLElement[] = []

/** A title's words; in Japanese, its phrases (see joinsPhrase). */
function wordsOf(text: string): string[] {
  if (/\s/.test(text)) return text.split(/(\s+)/).filter(Boolean)
  if (typeof Intl === 'undefined' || typeof Intl.Segmenter !== 'function') return [text]
  const out: string[] = []
  for (const { segment } of new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)) {
    if (out.length && joinsPhrase(out[out.length - 1], segment)) out[out.length - 1] += segment
    else out.push(segment)
  }
  return out
}

const KATAKANA = /[\u30a0-\u30ff]/
const KANJI = /[\u3400-\u9fff]/

/**
 * The segmenter splits finer than a title should break: particles and
 * punctuation stay with the word before (セブ|の), a katakana name stays whole
 * (バタン|ガス) and so does a one-kanji suffix (養鶏|場).
 */
function joinsPhrase(before: string, segment: string) {
  return /^[\u3040-\u309f、。・]{1,2}$/.test(segment)
    || (KATAKANA.test(before.slice(-1)) && KATAKANA.test(segment[0]))
    || (segment.length === 1 && KANJI.test(segment) && KANJI.test(before.slice(-1)))
}

/**
 * Wraps each character of a title in a span for the entrance. Words stay
 * unbroken, so the title still wraps between words (or phrases).
 */
function splitTitle(el: HTMLElement): Split {
  const text = el.textContent || ''
  const visual = document.createElement('span')
  visual.className = 'split'
  visual.setAttribute('aria-hidden', 'true')
  const chars: HTMLElement[] = []
  for (const word of wordsOf(text)) {
    if (!word.trim()) {
      visual.append(' ')
      continue
    }
    const w = document.createElement('span')
    w.className = 'split-word'
    for (const ch of Array.from(word)) {
      const c = document.createElement('span')
      c.className = 'split-char'
      c.textContent = ch
      w.append(c)
      chars.push(c)
    }
    visual.append(w)
  }
  // Screen readers get the title in one piece.
  const label = document.createElement('span')
  label.className = 'split-label'
  label.textContent = text
  el.replaceChildren(label, visual)
  return {
    chars,
    // After a language switch Vue has already put the new title in; leave it.
    revert: () => { if (visual.parentNode === el) el.textContent = text },
  }
}

/** The digits flicker before settling, like a position display taking a fix. */
function scramble(el: HTMLElement, text: string, duration: number) {
  const state = { p: 0 }
  return gsap.to(state, {
    p: 1,
    duration,
    ease: 'none',
    onUpdate: () => {
      const fixed = Math.round(state.p * text.length)
      el.textContent = text.replace(/\d/g, (d, k: number) => (k < fixed ? d : String(Math.floor(Math.random() * 10))))
    },
    onReverseComplete: () => { el.textContent = text },
  })
}

function buildScene(section: HTMLElement) {
  const q = gsap.utils.selector(section)
  return gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
    // The cover unrolls from the top while the photo settles inside it. The
    // clip starts with no area (the insets add up to 100%) and ends past the
    // frame, so its shadow and caption show.
    .fromTo(q('.ch-frame.is-cover'), { clipPath: 'inset(-6% -18% 106% -18%)' }, { clipPath: 'inset(-6% -18% -18% -18%)', duration: 1.5, ease: 'expo.inOut' }, 0)
    .fromTo(q('.ch-frame.is-cover img'), { scale: 1.45 }, { scale: 1, duration: 2.2 }, 0)
    .fromTo(q('.ch-bignum > span'), { yPercent: 30, clipPath: 'inset(120% -10% -20% -10%)' }, { yPercent: 0, clipPath: 'inset(-20% -10% -20% -10%)', duration: 1.8 }, 0.1)
}

function buildWords(section: HTMLElement, index: number, shown: boolean): Words {
  const q = gsap.utils.selector(section)
  const split = splitTitle(q('.ch-name')[0])
  const chars = split.chars
  const coords = q('.ch-coords-in')[0] as HTMLElement
  const coordsText = formatCoords(chapters.value[index].coords)

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
    .fromTo(q('.ch-kicker .eyebrow-line'), { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }, 0)
    .fromTo(q('.ch-kicker > span:not(.eyebrow-line)'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 1, stagger: 0.2 }, 0.05)
    .fromTo(chars, { yPercent: 118 }, { yPercent: 0, duration: 1.2, stagger: Math.min(0.045, 0.5 / Math.max(chars.length, 1)) }, 0.1)
    .fromTo(q('.ch-place-dot'), { scale: 0 }, { scale: 1, duration: 0.7, ease: 'back.out(3)' }, 0.45)
    .fromTo(q('.ch-place-name, .ch-coords-in, .ch-text-in'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out' }, 0.45)
    .add(scramble(coords, coordsText, 1), 0.55)
  if (shown) tl.progress(1)

  return {
    tl,
    shown,
    restore: () => {
      split.revert()
      coords.textContent = coordsText
    },
  }
}

function watchArrival(section: HTMLElement, index: number) {
  const scene = buildScene(section)
  words[index] = buildWords(section, index, false)
  wordSections[index] = section
  ScrollTrigger.create({
    trigger: section,
    start: 'top 45%',
    onEnter: () => { scene.timeScale(1).play() },
    onLeaveBack: () => { scene.timeScale(2.5).reverse() },
  })
  ScrollTrigger.create({
    trigger: section,
    start: 'top 20%',
    onEnter: () => {
      const w = words[index]
      w.shown = true
      w.tl.timeScale(1).play()
    },
    onLeaveBack: () => {
      const w = words[index]
      w.shown = false
      w.tl.timeScale(2.5).reverse()
    },
  })
}

/* ── Closing ────────────────────────────────────────────── */

function buildFinale(finale: HTMLElement) {
  const q = gsap.utils.selector(finale)
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: finale, start: 'top 70%' },
  })
    .from(q('.fin-head > *'), { autoAlpha: 0, y: 40, stagger: 0.08, duration: 0.9 }, 0)
  // The holdings once more, one after another: each photo opens from below
  // and settles, then its caption follows.
  const items = q('.fin-item') as HTMLElement[]
  items.forEach((item, k) => {
    const iq = gsap.utils.selector(item)
    const at = 0.2 + k * 0.09
    tl.fromTo(iq('.fin-img'), { clipPath: 'inset(100% 0% 0% 0%)', '--zoom': 1.35 }, { clipPath: 'inset(0% 0% 0% 0%)', '--zoom': 1, duration: 1.3, ease: 'expo.out' }, at)
      .from(iq('.fin-num, .fin-name, .fin-place'), { autoAlpha: 0, y: 16, stagger: 0.06, duration: 0.8 }, at + 0.25)
  })
  tl.from(q('.fin-actions'), { autoAlpha: 0, y: 30, duration: 0.9 }, 0.75)
}

/* ── Looking around ─────────────────────────────────────── */

/**
 * The scene turns a little towards the mouse, as if looking around: the flat
 * layers through --look-x/y on the whole tour, the photos through --aim-x/y
 * on the current chapter's scene only (shifting the perspective of every
 * chapter at once costs whole frames). See the CSS.
 */
function followPointer(root: HTMLElement) {
  const look = { x: 0, y: 0 }
  let aimed: HTMLElement | null = null
  const write = () => {
    const x = look.x.toFixed(4)
    const y = look.y.toFixed(4)
    root.style.setProperty('--look-x', x)
    root.style.setProperty('--look-y', y)
    aimed?.style.setProperty('--aim-x', x)
    aimed?.style.setProperty('--aim-y', y)
  }
  const unaim = () => {
    aimed?.style.removeProperty('--aim-x')
    aimed?.style.removeProperty('--aim-y')
  }
  // Only the cover is showing when a chapter becomes current, and it sits on
  // the plane the perspective turns around, so the switch doesn't show.
  const stopAiming = watch(active, (index) => {
    unaim()
    aimed = root.querySelectorAll<HTMLElement>('.ch-space')[index] ?? null
    write()
  }, { immediate: true })
  const toX = gsap.quickTo(look, 'x', { duration: 1.2, ease: 'power3.out', onUpdate: write })
  const toY = gsap.quickTo(look, 'y', { duration: 1.2, ease: 'power3.out', onUpdate: write })
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    toX((e.clientX / window.innerWidth) * 2 - 1)
    toY((e.clientY / window.innerHeight) * 2 - 1)
  }
  const onLeave = () => {
    toX(0)
    toY(0)
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('mouseleave', onLeave)
  return () => {
    stopAiming()
    unaim()
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('mouseleave', onLeave)
    root.style.removeProperty('--look-x')
    root.style.removeProperty('--look-y')
  }
}

/* ── Putting it together ────────────────────────────────── */

function buildTour(root: HTMLElement, mobile: boolean) {
  const q = gsap.utils.selector(root)
  const sections = q('.chapter') as HTMLElement[]
  const finale = q('.finale')[0] as HTMLElement

  // Opening screen: the photo strips part and sink back as the first chapter
  // opens up over them.
  const opening = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sections[0], start: 'top bottom', end: 'top top', scrub: true },
  })
    .to(q('.pro-slice'), { yPercent: (k: number) => (k % 2 ? -14 : 14) }, 0)
    .to(q('.pro-slices'), { scale: 0.94 }, 0)
    .to(q('.pro-fg'), { y: () => -window.innerHeight * 0.18, autoAlpha: 0 }, 0)
    .to(q('.pro-dim'), { opacity: 0.85 }, 0)
  openWindow(opening, sections[0].querySelector('.ch-stage')!, mobile)

  // Created in page order, so each trigger is measured below the pins above it.
  chapterTriggers = sections.map((section, i) => {
    watchArrival(section, i)
    const trigger = buildChapter(section, mobile)
    const sq = gsap.utils.selector(section)
    buildPassage(sq('.ch-stage')[0], sq('.ch-shade')[0], sections[i + 1] || finale, mobile)
    return trigger
  })

  // Overall progress for the rail, from the first chapter to the last.
  const first = chapterTriggers[0]
  const last = chapterTriggers[chapterTriggers.length - 1]
  const setFill = railFill.value ? (gsap.quickSetter(railFill.value, 'scaleY') as (v: number) => void) : null
  const setMarker = railMarker.value ? (gsap.quickSetter(railMarker.value, 'yPercent') as (v: number) => void) : null
  ScrollTrigger.create({
    start: () => first.start,
    end: () => last.end,
    onUpdate: (self) => {
      setFill?.(self.progress)
      setMarker?.(self.progress * 100)
      // A chapter becomes current once it has slid halfway onto the screen.
      // Worked out from the position, so jumping straight to a chapter works too.
      const y = self.scroll() + window.innerHeight / 2
      let current = 0
      chapterTriggers.forEach((st, i) => { if (y >= st.start) current = i })
      setActive(current)
    },
    onToggle: (self) => { inTour.value = self.isActive },
    onRefresh: (self) => {
      const span = self.end - self.start || 1
      stops.value = chapterTriggers.map(st => (st.start - self.start) / span)
    },
  })

  buildFinale(finale)

  ScrollTrigger.refresh()
}

let mm: gsap.MatchMedia | null = null
let motionContext: gsap.Context | null = null

// A language switch puts plain titles back in place of the split ones; split
// the new ones, keeping each chapter's words shown or hidden as they were.
watch(
  () => languageStore.selectedLanguage,
  () => {
    const context = motionContext
    if (!context || !words.length) return
    context.add(() => {
      words = words.map((w, i) => {
        w.tl.revert()
        w.restore()
        return buildWords(wordSections[i], i, w.shown)
      })
    })
  },
  { flush: 'post' },
)

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  const [lat, lng] = chapters.value[0].coords
  coord.lat = lat
  coord.lng = lng
  writeCoords()

  mm = gsap.matchMedia()
  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 760px)',
      mouse: '(hover: hover) and (pointer: fine)',
    },
    (context) => {
      const { motion, mobile, mouse } = context.conditions as { motion: boolean; mobile: boolean; mouse: boolean }
      const root = rootEl.value
      if (!motion || !root) return
      // Switches the chapters from the plain page layout to the 3D stage.
      root.classList.add('is-motion')
      motionContext = context
      buildTour(root, mobile)
      const stopLooking = mouse ? followPointer(root) : undefined
      return () => {
        stopLooking?.()
        words.forEach(w => w.restore())
        words = []
        wordSections = []
        motionContext = null
        // Styles the tour writes directly rather than through GSAP.
        for (const el of root.querySelectorAll<HTMLElement>('.ch-frame')) {
          el.style.removeProperty('opacity')
          el.style.removeProperty('visibility')
        }
        for (const el of root.querySelectorAll<HTMLElement>('.ch-space')) {
          el.style.removeProperty('--sway')
          el.style.removeProperty('--fov')
        }
        root.classList.remove('is-motion')
        chapterTriggers = []
        stops.value = []
        inTour.value = false
      }
    },
  )
})

onBeforeUnmount(() => {
  mm?.revert()
  mm = null
  gsap.killTweensOf(coord)
})
</script>

<template>
  <div ref="rootEl" class="tour">
    <!-- ── HUD (the site nav, chat and page buttons sit around it) ── -->
    <nav class="hud-rail" :class="{ visible: inTour }" :aria-label="L.chapters">
      <div class="rail-track">
        <div ref="railFill" class="rail-fill" />
        <div ref="railMarker" class="rail-marker-wrap"><span class="rail-marker" /></div>
      </div>
      <button
        v-for="(c, i) in chapters"
        :key="c.key"
        type="button"
        class="rail-stop"
        :class="{ active: i === active, passed: i < active }"
        :style="{ top: stopPosition(i) }"
        :aria-current="i === active ? 'step' : undefined"
        @click="goTo(i)"
      >
        <span class="rail-dot" />
        <span class="rail-label"><b>{{ pad(i + 1) }}</b>{{ c.name }}</span>
      </button>
    </nav>

    <p class="hud-coords" :class="{ visible: inTour }" aria-hidden="true">
      <span ref="latEl" /><span ref="lngEl" />
    </p>

    <!-- ── OPENING ── -->
    <section class="prologue">
      <div class="pro-slices" aria-hidden="true">
        <div
          v-for="(c, i) in chapters"
          :key="c.key"
          class="pro-slice"
          :class="{ lit: litSlice === i }"
          :style="{ '--i': i }"
        >
          <img :src="c.slice" alt="" width="480" height="1080" decoding="async" />
        </div>
      </div>
      <div class="pro-shade" />
      <div class="pro-dim" />

      <div class="pro-fg">
        <div class="pro-content">
          <p class="eyebrow pro-eyebrow"><span class="eyebrow-line" />{{ L.eyebrow }}</p>
          <h1 class="pro-title">
            <span class="pro-line"><span>{{ L.titleA }}</span></span>
            <span class="pro-line"><em>{{ L.titleB }}</em></span>
          </h1>
          <p class="pro-intro">{{ L.intro }}</p>
          <ol class="pro-index">
            <li v-for="(c, i) in chapters" :key="c.key">
              <button
                type="button"
                @click="goTo(i)"
                @mouseenter="litSlice = i"
                @mouseleave="litSlice = -1"
                @focus="litSlice = i"
                @blur="litSlice = -1"
              >
                <span class="pro-index-num">{{ pad(i + 1) }}</span>{{ c.name }}
              </button>
            </li>
          </ol>
        </div>
        <div class="pro-cue" aria-hidden="true">
          <span>{{ L.begin }}</span>
          <i />
        </div>
      </div>
    </section>

    <!-- ── CHAPTERS ── -->
    <section
      v-for="(c, i) in chapters"
      :key="c.key"
      class="chapter"
      :aria-labelledby="`chapter-${c.key}`"
    >
      <div class="ch-stage">
        <img class="ch-backdrop" :src="c.backdrop" alt="" width="128" height="96" loading="lazy" />
        <div class="ch-vignette" />
        <span class="ch-bignum" aria-hidden="true"><span>{{ pad(i + 1) }}</span></span>

        <!-- The inner spans carry the entrance; the outer elements the exit. -->
        <div class="ch-intro">
          <p class="eyebrow ch-kicker">
            <span>{{ pad(i + 1) }} / {{ pad(chapters.length) }}</span>
            <span class="eyebrow-line" />
            <span>{{ c.tag }}</span>
          </p>
          <h2 :id="`chapter-${c.key}`" class="ch-name">{{ c.name }}</h2>
          <p class="ch-place"><span class="ch-place-dot" /><span class="ch-place-name">{{ c.place }}</span></p>
          <p class="ch-coords"><span class="ch-coords-in">{{ formatCoords(c.coords) }}</span></p>
          <p class="ch-text"><span class="ch-text-in">{{ c.text }}</span></p>
        </div>

        <!-- In the tour these are placed in 3D (absolutely positioned); without it, a grid. -->
        <div class="ch-space">
          <figure
            v-for="(f, j) in c.frames"
            :key="f.src"
            class="ch-frame"
            :class="[j === 0 ? 'is-cover' : '', f.w > f.h ? 'is-land' : 'is-port']"
            :style="frameStyle(j, f, c.frames.length)"
          >
            <span class="ch-frame-img">
              <img :src="f.src" :width="f.w" :height="f.h" :alt="`${c.name} ${L.photo} ${j + 1}`" loading="lazy" decoding="async" />
            </span>
            <figcaption aria-hidden="true">{{ pad(j + 1) }} / {{ pad(c.frames.length) }}</figcaption>
          </figure>
        </div>

        <div class="ch-outro">
          <p class="eyebrow ch-outro-kicker">{{ pad(i + 1) }} — {{ c.name }}</p>
          <div class="ch-actions">
            <NuxtLink :to="c.route" class="cta">
              {{ L.viewDetails }}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </NuxtLink>
            <NuxtLink v-if="c.video" :to="c.video" class="cta cta--ghost">{{ L.videoTour }}</NuxtLink>
          </div>
          <p v-if="chapters[i + 1]" class="ch-next">
            <span>{{ L.next }}</span>
            <b>{{ chapters[i + 1].name }}</b>
            <i class="ch-next-line" />
          </p>
        </div>

        <div class="ch-shade" />
      </div>
    </section>

    <!-- ── CLOSING ── -->
    <section class="finale" aria-labelledby="tour-finale-title">
      <div class="fin-inner">
        <div class="fin-head">
          <p class="eyebrow"><span class="eyebrow-line" />{{ L.finale }}</p>
          <h2 id="tour-finale-title" class="fin-title">{{ L.finaleTitleA }}<br /><em>{{ L.finaleTitleB }}</em></h2>
          <p class="fin-text">{{ L.finaleText }}</p>
        </div>

        <ol class="fin-grid">
          <li v-for="(c, i) in chapters" :key="c.key" class="fin-item">
            <NuxtLink :to="c.route" class="fin-card">
              <span class="fin-img"><img :src="c.slice" alt="" width="480" height="1080" loading="lazy" decoding="async" /></span>
              <span class="fin-num">{{ pad(i + 1) }} · {{ c.tag }}</span>
              <span class="fin-name">{{ c.name }}</span>
              <span class="fin-place">{{ c.place }}</span>
            </NuxtLink>
          </li>
        </ol>

        <div class="fin-actions">
          <NuxtLink to="/contact" class="cta">{{ t.contact }}</NuxtLink>
          <NuxtLink to="/partnership_opportunities" class="cta cta--ghost">{{ t.partnershipOpportunities }}</NuxtLink>
          <button type="button" class="fin-restart" @click="goTo(-1)">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
            {{ L.restart }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style>
/* A dark scrollbar to go with the page. */
html.holdings-tour-html { scrollbar-color: rgba(243, 239, 231, 0.28) #0b0f16; }
/* Matches the tour, so overscroll and the moment before it renders aren't white. */
body.holdings-tour-body { background: #0b0f16; }
</style>

<style scoped>
.tour {
  --ink: #0b0f16;
  --ink-2: #151c28;
  --paper: #f3efe7;
  --paper-80: rgba(243, 239, 231, 0.8);
  --paper-60: rgba(243, 239, 231, 0.62);
  --paper-30: rgba(243, 239, 231, 0.3);
  --paper-15: rgba(243, 239, 231, 0.15);
  --accent: #e8503c;
  --font-display: 'Cormorant Garamond', 'Yu Mincho', 'Hiragino Mincho ProN', Georgia, serif;
  --font-body: 'DM Sans', 'Hiragino Sans', 'Yu Gothic', system-ui, sans-serif;

  position: relative;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-body);
  overflow-x: clip;
}

.tour :focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* main.css colours every heading dark; these sit on a dark page. */
.pro-title,
.ch-name,
.fin-title { color: var(--paper); }

/* Cormorant's default old-style figures make "01" read as "OI". */
.ch-bignum,
.ch-next b,
.fin-name { font-variant-numeric: lining-nums; }

/* Japanese has no italic; the browser would only slant it. */
.pro-title em:lang(ja),
.fin-title em:lang(ja) { font-style: normal; }

/* Break Japanese titles between phrases, not in the middle of a word. */
.pro-title,
.ch-name,
.fin-title,
.fin-name,
.ch-next b {
  word-break: auto-phrase;
  text-wrap: balance;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--paper-80);
}

.eyebrow-line {
  flex: none;
  width: 32px;
  height: 1px;
  background: var(--accent);
}

/* ── Buttons ───────────────────────────────────────────── */
.cta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 28px;
  background: var(--paper);
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  transition: gap 0.25s ease, background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.cta:hover { gap: 18px; background: #ffffff; }
.cta--ghost {
  background: transparent;
  color: var(--paper);
  border: 1px solid var(--paper-30);
}
.cta--ghost:hover { background: transparent; border-color: var(--paper); }

/* ── HUD ───────────────────────────────────────────────── */
/* Sits a little above centre so it stays clear of the chat bubble and the
   page buttons in the bottom-right corner. */
.hud-rail {
  position: fixed;
  top: 46%;
  right: 34px;
  z-index: 45;
  width: 1px;
  height: 48vh;
  transform: translateY(-50%);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.5s ease, visibility 0.5s ease;
}
.hud-rail.visible { opacity: 1; visibility: visible; }

.rail-track {
  position: absolute;
  inset: 0;
  background: var(--paper-15);
}
.rail-fill {
  position: absolute;
  inset: 0;
  background: var(--paper-60);
  transform: scaleY(0);
  transform-origin: top;
}
.rail-marker-wrap { position: absolute; inset: 0; }
.rail-marker {
  position: absolute;
  top: 0;
  left: 50%;
  width: 9px;
  height: 9px;
  margin: -4.5px 0 0 -4.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 5px rgba(232, 80, 60, 0.22);
}

.rail-stop {
  position: absolute;
  left: 50%;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--paper-60);
  transform: translate(-50%, -50%);
  cursor: pointer;
}
.rail-dot {
  width: 7px;
  height: 7px;
  border: 1px solid var(--paper-60);
  border-radius: 50%;
  background: var(--ink);
  transition: background 0.3s ease, border-color 0.3s ease;
}
.rail-stop.passed .rail-dot,
.rail-stop.active .rail-dot { background: var(--paper); border-color: var(--paper); }

.rail-label {
  position: absolute;
  top: 50%;
  right: 100%;
  display: flex;
  gap: 8px;
  padding-right: 4px;
  font-family: var(--font-body);
  font-size: 11px;
  letter-spacing: 0.06em;
  white-space: nowrap;
  opacity: 0;
  transform: translate(6px, -50%);
  transition: opacity 0.3s ease, transform 0.3s ease, color 0.3s ease;
  pointer-events: none;
  /* Photos pass behind the rail; keep the label readable over bright ones. */
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.75);
}
.rail-label b { font-weight: 500; color: var(--accent); }
.rail-stop:hover .rail-label,
.rail-stop:focus-visible .rail-label,
.rail-stop.active .rail-label {
  opacity: 1;
  transform: translate(0, -50%);
}
.rail-stop.active .rail-label { color: var(--paper); }

.hud-coords {
  position: fixed;
  bottom: 22px;
  left: 24px;
  z-index: 45;
  display: flex;
  gap: 14px;
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-variant-numeric: tabular-nums;
  color: var(--paper-60);
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.75);
  opacity: 0;
  transition: opacity 0.5s ease;
}
.hud-coords.visible { opacity: 1; }

/* Film grain over the tour's own sections (not over the site nav and footer). */
.prologue,
.chapter,
.finale { isolation: isolate; }

.prologue::after,
.chapter::after,
.finale::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 10;
  pointer-events: none;
  opacity: 0.07;
  /* Vuetify's reset turns background-repeat off for every element. */
  background-repeat: repeat;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

/* ── OPENING ───────────────────────────────────────────── */
.prologue {
  position: relative;
  height: 100vh;
  min-height: 560px;
  overflow: hidden;
  background: var(--ink);
}

.pro-slices {
  position: absolute;
  inset: 0;
  display: flex;
  gap: 2px;
}
.pro-slice {
  position: relative;
  flex: 1;
  overflow: hidden;
}
/* Larger than the strip on every side, so it can shift with the mouse. */
.pro-slice img {
  position: absolute;
  top: -10%;
  left: -24px;
  width: calc(100% + 48px);
  height: 120%;
  object-fit: cover;
  opacity: 0.5;
  transition: opacity 0.6s ease;
}
.pro-slice.lit img { opacity: 0.95; }
/* The photos sit behind the strips like views through windows (--look-x/y
   follow the mouse, see the chapters below). */
.is-motion .pro-slice img { translate: calc(var(--look-x, 0) * -20px) calc(var(--look-y, 0) * -14px); }

/* Pointing at a holding in the list opens its strip wider. */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .pro-slice { transition: flex-grow 0.9s cubic-bezier(0.2, 0.8, 0.2, 1); }
  .pro-slice.lit { flex-grow: 2.6; }
}

.pro-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(11, 15, 22, 0.55) 0%, rgba(11, 15, 22, 0.15) 30%, rgba(11, 15, 22, 0.9) 100%),
    linear-gradient(90deg, rgba(11, 15, 22, 0.75) 0%, rgba(11, 15, 22, 0) 70%);
}
.pro-dim {
  position: absolute;
  inset: 0;
  background: var(--ink);
  opacity: 0;
}

.pro-fg { position: absolute; inset: 0; }

.pro-content {
  position: absolute;
  left: 8vw;
  right: max(8vw, 80px);
  bottom: 13vh;
  max-width: 900px;
}

.pro-title {
  margin: 24px 0 26px;
  font-family: var(--font-display);
  font-size: clamp(52px, 8.2vw, 128px);
  font-weight: 300;
  line-height: 0.95;
  letter-spacing: -0.01em;
}
.pro-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;
}
.pro-line > * { display: block; }
.pro-title em { font-style: italic; color: var(--paper-60); }

.pro-intro {
  max-width: 470px;
  margin: 0;
  font-size: 15px;
  font-weight: 300;
  line-height: 1.75;
  color: var(--paper-80);
}

.pro-index {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 26px;
  margin: 36px 0 0;
  padding: 0;
  list-style: none;
}
.pro-index button {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 8px 0;
  border: 0;
  border-bottom: 1px solid transparent;
  background: none;
  color: var(--paper-80);
  font-family: var(--font-body);
  font-size: 13px;
  cursor: pointer;
  transition: color 0.25s ease, border-color 0.25s ease;
}
.pro-index button:hover { color: var(--paper); border-color: var(--paper-30); }
.pro-index-num {
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--accent);
}

.pro-cue {
  position: absolute;
  right: 8vw;
  bottom: 13vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  font-size: 10px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--paper-60);
}
.pro-cue span { writing-mode: vertical-rl; }
.pro-cue i {
  display: block;
  width: 1px;
  height: 56px;
  background: linear-gradient(var(--paper), transparent);
  transform-origin: top;
}
@media (prefers-reduced-motion: no-preference) {
  .pro-cue i { animation: cue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
}

@keyframes cue {
  0% { transform: scaleY(0); opacity: 1; }
  60% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(1); opacity: 0; }
}

/* Entrance on first paint. Plain CSS, so it runs before (and without) JavaScript. */
@media (prefers-reduced-motion: no-preference) {
  .pro-slice {
    animation: slice-down 1.3s cubic-bezier(0.7, 0, 0.2, 1) both;
    animation-delay: calc(var(--i) * 90ms);
  }
  .pro-slice:nth-child(even) { animation-name: slice-up; }
  .pro-slice img {
    animation: slice-settle 2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
    animation-delay: calc(var(--i) * 90ms);
  }
  .pro-line > * { animation: line-rise 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.55s both; }
  .pro-line + .pro-line > * { animation-delay: 0.7s; }
  .pro-eyebrow { animation: fade-up 0.9s ease 0.4s both; }
  .pro-intro { animation: fade-up 0.9s ease 0.95s both; }
  .pro-index { animation: fade-up 0.9s ease 1.1s both; }
  .pro-cue { animation: fade-up 0.9s ease 1.4s both; }
}

@keyframes slice-down { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
@keyframes slice-up { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
@keyframes slice-settle { from { transform: scale(1.25); } to { transform: none; } }
@keyframes line-rise { from { transform: translateY(105%); } to { transform: none; } }
@keyframes fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* ── CHAPTERS: plain page layout (no JS / reduced motion) ── */
.chapter {
  position: relative;
  overflow: hidden;
  background: var(--ink);
}
.ch-stage {
  position: relative;
  padding: 16vh 8vw 14vh;
}
.ch-backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.45;
}
.ch-vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(11, 15, 22, 0.9) 0%, rgba(11, 15, 22, 0.55) 40%, rgba(11, 15, 22, 0.1) 75%),
    radial-gradient(ellipse 80% 75% at 62% 50%, rgba(11, 15, 22, 0) 40%, rgba(11, 15, 22, 0.75) 100%);
}
.ch-bignum { display: none; }

.ch-intro { position: relative; max-width: 620px; }

.ch-name {
  margin: 18px 0;
  font-family: var(--font-display);
  font-size: clamp(44px, 6.2vw, 100px);
  font-weight: 300;
  line-height: 0.98;
  letter-spacing: -0.01em;
}
/* Japanese glyphs are about twice as wide as Latin ones at the same size. */
.ch-name:lang(ja) {
  font-size: clamp(34px, 4.2vw, 66px);
  line-height: 1.15;
}

.ch-place {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 14px;
  color: var(--paper);
}
.ch-place-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

.ch-coords {
  margin: 8px 0 0 16px;
  font-size: 11px;
  letter-spacing: 0.16em;
  font-variant-numeric: tabular-nums;
  color: var(--paper-60);
}

.ch-text {
  max-width: 470px;
  margin: 22px 0 0;
  font-size: 15px;
  font-weight: 300;
  line-height: 1.75;
  color: var(--paper-80);
}

.ch-space {
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
  margin: 48px 0 40px;
}

.ch-frame {
  position: relative;
  margin: 0;
  background: var(--ink-2);
  box-shadow: 0 40px 80px -24px rgba(0, 0, 0, 0.7);
}
.tour:not(.is-motion) .ch-frame { aspect-ratio: 4 / 3 !important; }
.ch-frame::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid rgba(243, 239, 231, 0.12);
  pointer-events: none;
}
/* Keeps the photo inside the frame while it settles from a zoom. */
.ch-frame-img {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.ch-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ch-frame figcaption { display: none; }

.ch-outro { position: relative; }
.ch-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}
.ch-next {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 36px 0 0;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--paper-60);
}
.ch-next b {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
  color: var(--paper);
}
.ch-next-line { display: none; }

.ch-shade {
  position: absolute;
  inset: 0;
  background: var(--ink);
  opacity: 0;
  pointer-events: none;
}

/* ── CHAPTERS: 3D tour ─────────────────────────────────── */
.is-motion .chapter {
  --sx: 26vw;
  --sy: 21vh;
  height: 100vh;
}
.is-motion .ch-stage {
  position: absolute;
  inset: 0;
  padding: 0;
  /* It shrinks as the next chapter arrives; without this Chrome re-renders
     the whole 3D scene at the new size (a 50–100ms hitch). */
  will-change: transform;
}
/* --look-x / --look-y (-1…1) follow the mouse. Layers further back move with
   it and nearer ones against it; the individual `translate` property keeps
   this apart from the transforms GSAP animates. */
.is-motion .ch-backdrop {
  opacity: 0.6;
  transform-origin: 62% 50%;
  translate: calc(var(--look-x, 0) * 18px) calc(var(--look-y, 0) * 12px);
}

.is-motion .ch-bignum {
  position: absolute;
  top: 5vh;
  left: 4vw;
  display: block;
  font-family: var(--font-display);
  font-size: 44vh;
  font-weight: 300;
  line-height: 0.8;
  color: transparent;
  -webkit-text-stroke: 1px rgba(243, 239, 231, 0.13);
  pointer-events: none;
  user-select: none;
  translate: calc(var(--look-x, 0) * 26px) calc(var(--look-y, 0) * 16px);
}
.is-motion .ch-bignum > span { display: block; }

/* --sway (set per frame while travelling) swings the vanishing point and banks
   the view; --fov shortens the perspective at speed; --aim-x/y follow the
   mouse (set on the current chapter only). */
.is-motion .ch-space {
  position: absolute;
  inset: 0;
  display: block;
  margin: 0;
  perspective: calc(var(--fov, 1000) * 1px);
  perspective-origin:
    calc(50% + var(--sway, 0) * 1% + var(--aim-x, 0) * 4%)
    calc(50% + var(--aim-y, 0) * 4%);
  rotate: calc(var(--sway, 0) * -0.2deg);
  pointer-events: none;
}

.is-motion .ch-frame {
  position: absolute;
  top: calc(50% + var(--fy, 0) * var(--sy));
  left: calc(50% + var(--fx, 0) * var(--sx));
  visibility: hidden;
  opacity: 0;
}
.is-motion .ch-frame.is-land { width: min(30vw, 540px); }
.is-motion .ch-frame.is-port { width: min(19vw, 340px); }
.is-motion .ch-frame.is-cover {
  --fx: 0.62;
  --fy: 0;
  width: auto;
  height: min(72vh, 780px);
  visibility: visible;
  opacity: 1;
}
.is-motion .ch-frame figcaption {
  position: absolute;
  top: 100%;
  left: 0;
  display: block;
  padding-top: 10px;
  font-size: 10px;
  letter-spacing: 0.2em;
  color: var(--paper-60);
}

.is-motion .ch-intro {
  position: absolute;
  bottom: 13vh;
  left: 8vw;
  z-index: 3;
  max-width: min(560px, 46vw);
  translate: calc(var(--look-x, 0) * -8px) calc(var(--look-y, 0) * -6px);
}
/* Inline spans can't be transformed. */
.is-motion .ch-coords-in { display: inline-block; }
.is-motion .ch-text-in { display: block; }

/* The title, split into characters for its entrance (only in the tour). Each
   word masks its characters as they rise. */
.ch-name :deep(.split-word) {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  white-space: nowrap;
  /* Room inside the mask for accents and descenders, without moving the text. */
  padding: 0.12em 0.04em 0.16em;
  margin: -0.12em -0.04em -0.16em;
}
.ch-name :deep(.split-char) { display: inline-block; }
.ch-name :deep(.split-label) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.is-motion .ch-outro {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 6vw;
  text-align: center;
  background: radial-gradient(closest-side, rgba(11, 15, 22, 0.65), rgba(11, 15, 22, 0));
  visibility: hidden;
  opacity: 0;
}
.is-motion .ch-outro .eyebrow { justify-content: center; }
.is-motion .ch-actions { justify-content: center; margin-top: 24px; }
.is-motion .ch-next { align-items: center; margin-top: 44px; }
.is-motion .ch-next-line {
  display: block;
  width: 1px;
  height: 44px;
  margin-top: 6px;
  background: linear-gradient(var(--paper-60), transparent);
  transform-origin: top;
  animation: cue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

/* ── CLOSING ───────────────────────────────────────────── */
.finale {
  position: relative;
  background: var(--ink);
  padding: 18vh 8vw 14vh;
}
.fin-inner { max-width: 1280px; margin: 0 auto; }
.fin-head { max-width: 640px; }
.fin-title {
  margin: 22px 0 22px;
  font-family: var(--font-display);
  font-size: clamp(42px, 5.6vw, 84px);
  font-weight: 300;
  line-height: 1;
}
.fin-title em { font-style: italic; color: var(--paper-60); }
.fin-title:lang(ja) {
  font-size: clamp(32px, 3.8vw, 58px);
  line-height: 1.25;
}
.fin-text {
  max-width: 460px;
  margin: 0;
  font-size: 15px;
  font-weight: 300;
  line-height: 1.75;
  color: var(--paper-80);
}

.fin-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
  margin: 64px 0 56px;
  padding: 0;
  list-style: none;
}
.fin-card {
  display: flex;
  flex-direction: column;
  color: var(--paper);
  text-decoration: none;
}
.fin-img {
  display: block;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  margin-bottom: 14px;
  background: var(--ink-2);
}
.fin-img img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
  /* --zoom settles the photo as it is revealed (the hover uses transform). */
  scale: var(--zoom, 1);
  transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s ease;
}
.fin-card:hover .fin-img img { transform: scale(1.06); opacity: 1; }
.fin-num {
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
}
.fin-name {
  margin-top: 6px;
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1.15;
}
.fin-name:lang(ja) { font-size: 17px; line-height: 1.4; }
.fin-place {
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--paper-60);
}

.fin-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.fin-restart {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  margin-left: auto;
  padding: 0 4px;
  border: 0;
  background: none;
  color: var(--paper-60);
  font-family: var(--font-body);
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.25s ease;
}
.fin-restart:hover { color: var(--paper); }

/* ── Smaller screens ───────────────────────────────────── */
@media (max-width: 1100px) {
  .fin-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 760px) {
  .hud-rail { right: 16px; height: 40vh; }
  .rail-label { display: none; }
  .hud-coords { bottom: 16px; left: 16px; flex-direction: column; gap: 2px; font-size: 10px; }

  .pro-content { left: 6vw; right: 6vw; bottom: 10vh; }
  .pro-title { font-size: clamp(42px, 12vw, 64px); }
  /* Clear of the chat bubble and page buttons stacked in the bottom-right corner. */
  .pro-intro,
  .pro-index { padding-right: 56px; }
  .pro-intro { font-size: 14px; }
  .pro-index { gap: 0 18px; margin-top: 24px; }
  .pro-index button { font-size: 12px; }
  .pro-cue { display: none; }

  .ch-stage { padding: 14vh 6vw 12vh; }
  .ch-vignette {
    background:
      linear-gradient(0deg, rgba(11, 15, 22, 0.95) 0%, rgba(11, 15, 22, 0.75) 38%, rgba(11, 15, 22, 0.1) 70%),
      radial-gradient(ellipse 90% 70% at 50% 35%, rgba(11, 15, 22, 0) 40%, rgba(11, 15, 22, 0.7) 100%);
  }
  .ch-name { font-size: clamp(38px, 11vw, 56px); margin: 14px 0; }
  .ch-text { font-size: 14px; margin-top: 16px; }
  .ch-space { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }

  .is-motion .chapter { --sx: 20vw; --sy: 24vh; }
  .is-motion .ch-stage { padding: 0; }
  .is-motion .ch-bignum { top: 9vh; left: 5vw; font-size: 26vh; }
  .is-motion .ch-frame.is-land { width: 66vw; }
  .is-motion .ch-frame.is-port { width: 44vw; }
  /* Leaves about 500px for the nav and the chapter text below it, so the two
     don't overlap on short phones. */
  .is-motion .ch-frame.is-cover { --fx: 0; --fy: -0.6; height: clamp(150px, calc(100vh - 500px), 38vh); }
  .is-motion .ch-frame.is-cover figcaption { display: none; }
  /* right: clear of the chat bubble and page buttons in the bottom-right corner. */
  .is-motion .ch-intro { left: 6vw; right: 80px; bottom: 8vh; max-width: none; }
  .is-motion .ch-text-in {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    overflow: hidden;
  }

  .finale { padding: 14vh 6vw 12vh; }
  .fin-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 12px; margin: 44px 0; }
  .fin-name { font-size: 20px; }
  .fin-restart { margin-left: 0; }
}
</style>
