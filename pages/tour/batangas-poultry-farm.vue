<script setup>
import { useLanguageStore } from '~/stores/languageStore'

definePageMeta({ layout: 'tour' })
const languageStore = useLanguageStore()
</script>

<template>
  <ScrollVideoTour
    :title="languageStore.t.batangasPoultry || 'Poultry Farm'"
    src="/videos/tour-batangas-poultry-farm.mp4"
    back-to="/business_holdings/batangas/poultry_farm/"
  />
</template>
