<template>
  <div
    v-if="open"
    ref="root"
    class="gc-overlay"
    role="dialog"
    aria-modal="true"
    :aria-label="labels.dialog"
  >
    <div class="gc-backdrop" @click="close" />

    <div class="gc-snow" aria-hidden="true">
      <span v-for="n in SNOWFLAKES" :key="n" class="gc-flake" />
    </div>

    <div class="gc-stage">
      <div class="gc-glow" aria-hidden="true" />
      <div class="gc-card">
        <div class="gc-card-inner">
          <img
            :src="IMAGE_SRC"
            alt="Season's Greetings. Warm wishes for a joyful holiday season and a prosperous New Year. From Eishi Partners."
            width="1672"
            height="941"
            class="gc-image"
          />
          <div class="gc-shine" aria-hidden="true" />
        </div>
        <button ref="closeBtn" type="button" class="gc-close" :aria-label="labels.close" @click="close">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { useLanguageStore } from '~/stores/languageStore'

// Opens once `ready` turns true (the layout passes "splash finished").
const props = defineProps<{ ready: boolean }>()

const IMAGE_SRC = '/eishi/seasons-greetings.webp'
// Shown once per browser session, so it doesn't pop up on every reload.
const SEEN_KEY = 'greetingCardSeen'
const SNOWFLAKES = 36

const languageStore = useLanguageStore()
const labels = computed(() =>
  languageStore.selectedLanguage === 'English'
    ? { dialog: "Season's Greetings", close: 'Close' }
    : { dialog: '季節のご挨拶', close: '閉じる' },
)

const lenis = getCurrentInstance()?.appContext.config.globalProperties.$lenis

const open = ref(false)
const root = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLButtonElement | null>(null)

let ctx: gsap.Context | null = null
let closing = false
let lastFocused: HTMLElement | null = null
let shouldShow = false
let imageReady: Promise<void> = Promise.resolve()

function hasSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }
}

function lockScroll(lock: boolean) {
  document.documentElement.style.overflow = lock ? 'hidden' : ''
  if (lock) lenis?.stop()
  else lenis?.start()
}

onMounted(() => {
  shouldShow = !hasSeen()
  if (!shouldShow) return
  // Start downloading while the splash screen is still playing.
  const preload = new Image()
  preload.src = IMAGE_SRC
  imageReady = preload.decode().catch(() => {})
})

watch(
  () => props.ready,
  async (ready) => {
    if (!ready || !shouldShow || open.value) return
    shouldShow = false
    await imageReady
    markSeen()
    lastFocused = document.activeElement as HTMLElement | null
    open.value = true
    lockScroll(true)
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    playIntro()
  },
)

function playIntro() {
  if (!root.value) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  ctx = gsap.context(() => {
    if (reduceMotion) {
      gsap.from(root.value, { opacity: 0, duration: 0.4, ease: 'power1.out' })
      gsap.set(['.gc-snow', '.gc-shine'], { display: 'none' })
      closeBtn.value?.focus({ preventScroll: true })
      return
    }

    gsap.set('.gc-card', { transformPerspective: 1400, transformOrigin: '50% 100%' })

    const tl = gsap.timeline({
      onComplete: () => closeBtn.value?.focus({ preventScroll: true }),
    })

    tl.from('.gc-backdrop', { opacity: 0, duration: 0.6, ease: 'power2.out' })
      .from('.gc-card', {
        opacity: 0,
        y: 90,
        scale: 0.82,
        rotationX: 28,
        duration: 1.3,
        ease: 'expo.out',
      }, '-=0.3')
      .from('.gc-glow', { opacity: 0, scale: 0.5, duration: 1.4, ease: 'power2.out' }, '<0.2')
      .from('.gc-snow', { opacity: 0, duration: 1.2, ease: 'power1.out' }, '<')
      .from('.gc-close', { opacity: 0, scale: 0.4, rotation: -120, duration: 0.6, ease: 'back.out(2)', clearProps: 'all' }, '-=0.7')
      .fromTo('.gc-shine', { xPercent: -130 }, { xPercent: 130, duration: 1.3, ease: 'power2.inOut' }, '-=0.6')

    // Ambient loops once the card has landed.
    tl.add(() => {
      gsap.to('.gc-card', { y: -8, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.gc-glow', { opacity: 0.55, scale: 0.94, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.fromTo('.gc-shine', { xPercent: -130 }, {
        xPercent: 130, duration: 1.4, ease: 'power2.inOut', repeat: -1, repeatDelay: 4.5,
      })
    })

    startSnow()
  }, root.value)
}

function startSnow() {
  const fall = window.innerHeight + 40
  gsap.utils.toArray<HTMLElement>('.gc-flake').forEach((flake) => {
    const size = gsap.utils.random(2, 6)
    gsap.set(flake, {
      left: `${gsap.utils.random(0, 100)}%`,
      width: size,
      height: size,
      opacity: gsap.utils.random(0.35, 0.9),
      y: -20,
    })
    // Random progress so the screen is already full of snow, not one wave.
    gsap.to(flake, { y: fall, duration: gsap.utils.random(7, 15), ease: 'none', repeat: -1 })
      .progress(Math.random())
    gsap.to(flake, {
      x: `+=${gsap.utils.random(-40, 40)}`,
      duration: gsap.utils.random(2, 4),
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
  })
}

function close() {
  if (closing || !root.value) return
  closing = true

  const finish = () => {
    ctx?.revert()
    ctx = null
    open.value = false
    closing = false
    lockScroll(false)
    window.removeEventListener('keydown', onKeydown)
    lastFocused?.focus?.({ preventScroll: true })
  }

  gsap.timeline({ onComplete: finish })
    .to(root.value.querySelector('.gc-card'), {
      opacity: 0,
      y: 50,
      scale: 0.9,
      duration: 0.45,
      ease: 'power2.in',
      overwrite: true,
    })
    .to(root.value, { opacity: 0, duration: 0.4, ease: 'power2.out' }, '-=0.15')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'Tab') {
    // The close button is the only control, so keep focus on it.
    e.preventDefault()
    closeBtn.value?.focus()
  }
}

onBeforeUnmount(() => {
  ctx?.revert()
  window.removeEventListener('keydown', onKeydown)
  if (open.value) lockScroll(false)
})
</script>

<style scoped>
.gc-overlay {
  position: fixed;
  inset: 0;
  /* Above the navigation bar (9999). */
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.gc-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, rgba(10, 40, 24, 0.72) 0%, rgba(3, 12, 8, 0.9) 100%);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.gc-snow {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.gc-flake {
  position: absolute;
  top: 0;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 6px rgba(255, 255, 255, 0.8);
}

.gc-stage {
  position: relative;
  /* 16:9 card that fits both the width and the height of the screen. */
  width: min(100%, 980px, calc(82vh * 1672 / 941));
  pointer-events: none;
}

.gc-glow {
  position: absolute;
  inset: -12%;
  background: radial-gradient(ellipse at center, rgba(232, 196, 104, 0.45) 0%, rgba(232, 196, 104, 0) 65%);
  filter: blur(20px);
}

.gc-card {
  position: relative;
  pointer-events: auto;
  will-change: transform;
}

.gc-card-inner {
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  border: 1px solid rgba(232, 196, 104, 0.55);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55), 0 0 0 4px rgba(232, 196, 104, 0.12);
}

.gc-image {
  display: block;
  width: 100%;
  height: auto;
}

.gc-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%, rgba(255, 236, 190, 0.35) 48%, rgba(255, 255, 255, 0.5) 50%, rgba(255, 236, 190, 0.35) 52%, transparent 65%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.gc-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid rgba(232, 196, 104, 0.7);
  background: rgba(8, 40, 24, 0.65);
  color: #f3dc9b;
  cursor: pointer;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  transition: background-color 0.2s, color 0.2s;
}

.gc-close svg { transition: transform 0.25s ease; }

.gc-close:hover {
  background: rgba(232, 196, 104, 0.9);
  color: #0b2a1a;
}

.gc-close:hover svg { transform: rotate(90deg); }

.gc-close:focus-visible {
  outline: 2px solid #f3dc9b;
  outline-offset: 3px;
}

@media (max-width: 600px) {
  .gc-card-inner { border-radius: 10px; }
  .gc-close {
    top: 8px;
    right: 8px;
    width: 32px;
    height: 32px;
  }
}
</style>
