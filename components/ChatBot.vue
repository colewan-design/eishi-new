<template>
  <div class="chatbot-wrapper">
    <!-- Toggle bubble -->
    <button
      class="chat-bubble"
      :class="{ open: isOpen }"
      :aria-label="isOpen ? ui.close : ui.open"
      :aria-expanded="isOpen ? 'true' : 'false'"
      @click="toggle"
    >
      <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>

    <!-- Chat window -->
    <transition name="chat-pop">
      <div v-if="isOpen" class="chat-window">
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-avatar" aria-hidden="true">E</div>
            <div>
              <p class="chat-name">{{ ui.name }}</p>
              <p class="chat-status"><span class="status-dot" />{{ ui.status }}</p>
            </div>
          </div>
        </div>

        <div ref="bodyRef" class="chat-body" aria-live="polite">
          <div
            v-for="(msg, i) in messages"
            :key="i"
            class="msg-row"
            :class="msg.from"
          >
            <div v-if="msg.from === 'bot'" class="msg-avatar" aria-hidden="true">E</div>
            <div class="msg-bubble">
              <!-- Visitor text is shown as plain text, never as HTML. -->
              <span v-if="msg.from === 'user'">{{ msg.text }}</span>
              <template v-else>
                <!-- Bot answers are fixed strings from KB below. -->
                <span v-html="entry(msg.id).answer[lang]" />
                <template v-if="entry(msg.id).route">
                  <br /><br />
                  <NuxtLink class="chat-link" :to="entry(msg.id).route" @click="isOpen = false">
                    {{ entry(msg.id).routeLabel[lang] }} →
                  </NuxtLink>
                </template>
                <div v-if="entry(msg.id).chips.length" class="chip-row">
                  <button
                    v-for="chip in entry(msg.id).chips"
                    :key="chip"
                    class="chip"
                    @click="onChip(chip)"
                  >{{ CHIPS[chip][lang] }}</button>
                </div>
              </template>
            </div>
          </div>

          <div v-if="typing" class="msg-row bot">
            <div class="msg-avatar" aria-hidden="true">E</div>
            <div class="msg-bubble typing-bubble">
              <span class="dot" /><span class="dot" /><span class="dot" />
            </div>
          </div>
        </div>

        <div class="chat-input-row">
          <input
            v-model="userInput"
            class="chat-input"
            :placeholder="ui.placeholder"
            :aria-label="ui.placeholder"
            maxlength="500"
            @keydown.enter="onEnter"
          />
          <button class="send-btn" :aria-label="ui.send" :disabled="!userInput.trim()" @click="send">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapState } from 'pinia'
import { useLanguageStore } from '~/stores/languageStore'

const UI = {
  en: { open: 'Chat with us', close: 'Close chat', name: 'Eishi Assistant', status: 'Online', placeholder: 'Type a message…', send: 'Send' },
  ja: { open: 'チャットで質問する', close: 'チャットを閉じる', name: 'Eishiアシスタント', status: 'オンライン', placeholder: 'メッセージを入力…', send: '送信' },
}

const CHIPS = {
  holdings:   { en: 'Our Holdings',      ja: '事業一覧' },
  contact:    { en: 'Contact Us',        ja: 'お問い合わせ' },
  partner:    { en: 'Become a Partner',  ja: 'パートナーになる' },
  about:      { en: 'About Eishi',       ja: 'Eishiについて' },
  feedMill:   { en: 'Feed Mill',         ja: '飼料工場' },
  carRental:  { en: 'Car Rental',        ja: 'レンタカー事業' },
  poultry:    { en: 'Poultry Farm',      ja: '養鶏場' },
  pangasinan: { en: 'Pangasinan Farm',   ja: 'パンガシナン農場' },
  kalinga:    { en: 'Residential Lands', ja: '住宅用地' },
  cebu:       { en: 'Cebu Condominium',  ja: 'セブのコンドミニアム' },
}

// A chip answers with the entry of the same id. Typed text gets the entry
// whose keyword matches (the longest matching keyword wins).
const KB = {
  welcome: {
    keys: [],
    answer: {
      en: 'Hi there! 👋 I\'m the Eishi Assistant. Ask me anything about our business holdings or how to get in touch.',
      ja: 'こんにちは！👋 Eishiアシスタントです。事業内容やお問い合わせ方法について、お気軽にご質問ください。',
    },
    chips: ['holdings', 'about', 'contact', 'partner'],
  },
  greeting: {
    keys: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'start', 'help', 'こんにちは', 'こんばんは', 'おはよう', 'はじめまして', 'よろしく', 'ヘルプ'],
    answer: {
      en: 'Hello! Welcome to Eishi Group. 👋<br/>How can I help you today?',
      ja: 'こんにちは！Eishiグループへようこそ。👋<br/>本日はどのようなご用件でしょうか？',
    },
    chips: ['holdings', 'contact', 'partner', 'about'],
  },
  about: {
    keys: ['about', 'who', 'what is eishi', 'company', 'group', '会社', '概要', 'eishiとは'],
    answer: {
      en: 'Eishi Group is a diversified Philippine holding company focused on <strong>agriculture, real estate, and transport</strong>. We operate across multiple provinces with a commitment to community development and sustainable growth.',
      ja: 'Eishiグループは、<strong>農業・不動産・運輸</strong>を中心に事業を展開するフィリピンの多角的なホールディングスです。複数の州で事業を運営し、地域社会の発展と持続的な成長に取り組んでいます。',
    },
    chips: ['holdings', 'contact'],
  },
  holdings: {
    keys: ['holdings', 'businesses', 'portfolio', 'all', 'list', '事業', '一覧', 'ポートフォリオ', '物件'],
    answer: {
      en: 'Our current portfolio spans <strong>6 business holdings</strong>:<br/><br/>🌾 Feed Mill — San Jose, Batangas<br/>🚗 Car Rental — Philippines<br/>🐔 Poultry Farm — San Jose, Batangas<br/>🌿 Pangasinan Farm — Balungao, Pangasinan<br/>🏠 Residential Lands — Tabuk, Kalinga<br/>🏢 Cebu Condominium — Cebu City',
      ja: '現在、<strong>6つの事業</strong>を展開しています：<br/><br/>🌾 飼料工場 — バタンガス州サンホセ<br/>🚗 レンタカー事業 — フィリピン<br/>🐔 養鶏場 — バタンガス州サンホセ<br/>🌿 パンガシナン農場 — パンガシナン州バルンガオ<br/>🏠 住宅用地 — カリンガ州タブク<br/>🏢 セブのコンドミニアム — セブ市',
    },
    chips: ['feedMill', 'carRental', 'poultry', 'pangasinan', 'kalinga', 'cebu'],
  },
  feedMill: {
    keys: ['feed mill', 'feedmill', 'feed', '飼料', '工場'],
    answer: {
      en: '🌾 <strong>Feed Mill</strong><br/>Located in <strong>San Jose, Batangas</strong>, our Feed Mill produces quality animal feeds supporting local poultry and livestock farms. It is a key part of our integrated agriculture operations.',
      ja: '🌾 <strong>飼料工場</strong><br/><strong>バタンガス州サンホセ</strong>にある飼料工場では、地域の養鶏・畜産農場向けに高品質な飼料を生産しています。当社の統合型農業事業の中核を担う施設です。',
    },
    chips: ['holdings', 'contact'],
  },
  carRental: {
    keys: ['car rental', 'car', 'rental', 'transport', 'vehicle', 'レンタカー', '車', '運輸'],
    answer: {
      en: '🚗 <strong>Car Rental</strong><br/>Our Car Rental service operates across the Philippines, providing reliable vehicles for individuals and businesses. We maintain a well-serviced fleet for comfortable and safe travel.',
      ja: '🚗 <strong>レンタカー事業</strong><br/>フィリピン国内で、個人・法人のお客様向けに信頼性の高い車両を提供しています。整備の行き届いた車両で、快適で安全な移動をサポートします。',
    },
    chips: ['holdings', 'contact'],
  },
  poultry: {
    keys: ['poultry', 'poultry farm', 'chicken', 'egg', 'batangas farm', '養鶏', '鶏', '卵', 'たまご'],
    answer: {
      en: '🐔 <strong>Poultry Farm — Batangas</strong><br/>Located in <strong>San Jose, Batangas</strong>, our poultry farm is an integrated egg-laying and production facility. It supports food security and local livelihoods in the region.',
      ja: '🐔 <strong>養鶏場 — バタンガス</strong><br/><strong>バタンガス州サンホセ</strong>にある、採卵から生産までを一貫して行う養鶏施設です。地域の食料安全保障と雇用を支えています。',
    },
    chips: ['holdings', 'contact'],
  },
  pangasinan: {
    keys: ['pangasinan', 'pangasinan farm', 'balungao', 'farm', 'パンガシナン', 'バルンガオ', '農場', '農地'],
    answer: {
      en: '🌿 <strong>Pangasinan Farm</strong><br/>Situated in <strong>Balungao, Pangasinan</strong>, this agricultural property spans <strong>240,500 sqm</strong>. It represents our commitment to expanding sustainable farming in Northern Luzon.',
      ja: '🌿 <strong>パンガシナン農場</strong><br/><strong>パンガシナン州バルンガオ</strong>に位置する<strong>240,500㎡</strong>の農業用地です。ルソン北部での持続可能な農業の拡大に向けた取り組みです。',
    },
    chips: ['holdings', 'contact'],
  },
  kalinga: {
    keys: ['kalinga', 'residential', 'lands', 'lots', 'tabuk', 'カリンガ', 'タブク', '住宅', '宅地', '土地'],
    answer: {
      en: '🏠 <strong>Residential Lands — Kalinga</strong><br/>Located in <strong>Tabuk, Kalinga</strong>, this development comprises <strong>42 lots</strong> for residential use. It supports community growth in the Cordillera region.',
      ja: '🏠 <strong>住宅用地 — カリンガ</strong><br/><strong>カリンガ州タブク</strong>にある<strong>42区画</strong>の住宅用地です。コルディリェラ地域のコミュニティの発展を支えます。',
    },
    chips: ['holdings', 'contact'],
  },
  cebu: {
    keys: ['cebu', 'condominium', 'condo', 'units', 'セブ', 'コンドミニアム', 'コンド', 'マンション'],
    answer: {
      en: '🏢 <strong>Cebu Condominium</strong><br/>Located in <strong>Cebu City</strong>, this property features <strong>1,016 residential units</strong>. It is part of our real estate expansion into the Visayas region.',
      ja: '🏢 <strong>セブのコンドミニアム</strong><br/><strong>セブ市</strong>にある<strong>1,016戸</strong>の住宅物件です。ビサヤ地域への不動産事業拡大の一環です。',
    },
    chips: ['holdings', 'contact'],
  },
  partner: {
    keys: ['partner', 'partnership', 'invest', 'investor', 'join', 'collaborate', 'パートナー', '提携', '投資', '協業', '出資'],
    answer: {
      en: 'We welcome partnerships and investment inquiries. Eishi Group is open to <strong>joint ventures, farm partnerships, and real estate collaborations</strong>.<br/><br/>Please reach out through our Contact page and our team will get back to you.',
      ja: 'パートナーシップや投資に関するご相談を歓迎しています。Eishiグループでは、<strong>合弁事業・農業パートナーシップ・不動産分野での協業</strong>を受け付けています。<br/><br/>お問い合わせページからご連絡いただければ、担当者よりご返信いたします。',
    },
    chips: ['contact', 'holdings'],
  },
  contact: {
    keys: ['contact', 'reach', 'email', 'phone', 'message', 'inquiry', 'inquire', 'get in touch', '問い合わせ', '問合せ', '連絡', '電話', 'メール', '相談'],
    answer: {
      en: '📬 <strong>Contact Eishi Group</strong><br/>You can reach us through our Contact page. Our team is ready to assist with property inquiries, partnership opportunities, and general questions.',
      ja: '📬 <strong>Eishiグループへのお問い合わせ</strong><br/>お問い合わせページからご連絡ください。物件に関するご相談、パートナーシップ、その他のご質問に対応いたします。',
    },
    chips: ['partner', 'holdings'],
    route: '/contact/',
    routeLabel: { en: 'Go to Contact Page', ja: 'お問い合わせページへ' },
  },
  location: {
    keys: ['location', 'where', 'address', 'province', '場所', '所在地', 'どこ', '住所', '拠点'],
    answer: {
      en: '📍 Our holdings are spread across the Philippines:<br/><br/>• Batangas — Feed Mill &amp; Poultry Farm<br/>• Pangasinan — Agricultural Farm<br/>• Kalinga — Residential Lands<br/>• Cebu City — Condominium<br/>• Philippines-wide — Car Rental',
      ja: '📍 フィリピン各地で事業を展開しています：<br/><br/>• バタンガス — 飼料工場・養鶏場<br/>• パンガシナン — 農業用地<br/>• カリンガ — 住宅用地<br/>• セブ市 — コンドミニアム<br/>• フィリピン全土 — レンタカー事業',
    },
    chips: ['holdings', 'contact'],
  },
  fallback: {
    keys: [],
    answer: {
      en: 'I\'m not sure about that one. Here are some things I can help with:',
      ja: 'すみません、そのご質問にはお答えできませんでした。以下の内容についてご案内できます：',
    },
    chips: ['about', 'holdings', 'contact', 'partner'],
  },
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function keyMatches(text, key) {
  // English keywords must match whole words ("hi" should not match "shipping").
  if (/^[a-z0-9 ]+$/.test(key)) {
    return new RegExp(`(^|[^a-z])${escapeRegExp(key)}([^a-z]|$)`).test(text)
  }
  return text.includes(key)
}

function matchKB(input) {
  const text = input.toLowerCase()
  let best = 'fallback'
  let bestLength = 0
  for (const [id, entry] of Object.entries(KB)) {
    for (const key of entry.keys) {
      if (key.length > bestLength && keyMatches(text, key)) {
        best = id
        bestLength = key.length
      }
    }
  }
  return best
}

export default {
  name: 'ChatBot',
  data() {
    return {
      CHIPS,
      isOpen: false,
      userInput: '',
      typing: false,
      // Bot messages store the KB id, so they follow the selected language.
      messages: [{ from: 'bot', id: 'welcome' }],
    }
  },
  computed: {
    ...mapState(useLanguageStore, ['selectedLanguage']),
    lang() {
      return this.selectedLanguage === 'English' ? 'en' : 'ja'
    },
    ui() {
      return UI[this.lang]
    },
  },
  methods: {
    entry(id) {
      return KB[id] || KB.fallback
    },
    toggle() {
      this.isOpen = !this.isOpen
      if (this.isOpen) this.$nextTick(this.scrollBottom)
    },
    onEnter(e) {
      // Enter also confirms Japanese input-method (IME) conversion; don't send then.
      if (e.isComposing || e.keyCode === 229) return
      this.send()
    },
    send() {
      const text = this.userInput.trim()
      if (!text) return
      this.pushUser(text)
      this.userInput = ''
      this.respond(matchKB(text))
    },
    onChip(chip) {
      this.pushUser(CHIPS[chip][this.lang])
      this.respond(chip)
    },
    pushUser(text) {
      this.messages.push({ from: 'user', text })
      this.$nextTick(this.scrollBottom)
    },
    respond(id) {
      this.typing = true
      this.$nextTick(this.scrollBottom)
      setTimeout(() => {
        this.typing = false
        this.messages.push({ from: 'bot', id: KB[id] ? id : 'fallback' })
        this.$nextTick(this.scrollBottom)
      }, 700)
    },
    scrollBottom() {
      const el = this.$refs.bodyRef
      if (el) el.scrollTop = el.scrollHeight
    },
  },
}
</script>

<style scoped>
/* ── Bubble ── */
.chatbot-wrapper {
  position: fixed;
  bottom: 120px;
  right: 20px;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.chat-bubble {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #0F172A;
  border: 2px solid #ff385c;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 102, 204, 0.35);
  transition: transform 0.2s, background 0.2s;
  flex-shrink: 0;
}

.chat-bubble:hover {
  transform: scale(1.08);
  background: #222222;
}

.chat-bubble.open {
  background: #1E3A5F;
}

/* ── Window ── */
.chat-window {
  position: absolute;
  bottom: 60px;
  right: 0;
  width: 340px;
  /* The window opens 180px above the bottom of the screen, so cap it to the
     space left; otherwise its header is pushed off the top on short phones. */
  max-height: min(520px, calc(100vh - 200px));
  max-height: min(520px, calc(100dvh - 200px));
  background: #fff;
  border-radius: 0;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #dddddd;
}

/* ── Header ── */
.chat-header {
  background: #0F172A;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chat-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff385c, #e00b41);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.chat-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
  line-height: 1.2;
}

.chat-status {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.55);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  line-height: 1.4;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22C55E;
  display: inline-block;
  flex-shrink: 0;
}

/* ── Body ── */
.chat-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #f7f7f7;
}

.chat-body::-webkit-scrollbar { width: 4px; }
.chat-body::-webkit-scrollbar-track { background: transparent; }
.chat-body::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 2px; }

/* ── Messages ── */
.msg-row {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.msg-row.user {
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff385c, #e00b41);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.msg-bubble {
  max-width: 78%;
  padding: 10px 13px;
  border-radius: 0;
  font-size: 0.83rem;
  line-height: 1.55;
  word-break: break-word;
}

.msg-row.bot .msg-bubble {
  background: #fff;
  color: #222222;
  border: 1px solid #dddddd;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}

.msg-row.user .msg-bubble {
  background: #0F172A;
  color: #fff;
  border-bottom-right-radius: 4px;
}

/* ── Chips ── */
.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.chip {
  font-size: 0.72rem;
  font-weight: 600;
  color: #ff385c;
  background: #EFF6FF;
  border: 1px solid #BFDBFE;
  border-radius: 0;
  padding: 4px 11px;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
  white-space: nowrap;
}

.chip:hover {
  background: #ff385c;
  color: #fff;
  border-color: #ff385c;
}

/* ── Typing ── */
.typing-bubble {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px 14px;
  min-width: 52px;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #94A3B8;
  animation: blink 1.2s infinite ease-in-out;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes blink {
  0%, 80%, 100% { opacity: 0.25; transform: scale(0.85); }
  40% { opacity: 1; transform: scale(1); }
}

/* ── Input ── */
.chat-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid #dddddd;
  background: #fff;
}

.chat-input {
  flex: 1;
  border: 1px solid #dddddd;
  border-radius: 0;
  padding: 8px 14px;
  font-size: 0.82rem;
  color: #222222;
  outline: none;
  transition: border-color 0.18s;
  background: #f7f7f7;
}

.chat-input:focus {
  border-color: #ff385c;
  background: #fff;
}

.send-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #0F172A;
  border: none;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.18s, transform 0.15s;
}

.send-btn:hover:not(:disabled) {
  background: #ff385c;
  transform: scale(1.06);
}

.send-btn:disabled {
  opacity: 0.4;
  cursor: default;
}

/* ── Link inside message ── */
:deep(.chat-link) {
  color: #ff385c;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid #BFDBFE;
}

:deep(.chat-link:hover) {
  border-color: #ff385c;
}

/* ── Animation ── */
.chat-pop-enter-active {
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.chat-pop-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.chat-pop-enter-from,
.chat-pop-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.96);
}

/* ── Mobile ── */
@media (max-width: 480px) {
  .chat-window {
    width: calc(100vw - 32px);
    right: -4px;
  }
}
</style>
