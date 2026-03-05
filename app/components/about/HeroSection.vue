<template>
  <section class="hero-section">
    <div class="hero-background" />
    <div class="hero-overlay" />

    <div class="hero-container">
      <div class="hero-content">
        <h1 class="main-title">
          ATQ Media
        </h1>
        <p class="description">
          {{ t('hero.description') }}
        </p>

        <button
          class="cta-button"
          @click="openContactDialog"
        >
          <span class="cta-text">{{ t('hero.contact') }}</span>
          <div class="cta-icon">
            <svg
              width="17"
              height="15"
              viewBox="0 0 17 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.5 7.36502H15.5M15.5 7.36502L9.5 1.36502M15.5 7.36502L9.5 13.365"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </button>
      </div>
    </div>

    <ContactDialog
      v-if="showContactDialog"
      @close="closeContactDialog"
    />
  </section>
</template>

<script setup lang="ts">
import ContactDialog from '../common/dialogs/ContactDialog.vue'

const { t } = useI18n()
const showContactDialog = ref(false)

function openContactDialog() {
  showContactDialog.value = true
  document.body.style.overflow = 'hidden'
}

function closeContactDialog() {
  showContactDialog.value = false
  document.body.style.overflow = ''
}
</script>

<style scoped>
.hero-section {
  position: relative;
  width: 100%;
  height: 708px;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/images/about/hero-bg-new.png');
  background-size: cover;
  background-position: center;
  z-index: -2;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(103.45deg, rgba(130, 0, 77, 0.5) 13.16%, rgba(159, 86, 139, 0.5) 38.48%, rgba(215, 247, 255, 0.5) 99.9%);
  z-index: -1;
}

.hero-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 140px;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  max-width: 625px;
}

.main-title {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 800;
  font-size: 60px;
  line-height: 75px;
  letter-spacing: -1.2px;
  background: linear-gradient(282.82deg, #C2E7FF 0.06%, #FFCDFE 99.94%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.subtitle {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 800;
  font-size: 60px;
  line-height: 75px;
  letter-spacing: -1.2px;
  color: #FFFFFF;
  margin: 0;
}

.description {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 30px;
  color: #FFFFFF;
  margin: 0;
}

.cta-button {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 8px 8px 8px 16px;
  gap: 12px;
  height: 56px;
  background: linear-gradient(90deg, #0086BA 0%, #B40073 100%);
  box-shadow: 0px 4px 10px rgba(145, 0, 101, 0.5);
  border-radius: 38px;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0px 6px 15px rgba(145, 0, 101, 0.6);
}

.cta-text {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 500;
  font-size: 18px;
  line-height: 22px;
  letter-spacing: -0.01em;
  color: #FFFFFF;
}

.cta-icon {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background: #FFFFFF;
  border-radius: 33px;
}

@media (max-width: 1024px) {
  .hero-container {
    padding: 0 40px;
  }
}

@media (max-width: 768px) {
  .hero-section {
    height: auto;
    min-height: 400px;
    padding: 80px 0;
  }

  .hero-container {
    padding: 0 24px;
  }

  .hero-content {
    gap: 16px;
    max-width: 100%;
  }

  .main-title, .subtitle {
    font-size: 36px;
    line-height: 44px;
  }

  .description {
    font-size: 16px;
    line-height: 24px;
  }

  .cta-button {
    height: 48px;
    padding: 6px 6px 6px 14px;
    gap: 10px;
  }

  .cta-text {
    font-size: 16px;
  }

  .cta-icon {
    width: 36px;
    height: 36px;
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 60px 0;
    min-height: 320px;
  }

  .hero-container {
    padding: 0 16px;
  }

  .main-title, .subtitle {
    font-size: 28px;
    line-height: 36px;
  }

  .description {
    font-size: 14px;
    line-height: 22px;
  }
}
</style>
