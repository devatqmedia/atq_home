<template>
  <section class="partner-section">
    <div class="section-container">
      <div class="heading">
        <h2 class="section-title-gradient">
          {{ t('about.partners') }}
        </h2>
        <p class="section-subtitle">
          {{ t('about.partnersSubtitle') }}
        </p>
      </div>

      <div class="partners-logos">
        <div
          v-for="partner in partners"
          :key="partner.name"
          class="partner-item"
        >
          <img
            :src="partner.logo"
            :alt="partner.name"
            :class="['partner-logo', `partner-logo-${partner.name.toLowerCase()}`]"
            :style="{ width: partner.width + 'px', height: partner.height + 'px' }"
          >
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const partners = [
  { name: 'Meta', logo: '/logos/partners/meta.png', width: 90, height: 90 },
  { name: 'Google', logo: '/logos/partners/gg.png', width: 167, height: 56 },
  { name: 'MoMo', logo: '/logos/partners/momo.png', width: 65, height: 62 },
  { name: 'OnePay', logo: '/logos/partners/onepay.png', width: 176, height: 50 },
  { name: 'Vietnix', logo: '/logos/partners/vietnix.png', width: 76, height: 76 }
]
</script>

<style scoped>
.partner-section {
  width: 100%;
  padding: 44px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
}

.section-container {
  width: 100%;
  max-width: 974px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 56px;
}

.heading {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 512px;
  max-width: 100%;
}

.section-title-gradient {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 40px;
  line-height: 40px;
  width: 490px;
  max-width: 100%;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.section-subtitle {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 28px;
  width: 512px;
  max-width: 100%;
  color: #000000;
  margin: 0;
  text-align: center;
}

.partners-logos {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 100px;
  width: 100%;
  height: 90px;
  overflow-x: auto;
}

.partners-logos::-webkit-scrollbar {
  display: none;
}

.partner-item {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.partner-logo {
  object-fit: contain;
  filter: brightness(0);
  transition: transform 0.3s ease;
}

.partner-item:hover .partner-logo {
  transform: scale(1.1);
}

@media (max-width: 1024px) {
  .partners-logos {
    gap: 48px;
    flex-wrap: wrap;
    height: auto;
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .partner-section {
    padding: 36px 0;
  }

  .section-container {
    gap: 32px;
    padding: 0 16px;
  }

  .heading {
    width: 100%;
  }

  .section-title-gradient {
    font-size: 28px;
    line-height: 36px;
    width: 100%;
  }

  .section-subtitle {
    font-size: 15px;
    line-height: 24px;
    width: 100%;
  }

  .partners-logos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 24px;
    height: auto;
    padding: 0;
  }

  .partner-logo {
    transform: scale(0.8);
  }
}

@media (max-width: 480px) {
  .section-title-gradient {
    font-size: 24px;
    line-height: 32px;
  }

  .partners-logos {
    gap: 20px;
  }

  .partner-logo {
    transform: scale(0.7);
  }
}
</style>
