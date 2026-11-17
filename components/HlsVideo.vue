<template>
  <video
    ref="videoEl"
    :autoplay="autoplay"
    :loop="loop"
    :muted="muted"
    :playsinline="playsinline"
    :preload="preload"
    :class="$attrs.class"
    :style="$attrs.style"
    :poster="poster"
  />
</template>

<script>
export default {
  name: 'HlsVideo',
  inheritAttrs: false,

  props: {
    src:         { type: String, required: true },
    autoplay:    { type: Boolean, default: true },
    loop:        { type: Boolean, default: true },
    muted:       { type: Boolean, default: true },
    playsinline: { type: Boolean, default: true },
    preload:     { type: String,  default: 'metadata' },
    poster:      { type: String,  default: '' },
  },

  data() {
    return { hls: null }
  },

  mounted() {
    this.watchVisibility()
    this.initHls()
  },

  beforeUnmount() {
    this.unmounted = true
    this.observer?.disconnect()
    this.destroyHls()
  },

  watch: {
    src(val) {
      this.destroyHls()
      this.initHls()
    },
  },

  methods: {
    // Background videos stop playing and downloading while scrolled out of
    // view (they otherwise keep streaming in the background, competing with the
    // rest of the page on slow connections) and resume when they come back.
    watchVisibility() {
      const video = this.$refs.videoEl
      this.onScreen = true
      if (!this.autoplay || !video || !('IntersectionObserver' in window)) return
      this.observer = new IntersectionObserver(([entry]) => {
        this.onScreen = entry.isIntersecting
        if (entry.isIntersecting) {
          this.hls?.startLoad()
          if (this.hls || video.src) video.play().catch(() => {})
        } else {
          video.pause()
          this.hls?.stopLoad()
        }
      })
      this.observer.observe(video)
    },

    async initHls() {
      const video = this.$refs.videoEl
      if (!video) return

      const src = this.src
      // hls.js is only fetched when a video is actually on the page, so it
      // doesn't weigh down pages without one.
      const { default: Hls } = await import('hls.js')
      if (this.unmounted || src !== this.src) return

      if (Hls.isSupported()) {
        this.hls = new Hls({
          // Wait for the video to be on screen (see watchVisibility).
          autoStartLoad: this.onScreen,
          startLevel: -1,
          // These are looping background videos; 10s of buffer is plenty and
          // leaves bandwidth for the rest of the page.
          maxBufferLength: 10,
          // FastPix's cdn.fastpix.io answers with a 301 to cdn.fastpix.com that
          // lacks CORS headers, so browsers block every segment. Request the
          // final host directly.
          xhrSetup(xhr, url) {
            xhr.open('GET', url.replace('//cdn.fastpix.io/', '//cdn.fastpix.com/'), true)
          },
        })
        this.hls.loadSource(this.src)
        this.hls.attachMedia(video)
        this.hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
          // Phones get at most ~540p. The 1080p stream would otherwise compete
          // with the page itself on mobile data.
          if (window.matchMedia('(max-width: 767px)').matches) {
            const cap = data.levels.reduce((best, level, i) => (level.height && level.height <= 540 ? i : best), -1)
            if (cap >= 0) this.hls.autoLevelCapping = cap
          }
          if (this.autoplay && this.onScreen) video.play().catch(() => {})
        })
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari native HLS
        video.src = this.src
        if (this.autoplay && this.onScreen) video.play().catch(() => {})
      }
    },

    destroyHls() {
      if (this.hls) {
        this.hls.destroy()
        this.hls = null
      }
    },
  },
}
</script>
