<template>
  <div class="services-page">
    <main class="services-main">
      <!-- Decorative Logos (Absolute across the page) -->
      <div class="decorative-logo logo-bg-1">
        <img
          src="/images/atq.png"
          :alt="CONTACT.NAME"
        >
      </div>
      <div class="decorative-logo logo-bg-2">
        <img
          src="/images/atq.png"
          :alt="CONTACT.NAME"
        >
      </div>

      <!-- Hero Section -->
      <ServiceHero />

      <!-- Services Section -->
      <ServicesGrid />

      <!-- Why Partner Section -->
      <WhyPartner />

      <!-- Contact Section -->
      <ServiceContact />
    </main>
  </div>
</template>

<script setup lang="ts">
import { CONTACT } from '~/constants/contact'
import ServiceHero from '~/components/services/ServiceHero.vue'
import ServicesGrid from '~/components/services/ServicesGrid.vue'
import WhyPartner from '~/components/services/WhyPartner.vue'
import ServiceContact from '~/components/services/ServiceContact.vue'

const { t } = useI18n()

// Meta tags for Services page
useHead({
  title: `${t('services.grid.title')} - ${CONTACT.NAME}`,
  meta: [
    { name: 'description', content: t('services.hero.description') }
  ]
})
</script>

<style scoped>
.services-page {
  width: 100%;
  background: #FFFFFF;
  position: relative;
}

.services-main {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.decorative-logo {
  position: absolute;
  opacity: 0.05;
  pointer-events: none;
  z-index: 0;
}

.logo-bg-1 {
  width: 514px;
  height: 575px;
  right: -230px;
  top: 1866px;
}

.logo-bg-2 {
  width: 616px;
  height: 689px;
  left: -288px;
  top: 2187px;
}

@media (max-width: 768px) {
  .decorative-logo {
    display: none;
  }
}
</style>
