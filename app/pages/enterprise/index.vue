<template>
  <div class="enterprise-page">
    <main class="enterprise-main">
      <!-- Hero Section -->
      <EnterpriseHero />

      <!-- Introduction and Stats Section -->
      <EnterpriseIntro />

      <!-- Team Section -->
      <EnterpriseTeam />

      <!-- Case Studies Gallery -->
      <EnterpriseGallery />
    </main>
  </div>
</template>

<script setup lang="ts">
import EnterpriseHero from '~/components/enterprise/EnterpriseHero.vue'
import EnterpriseIntro from '~/components/enterprise/EnterpriseIntro.vue'
import EnterpriseTeam from '~/components/enterprise/EnterpriseTeam.vue'
import EnterpriseGallery from '~/components/enterprise/EnterpriseGallery.vue'
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()

// Meta tags for Enterprise page
useHead({
  title: `${t('enterprise.hero.title')} - ${CONTACT.NAME}`,
  meta: [
    { name: 'description', content: t('enterprise.hero.description') }
  ]
})
</script>

<style scoped>
.enterprise-page {
  width: 100%;
  background: #FFFFFF;
}

.enterprise-main {
  width: 100%;
  display: flex;
  flex-direction: column;
}
</style>
