<style>
.v-main {
  background-attachment: fixed;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}

html, body {
  min-height: 100%;
  margin: 0;
  padding: 0;
}

* { box-sizing: border-box; }

.v-btn:hover {
  transform: scale(1.05);
  transition: 0.2s;
}

/* The splash animates with CSS alone, so it starts with the first paint and
   always clears after about 1.6s, even when the JavaScript is slow or fails. */
.splash-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #ffffff;
  animation: splash-out 0.35s ease-in 1.3s forwards;
}

.splash-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.splash-logo {
  width: clamp(240px, 46vw, 520px);
  height: auto;
  object-fit: contain;
  display: block;
  animation: splash-logo-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.splash-loader-track {
  position: relative;
  width: clamp(180px, 30vw, 320px);
  height: 2px;
  background: rgba(0, 0, 0, 0.12);
  overflow: hidden;
  animation: splash-fade-in 0.4s ease-out 0.25s both;
}

.splash-loader-progress {
  position: absolute;
  inset: 0 auto 0 0;
  width: 100%;
  background: #000000;
  transform-origin: left center;
  transform: scaleX(0);
  animation: splash-progress 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.35s forwards;
}

@keyframes splash-logo-in {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}

@keyframes splash-fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes splash-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

@keyframes splash-out {
  to { opacity: 0; visibility: hidden; }
}

@media (prefers-reduced-motion: reduce) {
  .splash-logo,
  .splash-loader-track { animation: none; }
  .splash-loader-progress { animation: none; transform: scaleX(1); }
  .splash-screen { animation-delay: 0.5s; }
}

@media (max-width: 700px) {
  .splash-stage {
    gap: 28px;
  }

  .splash-logo {
    width: min(78vw, 340px);
  }
}

.page-scrim {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 998;
}

.content-disabled {
  pointer-events: none;
  user-select: none;
}

.fab-group {
  position: fixed;
  bottom: 24px;
  right: 20px;
  z-index: 1050;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.fab-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid #dddddd;
  color: #222222;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: rgba(0,0,0,0.02) 0 0 0 1px, rgba(0,0,0,0.04) 0 2px 6px 0, rgba(0,0,0,0.10) 0 4px 8px 0;
  transition: color 0.2s, border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  position: relative;
  overflow: hidden;
}

.fab-btn:hover {
  color: #ff385c;
  border-color: #ff385c;
  box-shadow: rgba(0,0,0,0.02) 0 0 0 1px, rgba(0,0,0,0.06) 0 4px 10px 0, rgba(0,0,0,0.12) 0 6px 14px 0;
  transform: translateY(-2px);
}

.fab-audio.active { border-color: #ff385c; color: #ff385c; }

.fab-audio-bar {
  position: absolute;
  bottom: 7px;
  right: 7px;
  display: flex;
  align-items: flex-end;
  gap: 1.5px;
}

.fab-audio-bar span {
  width: 2px;
  background: #ff385c;
  border-radius: 1px;
  animation: eq-bar 0.9s ease-in-out infinite alternate;
}

.fab-audio-bar span:nth-child(1) { height: 4px; animation-delay: 0s; }
.fab-audio-bar span:nth-child(2) { height: 7px; animation-delay: 0.15s; }
.fab-audio-bar span:nth-child(3) { height: 5px; animation-delay: 0.3s; }
.fab-audio-bar span:nth-child(4) { height: 3px; animation-delay: 0.1s; }

@keyframes eq-bar {
  from { transform: scaleY(0.4); }
  to   { transform: scaleY(1.2); }
}

.fab-slide-enter-active { transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1); }
.fab-slide-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.fab-slide-enter-from, .fab-slide-leave-to { opacity: 0; transform: translateY(10px) scale(0.85); }
</style>

<template>
  <v-app>
    <!-- Splash screen -->
    <div v-if="showSplash" ref="splash" class="splash-screen" aria-hidden="true">
      <div class="splash-stage">
        <img src="/eishi/eishi_logo-removebg-preview.webp" alt="Eishi" class="splash-logo" />
        <div class="splash-loader-track">
          <span class="splash-loader-progress" />
        </div>
      </div>
    </div>

    <!-- Holiday greeting card, opens once the splash screen has finished -->
    <GreetingCardModal :ready="!showSplash && showLayout" />

    <!-- FAB group -->
    <div class="fab-group">
      <transition name="fab-slide">
        <button v-show="showScrollTop" class="fab-btn" @click="scrollToTop" aria-label="Scroll to top">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
        </button>
      </transition>
      <button class="fab-btn fab-audio" :class="{ active: !isMuted }" @click="toggleAudio" :aria-label="isMuted ? 'Play music' : 'Mute music'">
        <svg v-if="isMuted" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        </svg>
        <span class="fab-audio-bar" v-if="!isMuted">
          <span /><span /><span /><span />
        </span>
      </button>
    </div>

    <!-- preload="none": the 5.9MB track only downloads once someone presses play -->
    <audio ref="bgm" src="/eishi/Music/sisiwit.mp3" loop preload="none" muted />

    <Navigation v-if="showLayout" :color="color" :flat="flat" />

    <div v-show="sideNavOpen" class="page-scrim" @click="sideNavOpen = false" />
    <v-main :class="{ 'content-disabled': sideNavOpen }">
      <slot />
    </v-main>
    <Footer v-if="showLayout" />
    <ChatBot />
  </v-app>
</template>

<script>
import { useLanguageStore } from '~/stores/languageStore'
import { mapState } from 'pinia'

export default {
  name: 'DefaultLayout',

  data: () => ({
    showScrollTop: false,
    showFloatingNav: false,
    sideNavOpen: false,
    showSplash: true,
    fab: null,
    color: '',
    flat: null,
    isMuted: true,
  }),

  computed: {
    ...mapState(useLanguageStore, ['selectedLanguage', 't']),
    showLayout() {
      const route = useRoute()
      return !['tour-cebu', 'tour-batangas'].includes(route.name)
    },
  },

  watch: {
    fab(value) {
      this.color = value ? 'secondary' : 'transparent'
      this.flat = !value
    },
  },

  mounted() {
    const top = window.pageYOffset || 0
    if (top <= 60) {
      this.color = 'transparent'
      this.flat = true
    }
    window.addEventListener('scroll', this.onScroll)
    this.waitForSplash()
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll)
  },

  methods: {
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },

    onScroll(e) {
      const scrollY = window.scrollY
      this.showFloatingNav = scrollY > window.innerHeight / 2
      this.showScrollTop = scrollY > 300
      const top = window.pageYOffset || e.target.scrollTop || 0
      this.fab = top > 60
    },

    // The splash fades out by itself (CSS). Once it has, remove it from the
    // page so `showSplash` turns false for anything waiting on it.
    waitForSplash() {
      const splash = this.$refs.splash
      const done = () => { this.showSplash = false }
      if (!splash || getComputedStyle(splash).visibility === 'hidden') return done()
      const fadeOut = splash.getAnimations?.().find(a => a.animationName === 'splash-out')
      if (fadeOut) {
        fadeOut.finished.then(done, done)
      } else {
        splash.addEventListener('animationend', (e) => {
          if (e.target === splash) done()
        })
      }
      // In case CSS animations don't run at all.
      setTimeout(done, 2500)
    },

    toggleAudio() {
      const audio = this.$refs.bgm
      if (!audio) return
      this.isMuted = !this.isMuted
      audio.muted = this.isMuted
      if (!this.isMuted) audio.play().catch(() => {})
    },
  },
}
</script>
