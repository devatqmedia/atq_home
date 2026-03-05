<template>
  <div class="careers-page">
    <main class="careers-main">
      <!-- Hero Section -->
      <CareerHero />

      <!-- Recruitment Process -->
      <RecruitmentProcess />

      <!-- Application Instructions -->
      <CareerInstructions />
    </main>
  </div>
</template>

<script setup lang="ts">
import CareerHero from '~/components/careers/CareerHero.vue'
import RecruitmentProcess from '~/components/careers/RecruitmentProcess.vue'
import CareerInstructions from '~/components/careers/CareerInstructions.vue'
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()

// Meta tags for Careers page
useHead({
  title: `${t('careers.title')} - ${CONTACT.NAME}`,
  meta: [
    { name: 'description', content: t('careers.process') }
  ]
})
</script>

<style scoped>
.careers-page {
  width: 100%;
  background: #FFFFFF;
}

.careers-main {
  width: 100%;
  display: flex;
  flex-direction: column;
}
</style>
