<template>
  <section class="services-wrapper">
    <!-- Decorative logos -->
    <div class="decorative-logo logo-1">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>
    <div class="decorative-logo logo-2">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>

    <div class="section-container">
      <h2 class="section-title-gradient">
        {{ t('services.grid.title') }}
      </h2>

      <div class="services-grid">
        <div
          v-for="(service, index) in services"
          :key="index"
          class="service-card"
        >
          <div
            class="icon-box"
            :style="{ background: service.iconGradient }"
          >
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div
              class="icon-container"
              v-html="service.icon"
            />
          </div>
          <div class="card-content">
            <h3
              class="service-title"
              :style="{
                'background': service.titleGradient,
                '-webkit-background-clip': 'text',
                'background-clip': 'text',
                '-webkit-text-fill-color': 'transparent',
                'text-fill-color': 'transparent'
              }"
            >
              {{ service.title }}
            </h3>
            <p class="service-description">
              {{ service.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()

const services = computed(() => [
  {
    title: t('services.grid.advertising.title'),
    description: t('services.grid.advertising.description'),
    iconGradient: 'linear-gradient(135deg, #FF4FBF 0%, #F6339A 100%)',
    titleGradient: 'linear-gradient(90deg, #FF4FBF 0%, #F6339A 100%)',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 5L6 9H2V15H6L11 19V5Z"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>`
  },
  {
    title: t('services.grid.web.title'),
    description: t('services.grid.web.description'),
    iconGradient: 'linear-gradient(135deg, #2563EB 0%, #2B7FFF 100%)',
    titleGradient: 'linear-gradient(90deg, #2563EB 0%, #2B7FFF 100%)',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="3" y1="9" x2="21" y2="9"></line>
      <line x1="9" y1="21" x2="9" y2="9"></line>
    </svg>`
  },
  {
    title: t('services.grid.video.title'),
    description: t('services.grid.video.description'),
    iconGradient: 'linear-gradient(135deg, #9810FA 0%, #FF4FBF 100%)',
    titleGradient: 'linear-gradient(90deg, #9810FA 0%, #FF4FBF 100%)',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M23 7l-7 5 7 5V7z"></path>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
    </svg>`
  },
  {
    title: t('services.grid.seo.title'),
    description: t('services.grid.seo.description'),
    iconGradient: 'linear-gradient(135deg, #00B8DB 0%, #2563EB 100%)',
    titleGradient: 'linear-gradient(90deg, #00B8DB 0%, #2563EB 100%)',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="3 17 9 11 13 15 21 7"></polyline>
      <polyline points="17 7 21 7 21 11"></polyline>
    </svg>`
  }
])
</script>

<style scoped>
.services-wrapper {
  position: relative;
  width: 100%;
  padding: 80px 0;
  background: #FFFFFF;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.decorative-logo {
  position: absolute;
  opacity: 0.1;
  pointer-events: none;
  z-index: 0;
}

.logo-1 {
  width: 514px;
  height: 575px;
  right: -230px;
  bottom: 100px;
}

.logo-2 {
  width: 616px;
  height: 689px;
  left: -288px;
  bottom: -400px;
}

.section-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1170px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.section-title-gradient {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 32px;
  line-height: normal;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  text-align: center;
  font-feature-settings: 'salt' on, 'liga' off;
  width: 100%;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 569px);
  justify-content: center;
  gap: 32px;
  width: 100%;
}

.service-card {
  box-sizing: border-box;
  width: 100%;
  height: 234px;
  padding: 33px;
  border-radius: 16px;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.05);
}

.service-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 16px;
  padding: 2px;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-mask:
     linear-gradient(#fff 0 0) content-box,
     linear-gradient(#fff 0 0);
  mask:
     linear-gradient(#fff 0 0) content-box,
     linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.1);
}

.icon-box {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  margin-bottom: 16px;
}

.icon-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 20px;
  line-height: 28px;
  margin: 0;
}

.service-description {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  color: #000000;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 1200px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .services-wrapper {
    padding: 48px 0;
  }

  .section-container {
    gap: 28px;
  }

  .section-title-gradient {
    font-size: 24px;
    padding: 0 16px;
  }

  .services-grid {
    grid-template-columns: 1fr;
    max-width: 600px;
    margin: 0 auto;
    padding: 0 16px;
  }

  .service-card {
    height: auto;
    min-height: 180px;
    padding: 24px;
  }

  .icon-box {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    margin-bottom: 12px;
  }

  .service-title {
    font-size: 18px;
    line-height: 24px;
  }

  .service-description {
    font-size: 14px;
    line-height: 22px;
  }
}

@media (max-width: 480px) {
  .services-wrapper {
    padding: 36px 0;
  }

  .section-title-gradient {
    font-size: 20px;
  }

  .service-card {
    padding: 20px;
    min-height: 160px;
  }
}
</style>
