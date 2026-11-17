<script setup>
import { useLanguageStore } from '~/stores/languageStore'

definePageMeta({ layout: 'tour' })
const languageStore = useLanguageStore()
</script>

<template>
  <ScrollVideoTour
    :title="languageStore.t.cebuCondo || 'Cebu Condominium'"
    src="/videos/tour-cebu-condominium.mp4"
    back-to="/business_holdings/cebu_condominium/"
  />
</template>
