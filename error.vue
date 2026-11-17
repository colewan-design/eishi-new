<script setup lang="ts">
import type { NuxtError } from '#app'
import { useLanguageStore } from '~/stores/languageStore'

const props = defineProps<{ error: NuxtError }>()

const languageStore = useLanguageStore()
const isNotFound = computed(() => props.error?.statusCode === 404)

const text = computed(() => {
  const english = languageStore.selectedLanguage === 'English'
  if (isNotFound.value) {
    return english
      ? { title: 'Page not found', body: 'The page you are looking for has moved or no longer exists.', home: 'Back to home', contact: 'Contact us' }
      : { title: 'ページが見つかりません', body: 'お探しのページは移動または削除された可能性があります。', home: 'ホームに戻る', contact: 'お問い合わせ' }
  }
  return english
    ? { title: 'Something went wrong', body: 'Please try again in a moment.', home: 'Back to home', contact: 'Contact us' }
    : { title: 'エラーが発生しました', body: 'しばらくしてから再度お試しください。', home: 'ホームに戻る', contact: 'お問い合わせ' }
})

useHead(() => ({
  htmlAttrs: { lang: languageStore.selectedLanguage === 'English' ? 'en-PH' : 'ja' },
  title: `${text.value.title} | EISHI Partners`,
  meta: [{ name: 'robots', content: 'noindex, follow' }],
}))

// When the error happens during app start-up (an unknown URL), this page's
// head tags are added while the first <head> render is still running and get
// dropped with it. Re-render once mounted so the title and robots tag apply.
const head = injectHead()
onMounted(() => {
  setTimeout(() => head.invalidate(), 0)
})

function goTo(path: string) {
  clearError({ redirect: path })
}
</script>

<template>
  <NuxtLayout>
    <section class="error-page">
      <p class="error-code">{{ error?.statusCode || 500 }}</p>
      <h1 class="error-title">{{ text.title }}</h1>
      <p class="error-body">{{ text.body }}</p>
      <div class="error-actions">
        <button type="button" class="error-btn primary" @click="goTo('/')">{{ text.home }}</button>
        <button type="button" class="error-btn" @click="goTo('/contact/')">{{ text.contact }}</button>
      </div>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error-page {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 140px 24px 80px;
  font-family: 'Inter', -apple-system, sans-serif;
}

.error-code {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: #ff385c;
  margin: 0 0 12px;
}

.error-title {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 600;
  color: #222222;
  margin: 0 0 12px;
}

.error-body {
  max-width: 460px;
  font-size: 1rem;
  line-height: 1.7;
  color: #6a6a6a;
  margin: 0 0 32px;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.error-btn {
  padding: 12px 24px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  border: 1px solid #222222;
  background: transparent;
  color: #222222;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.error-btn:hover,
.error-btn.primary {
  background: #222222;
  color: #ffffff;
}

.error-btn.primary:hover {
  background: #ff385c;
  border-color: #ff385c;
}
</style>
