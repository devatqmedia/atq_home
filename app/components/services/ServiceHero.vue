<template>
  <section class="service-hero">
    <div class="hero-bg" />
    <div class="hero-container">
      <div class="hero-content">
        <h1 class="hero-title">
          {{ t('services.hero.title') }}
        </h1>
        <p class="hero-description">
          {{ t('services.hero.description') }}
        </p>
        <button
          class="cta-button"
          @click="openContactDialog"
        >
          <span class="cta-text">{{ t('services.hero.cta') }}</span>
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
.service-hero {
  position: relative;
  width: 100%;
  height: 536px;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(282.82deg, rgba(215, 247, 255, 0.46) 0.06%, rgba(178, 0, 105, 0.46) 86.5%),
              url('/images/services/service-hero-bg.png');
  background-size: cover;
  background-position: center;
  z-index: 0;
  clip-path: polygon(0 0, 100% 0, 100% 88%, 0 100%);
}

.hero-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 169px; /* left: 169px from design */
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  max-width: 612px;
}

.hero-title {
  width: 100%;
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 36px;
  line-height: 52px;
  color: #FFFFFF;
  margin: 0;
}

.hero-description {
  width: 100%;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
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
  padding: 16px;
  gap: 12px;
  width: 294px;
  height: 54px;
  background: linear-gradient(282.82deg, #03B9E3 0.06%, #C82C88 99.94%);
  box-shadow: 0px 4px 10px rgba(145, 0, 101, 0.5);
  border-radius: 100px;
  border: none;
  cursor: pointer;
  margin-top: 12px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0px 6px 15px rgba(145, 0, 101, 0.6);
}

.cta-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 22px;
  letter-spacing: -0.01em;
  color: #FFFFFF;
  text-align: left;
}

.cta-icon {
  display: none;
}

@media (max-width: 1024px) {
  .hero-container {
    padding: 0 40px;
  }
}

@media (max-width: 768px) {
  .service-hero {
    height: auto;
    padding: 100px 0;
  }
  .hero-container {
    padding: 0 20px;
  }
  .hero-title {
    font-size: 28px;
    line-height: 40px;
  }
  .hero-description {
    font-size: 16px;
    line-height: 24px;
  }
  .cta-button {
    width: 100%;
    max-width: 294px;
  }
}
</style>
