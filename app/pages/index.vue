<script setup lang="ts">
import { CONTACT } from '~/constants/contact'
import HeroSection from '~/components/about/HeroSection.vue'
import VisionMission from '~/components/about/VisionMission.vue'

const OurServices = defineAsyncComponent(() => import('~/components/about/OurServices.vue'))
const PartnerSection = defineAsyncComponent(() => import('~/components/about/PartnerSection.vue'))
const MapIntegration = defineAsyncComponent(() => import('~/components/about/MapIntegration.vue'))

const { t } = useI18n()

// Meta tags for Home page
useHead({
  title: CONTACT.NAME,
  meta: [
    { name: 'description', content: t('hero.description') }
  ]
})
</script>

<template>
  <div
    class="relative"
  >
    <HeroSection />

    <VisionMission />

    <OurServices />

    <PartnerSection />

    <MapIntegration />
  </div>
</template>
