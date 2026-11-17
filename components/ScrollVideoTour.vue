<script setup lang="ts">
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useLanguageStore } from '~/stores/languageStore'

/**
 * Full-screen video tour: scrolling the page scrubs through the video.
 * Used by the pages in pages/tour/.
 */
const props = defineProps<{
  title: string
  src: string
  /** Where the back button goes when the tour was opened directly (search, shared link). */
  backTo: string
}>()

const languageStore = useLanguageStore()
const labels = computed(() =>
  languageStore.selectedLanguage === 'English'
    ? { scroll: 'Scroll down', back: 'Back' }
    : { scroll: 'スクロール', back: '戻る' },
)

// Hide the scrollbar on this page only (it is removed again when leaving).
useHead({ htmlAttrs: { class: 'tour-no-scrollbar' } })

const router = useRouter()
const wrapperEl = ref<HTMLElement | null>(null)
const titleEl = ref<HTMLElement | null>(null)
const videoEl = ref<HTMLVideoElement | null>(null)

let ctx: gsap.Context | null = null
let setupScrub: (() => void) | null = null

function goBack() {
  // history.state.back is set when the visitor arrived from another page of this site.
  if (window.history.state?.back) router.back()
  else router.push(props.backTo)
}

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  const video = videoEl.value
  const title = titleEl.value
  if (!video || !title) return

  ctx = gsap.context(() => {
    gsap.fromTo(title, { rotationX: -90, opacity: 0 }, { rotationX: 0, opacity: 1, duration: 1.5, ease: 'power3.out' })

    const floatTween = gsap.to(title, { y: '-=10', repeat: -1, yoyo: true, duration: 2, ease: 'sine.inOut' })

    // Hide the title as soon as the visitor starts scrolling.
    ScrollTrigger.create({
      start: 1,
      onUpdate: (self) => {
        if (self.scroll() > 0) {
          gsap.set(title, { opacity: 0 })
          floatTween.kill()
        }
      },
    })
  })

  setupScrub = () => {
    ctx?.add(() => {
      const playhead = { time: 0 }
      gsap.timeline({
        scrollTrigger: {
          trigger: wrapperEl.value,
          start: 'top top',
          // The wrapper is taller than the scrollable distance, so end when its
          // bottom reaches the bottom of the screen to play the whole video.
          end: 'bottom bottom',
          scrub: 0.5,
        },
      }).to(playhead, {
        time: video.duration,
        ease: 'none',
        onUpdate: () => { video.currentTime = playhead.time },
      })
    })
  }

  // The <video> is in the prerendered HTML, so its metadata has often loaded
  // before this code runs and 'loadedmetadata' will not fire again.
  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) setupScrub()
  else video.addEventListener('loadedmetadata', setupScrub, { once: true })
})

onBeforeUnmount(() => {
  if (setupScrub) videoEl.value?.removeEventListener('loadedmetadata', setupScrub)
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <div ref="wrapperEl" class="video-scroll-wrapper">
    <div class="video-scroll-container">
      <h1 ref="titleEl" class="title-3d">{{ title }}</h1>
      <div class="scroll-prompt">
        <span>{{ labels.scroll }}</span>
        <div class="arrow" />
      </div>
      <v-btn rounded="lg" class="back-btn" icon :aria-label="labels.back" @click="goBack">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
        </svg>
      </v-btn>

      <!-- Encoded with a keyframe every 8 frames so scrubbing stays smooth. -->
      <video ref="videoEl" class="fullscreen-video" muted playsinline preload="auto">
        <source :src="src" type="video/mp4" />
      </video>
    </div>

    <div class="scroll-space" />
  </div>
</template>

<style>
html.tour-no-scrollbar {
  scrollbar-width: none;
}

html.tour-no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>

<style scoped>
.back-btn {
  position: fixed;
  top: 16px;
  left: 16px;
  z-index: 10;
}

.video-scroll-wrapper {
  position: relative;
  width: 100%;
}

.video-scroll-container {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* Controls how far you scroll to get through the video. */
.scroll-space {
  height: 500vh;
}

.fullscreen-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scroll-prompt {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  color: white;
  text-align: center;
  font-size: 14px;
  letter-spacing: 1px;
  animation: fadeMove 2s infinite;
}

.scroll-prompt .arrow {
  margin: 8px auto 0;
  width: 12px;
  height: 12px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(45deg);
}

@keyframes fadeMove {
  0% { opacity: 0; transform: translate(-50%, 0); }
  50% { opacity: 1; transform: translate(-50%, -8px); }
  100% { opacity: 0; transform: translate(-50%, 0); }
}

.title-3d {
  margin: 0;
  font-weight: normal;
  color: darkgrey;
  white-space: nowrap;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: clamp(1.75rem, 8vw, 3em);
  font-family: sans-serif;
  letter-spacing: 0.1em;
  transition: 0.3s;
  text-shadow: 1px 1px 0 grey, 1px 2px 0 grey, 1px 3px 0 grey, 1px 4px 0 grey,
    1px 5px 0 grey, 1px 6px 0 grey, 1px 7px 0 grey, 1px 8px 0 grey,
    5px 13px 15px black;
}

.title-3d:hover {
  transition: 0.3s;
  transform: scale(1.1) translate(-50%, -50%);
  text-shadow: 1px -1px 0 grey, 1px -2px 0 grey, 1px -3px 0 grey,
    1px -4px 0 grey, 1px -5px 0 grey, 1px -6px 0 grey, 1px -7px 0 grey,
    1px -8px 0 grey, 5px -13px 15px black, 5px -13px 25px #808080;
}
</style>
