import { useLanguageStore, type Language } from '~/stores/languageStore'

type SeoType = 'website' | 'article'

type LocalizedSeo = {
  title: string
  description: string
  imageAlt: string
}

type RouteSeoConfig = {
  image: string
  keywords: string
  type?: SeoType
  /** Use `title` as-is instead of appending " | EISHI Partners". */
  fullTitle?: boolean
  noindex?: boolean
  /** Path of the parent page, used to build the breadcrumb trail. */
  parent?: string
  /** Breadcrumb label, when it should differ from the title. */
  crumb?: Partial<Record<Language, string>>
  schemaType?: 'AboutPage' | 'ContactPage' | 'CollectionPage'
  ja: LocalizedSeo
  en: LocalizedSeo
}

const SITE_NAME = 'EISHI Partners'
// Used when NUXT_PUBLIC_SITE_URL is not set, so prerendered pages still get
// absolute canonical / og:url / og:image URLs.
const FALLBACK_SITE_URL = 'https://eishipartners.com'
const LOGO_PATH = '/eishi/eishi_logo-removebg-preview.webp'
const DEFAULT_IMAGE = '/eishi/stock_images/8.webp'
const DEFAULT_KEYWORDS =
  'EISHI Partners, Eishi Holdings, Philippines real estate, agriculture investments, poultry farm, feed mill, Cebu condominium, Kalinga residential land'

const LOCALE: Record<Language, { htmlLang: string; ogLocale: string }> = {
  Japanese: { htmlLang: 'ja', ogLocale: 'ja_JP' },
  English: { htmlLang: 'en-PH', ogLocale: 'en_PH' },
}

const HOME_CRUMB: Record<Language, string> = { Japanese: 'ホーム', English: 'Home' }

const ROUTES: Record<string, RouteSeoConfig> = {
  '/': {
    image: '/eishi/stock_images/8.webp',
    keywords:
      'Filipino Japanese investment company, Philippines holdings group, EISHI Partners, agriculture and real estate Philippines',
    fullTitle: true,
    ja: {
      title: 'EISHI Partners | フィリピンの不動産・農業・投資パートナーシップ',
      description:
        'EISHI Partnersは、日本とフィリピンをつなぐホールディングスグループです。フィリピン国内で不動産・農業・運輸事業を展開し、長期的なパートナーシップを通じて持続的な価値を創出しています。',
      imageAlt: 'EISHI Partners',
    },
    en: {
      title: 'EISHI Partners | Filipino-Japanese Holdings and Investment Partnerships',
      description:
        'Explore EISHI Partners, a Filipino-Japanese group building long-term value through real estate, agriculture, transport, and cross-border partnerships in the Philippines.',
      imageAlt: 'EISHI Partners overview',
    },
  },
  '/about': {
    image: '/eishi/pexels-rickyrecap-1662159.webp',
    keywords:
      'about EISHI Partners, Filipino Japanese company, Eishi business profile, Philippines investment group',
    schemaType: 'AboutPage',
    ja: {
      title: '会社概要',
      description:
        'EISHI Partnersの会社概要。日本とフィリピンの経営陣による長期的なビジョンと、フィリピン各地で展開する事業分野をご紹介します。',
      imageAlt: 'EISHI Partners 会社概要',
    },
    en: {
      title: 'About Us',
      description:
        'Learn about EISHI Partners, our Filipino-Japanese leadership, long-term business vision, and the sectors we develop across the Philippines.',
      imageAlt: 'About EISHI Partners',
    },
  },
  '/contact': {
    image: '/eishi/stock_images/2.avif',
    keywords:
      'contact EISHI Partners, property inquiry Philippines, investment partnership contact, Eishi office Benguet',
    schemaType: 'ContactPage',
    ja: {
      title: 'お問い合わせ',
      description:
        '物件に関するご相談、投資機会、事業提携など、フィリピンでのビジネスに関するお問い合わせはEISHI Partnersまでお気軽にご連絡ください。',
      imageAlt: 'EISHI Partners お問い合わせ',
    },
    en: {
      title: 'Contact Us',
      description:
        'Contact EISHI Partners for property inquiries, investment opportunities, partnerships, and business development discussions in the Philippines.',
      imageAlt: 'Contact EISHI Partners office',
    },
  },
  '/property': {
    image: '/eishi/pangasinan_farm/images/dji_fly_20250311_152206_0041_1741678733665_photo.webp',
    keywords:
      'Philippines properties, business holdings Philippines, agricultural assets, Cebu condominium, Kalinga residential lands',
    schemaType: 'CollectionPage',
    ja: {
      title: '運営・管理物件',
      description:
        'EISHI Partnersがフィリピンで運営・管理する物件と事業の一覧。飼料工場、養鶏場、農業用地、住宅用地、セブのコンドミニアム、レンタカー事業をご覧いただけます。',
      imageAlt: 'EISHI Partners 運営・管理物件',
    },
    en: {
      title: 'Business Holdings and Properties',
      description:
        'Browse EISHI Partners business holdings, including agricultural assets, transport operations, residential land, and condominium investments in the Philippines.',
      imageAlt: 'EISHI Partners holdings and properties',
    },
    crumb: { Japanese: '運営・管理物件', English: 'Our Business' },
  },
  '/partnership_opportunities': {
    image: '/images/1732160491688.webp',
    keywords:
      'partnership opportunities Philippines, business collaboration, EISHI Partners partnership, government collaboration',
    ja: {
      title: 'パートナーシップのご案内',
      description:
        'EISHI Partnersとの事業提携、官民連携（PPP）、長期的な開発プロジェクトなど、フィリピンにおけるパートナーシップの機会をご紹介します。',
      imageAlt: 'EISHI Partners パートナーシップ',
    },
    en: {
      title: 'Partnership Opportunities',
      description:
        'Discover partnership opportunities with EISHI Partners for business ventures, government collaboration, and long-term development projects.',
      imageAlt: 'Partnership opportunities with EISHI Partners',
    },
  },
  // Legacy page: not linked from the site and still uses placeholder photos.
  // Kept reachable, but out of search results until it has real content.
  '/business_holdings': {
    image: '/images/25101.webp',
    keywords:
      'business holdings portfolio, Eishi assets, poultry farm Philippines, feed mill Philippines, Philippine property portfolio',
    noindex: true,
    ja: {
      title: '事業ポートフォリオ',
      description:
        '養鶏、飼料生産、土地開発、コンドミニアム、運輸サービスにわたるEISHI Partnersの事業ポートフォリオ。',
      imageAlt: 'EISHI Partners 事業ポートフォリオ',
    },
    en: {
      title: 'Business Holdings Portfolio',
      description:
        'Review the EISHI Partners portfolio across poultry farming, feed production, land development, condominiums, and transport services.',
      imageAlt: 'EISHI Partners business holdings portfolio',
    },
  },
  '/business_holdings/feed_mill': {
    image: '/eishi/feed_mill/images/new-hero.jpeg',
    keywords:
      'feed mill Batangas, San Jose Batangas feed mill, Eishi agriculture, integrated food production Philippines',
    type: 'article',
    parent: '/property',
    crumb: { Japanese: '飼料工場', English: 'Feed Mill' },
    ja: {
      title: 'バタンガス州サンホセの飼料工場',
      description:
        'バタンガス州サンホセにあるEISHI Partnersの飼料工場。自社の鶏卵生産事業を支え、統合型の食料生産を推進しています。',
      imageAlt: 'バタンガス州サンホセの飼料工場',
    },
    en: {
      title: 'Feed Mill in San Jose, Batangas',
      description:
        'Explore the EISHI Partners feed mill operation in San Jose, Batangas, supporting agricultural growth and integrated food production.',
      imageAlt: 'Feed mill in San Jose, Batangas',
    },
  },
  '/business_holdings/car_rental': {
    image: '/eishi/car_rental/images/car01.webp',
    keywords:
      'car rental Metro Manila, Eishi car rental, transport business Philippines, business holdings transport',
    type: 'article',
    parent: '/property',
    crumb: { Japanese: 'レンタカー事業', English: 'Car Rental' },
    ja: {
      title: 'メトロマニラのレンタカー事業',
      description:
        'メトロマニラおよび周辺地域で展開するEISHI Partnersのレンタカー事業。日本式の清潔で整備の行き届いた車両で、ビジネスや観光での移動を支えます。',
      imageAlt: 'EISHI Partners レンタカー事業の車両',
    },
    en: {
      title: 'Car Rental Business in Metro Manila',
      description:
        'View the EISHI Partners car rental business serving Metro Manila with transport solutions as part of its diversified holdings.',
      imageAlt: 'EISHI Partners car rental fleet',
    },
  },
  '/business_holdings/batangas/poultry_farm': {
    image: '/eishi/batangas_tokyo_farm/images/Poultry Building/2.jpg',
    keywords:
      'Batangas poultry farm, San Jose Batangas agriculture, Eishi poultry farm, poultry investment Philippines',
    type: 'article',
    parent: '/property',
    crumb: { Japanese: '養鶏場', English: 'Poultry Farm' },
    ja: {
      title: 'バタンガス州サンホセの養鶏場',
      description:
        'バタンガス州サンホセにあるEISHI Partnersの養鶏場。日本の技術を活かし、高品質で安全な鶏卵を持続的に生産しています。',
      imageAlt: 'バタンガス州サンホセの養鶏場',
    },
    en: {
      title: 'Batangas Poultry Farm',
      description:
        'Learn about the EISHI Partners poultry farm in San Jose, Batangas and its role in sustainable agricultural production.',
      imageAlt: 'Batangas poultry farm building',
    },
  },
  '/business_holdings/pangasinan_farm': {
    image: '/eishi/pangasinan_farm/images/dji_fly_20250311_152206_0041_1741678733665_photo.webp',
    keywords:
      'Pangasinan farm, Balungao Pangasinan property, Eishi farm Philippines, agricultural land Philippines',
    type: 'article',
    parent: '/property',
    crumb: { Japanese: 'パンガシナン農場', English: 'Pangasinan Farm' },
    ja: {
      title: 'パンガシナン州バルンガオの農業用地',
      description:
        'パンガシナン州バルンガオに位置するEISHI Partnersの約24ヘクタールの農業用地。ルソン北部向けの酪農・養鶏・飼料生産の拠点として開発を進めています。',
      imageAlt: 'パンガシナン州バルンガオの農業用地（空撮）',
    },
    en: {
      title: 'Pangasinan Farm',
      description:
        'Explore the Pangasinan farm property of EISHI Partners, a large agricultural asset supporting long-term development in Balungao.',
      imageAlt: 'Pangasinan farm aerial view',
    },
  },
  '/business_holdings/kalinga_residential': {
    image: '/eishi/kalinga_residential/images/DJI_0595-min.webp',
    keywords:
      'Kalinga residential lands, Tabuk real estate, residential lots Kalinga, Eishi land development',
    type: 'article',
    parent: '/property',
    crumb: { Japanese: '住宅用地', English: 'Residential Lands' },
    ja: {
      title: 'カリンガ州タブク市の住宅用地',
      description:
        'カリンガ州タブク市にあるEISHI Partnersの住宅用地（42区画）。州議会付近の立地で、長期的な不動産開発と政府の住宅プロジェクトへの活用を見込んでいます。',
      imageAlt: 'カリンガ州タブク市の住宅用地',
    },
    en: {
      title: 'Kalinga Residential Lands',
      description:
        'Discover EISHI Partners residential land holdings in Tabuk, Kalinga, positioned for long-term real estate development.',
      imageAlt: 'Kalinga residential lands',
    },
  },
  '/business_holdings/cebu_condominium': {
    image: '/eishi/cebu_condo/images/20240626_094939.webp',
    keywords:
      'Cebu condominium, Cebu City property investment, Eishi condo holdings, Philippines real estate Cebu',
    type: 'article',
    parent: '/property',
    crumb: { Japanese: 'セブのコンドミニアム', English: 'Cebu Condominiums' },
    ja: {
      title: 'セブ市のコンドミニアム',
      description:
        'セブ市中心業務地区に位置するEISHI Partnersのコンドミニアム。メトロセブモール、アヤラセンター、SMセブシティにも近い好立地の物件です。',
      imageAlt: 'セブ市のコンドミニアム',
    },
    en: {
      title: 'Cebu Condominium Holdings',
      description:
        'See the EISHI Partners condominium holdings in Cebu City, including centrally located units in a major urban growth corridor.',
      imageAlt: 'Cebu condominium holdings',
    },
  },
  '/tour/cebu-condominium': {
    image: '/eishi/cebu_condo/images/20240626_094939.webp',
    keywords:
      'Cebu condominium virtual tour, condo property tour Cebu, Eishi property tour',
    type: 'article',
    parent: '/business_holdings/cebu_condominium',
    crumb: { Japanese: 'バーチャルツアー', English: 'Virtual Tour' },
    ja: {
      title: 'セブ・コンドミニアム バーチャルツアー',
      description:
        'EISHI Partnersが保有するセブ市のコンドミニアムをバーチャルツアーでご覧いただけます。室内の様子や立地を映像でご確認ください。',
      imageAlt: 'セブ・コンドミニアム バーチャルツアー',
    },
    en: {
      title: 'Cebu Condominium Virtual Tour',
      description:
        'Take a virtual tour of the EISHI Partners Cebu condominium property and explore the space, location, and development potential.',
      imageAlt: 'Cebu condominium virtual tour',
    },
  },
  '/tour/batangas-poultry-farm': {
    image: '/eishi/batangas_tokyo_farm/images/Poultry Building/2.jpg',
    keywords:
      'Batangas farm virtual tour, poultry farm tour Philippines, Eishi virtual property tour',
    type: 'article',
    parent: '/business_holdings/batangas/poultry_farm',
    crumb: { Japanese: 'バーチャルツアー', English: 'Virtual Tour' },
    ja: {
      title: 'バタンガス養鶏場 バーチャルツアー',
      description:
        'バタンガス州にあるEISHI Partnersの養鶏場をバーチャルツアーでご覧いただけます。施設の様子を映像でご確認ください。',
      imageAlt: 'バタンガス養鶏場 バーチャルツアー',
    },
    en: {
      title: 'Batangas Poultry Farm Virtual Tour',
      description:
        'Take a virtual tour of the EISHI Partners poultry farm in Batangas and review the site through video and immersive media.',
      imageAlt: 'Batangas poultry farm virtual tour',
    },
  },
}

// Unknown paths (the 404 page) are kept out of the index.
const FALLBACK: RouteSeoConfig = {
  image: DEFAULT_IMAGE,
  keywords: DEFAULT_KEYWORDS,
  fullTitle: true,
  noindex: true,
  ja: { title: SITE_NAME, description: ROUTES['/'].ja.description, imageAlt: SITE_NAME },
  en: { title: SITE_NAME, description: ROUTES['/'].en.description, imageAlt: SITE_NAME },
}

/** '/about/' and '/about' are the same page; look routes up without the slash. */
function normalizePath(path: string) {
  const trimmed = path.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

/** The host serves every page from a directory, so /about/ is the 200 URL. */
function pageUrl(baseUrl: string, path: string) {
  return path === '/' ? `${baseUrl}/` : `${baseUrl}${path}/`
}

function assetUrl(baseUrl: string, path: string) {
  // Some image file names contain spaces.
  return `${baseUrl}${encodeURI(path)}`
}

function pageTitle(seo: RouteSeoConfig, lang: Language) {
  const title = seo[lang === 'Japanese' ? 'ja' : 'en'].title
  return seo.fullTitle ? title : `${title} | ${SITE_NAME}`
}

function crumbLabel(path: string, lang: Language) {
  if (path === '/') return HOME_CRUMB[lang]
  const seo = ROUTES[path]
  if (!seo) return path
  return seo.crumb?.[lang] || seo[lang === 'Japanese' ? 'ja' : 'en'].title
}

function buildBreadcrumbs(path: string, baseUrl: string, lang: Language) {
  const trail: string[] = []
  let current: string | undefined = path
  while (current && ROUTES[current]) {
    trail.unshift(current)
    current = ROUTES[current].parent
  }
  trail.unshift('/')

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumbPath, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumbLabel(crumbPath, lang),
      item: pageUrl(baseUrl, crumbPath),
    })),
  }
}

function buildOrganizationSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: SITE_NAME,
    url: `${baseUrl}/`,
    logo: assetUrl(baseUrl, LOGO_PATH),
    email: 'eishiproperties@gmail.com',
    telephone: '+63-917-575-5044',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'JC 81 KM5, Pico',
      addressLocality: 'La Trinidad',
      addressRegion: 'Benguet',
      addressCountry: 'PH',
    },
  }
}

function buildStructuredData(path: string, seo: RouteSeoConfig, baseUrl: string, lang: Language) {
  const htmlLang = LOCALE[lang].htmlLang
  const localized = seo[lang === 'Japanese' ? 'ja' : 'en']
  const url = pageUrl(baseUrl, path)
  const organization = buildOrganizationSchema(baseUrl)

  if (path === '/') {
    return [
      organization,
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: SITE_NAME,
        url: `${baseUrl}/`,
        inLanguage: htmlLang,
        publisher: { '@id': `${baseUrl}/#organization` },
      },
    ]
  }

  const entries: Record<string, any>[] = [organization]

  if (seo.schemaType) {
    entries.push({
      '@context': 'https://schema.org',
      '@type': seo.schemaType,
      name: localized.title,
      description: localized.description,
      url,
      inLanguage: htmlLang,
      isPartOf: { '@id': `${baseUrl}/#website` },
      about: { '@id': `${baseUrl}/#organization` },
    })
  }

  entries.push(buildBreadcrumbs(path, baseUrl, lang))
  return entries
}

export function useRouteSeo() {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()
  const languageStore = useLanguageStore()

  useHead(() => {
    const baseUrl = (runtimeConfig.public.siteUrl || FALLBACK_SITE_URL).replace(/\/+$/, '')
    const lang = languageStore.selectedLanguage
    const locale = LOCALE[lang]
    const altLocale = LOCALE[lang === 'Japanese' ? 'English' : 'Japanese']

    const path = normalizePath(route.path)
    const known = Object.prototype.hasOwnProperty.call(ROUTES, path)
    const seo = known ? ROUTES[path] : FALLBACK
    const localized = seo[lang === 'Japanese' ? 'ja' : 'en']

    const title = pageTitle(seo, lang)
    const canonicalUrl = pageUrl(baseUrl, path)
    const imageUrl = assetUrl(baseUrl, seo.image)
    const robots = seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'

    return {
      htmlAttrs: { lang: locale.htmlLang },
      title,
      meta: [
        { name: 'description', content: localized.description },
        { name: 'keywords', content: seo.keywords },
        { name: 'robots', content: robots },
        { name: 'author', content: SITE_NAME },
        { name: 'format-detection', content: 'telephone=yes, email=yes, address=yes' },
        { property: 'og:site_name', content: SITE_NAME },
        { property: 'og:type', content: seo.type || 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: localized.description },
        { property: 'og:url', content: canonicalUrl },
        { property: 'og:image', content: imageUrl },
        { property: 'og:image:alt', content: localized.imageAlt },
        { property: 'og:locale', content: locale.ogLocale },
        { property: 'og:locale:alternate', content: altLocale.ogLocale },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: localized.description },
        { name: 'twitter:image', content: imageUrl },
        { name: 'twitter:image:alt', content: localized.imageAlt },
      ],
      // A noindexed page should not declare itself canonical.
      link: known && !seo.noindex ? [{ rel: 'canonical', href: canonicalUrl }] : [],
      script: (known ? buildStructuredData(path, seo, baseUrl, lang) : []).map((entry, index) => ({
        key: `ld-json-${index}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify(entry),
      })),
    }
  })
}
