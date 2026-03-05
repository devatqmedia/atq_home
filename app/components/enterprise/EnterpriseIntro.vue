<template>
  <section class="enterprise-intro-stats">
    <div class="decorative-logo">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>

    <div class="content-container">
      <div class="intro-box">
        <h2 class="intro-title">
          {{ t('enterprise.intro.title') }}
        </h2>
        <div class="intro-text">
          <p>
            {{ t('enterprise.intro.p1') }}
          </p>
          <p>
            {{ t('enterprise.intro.p2') }}
          </p>
          <p>
            {{ t('enterprise.intro.p3') }}
          </p>
        </div>
      </div>

      <div class="stats-box">
        <div class="stats-item x-822 y-675">
          <div class="stats-count">
            2+
          </div>
          <div class="stats-label">
            {{ t('enterprise.intro.stats.experience') }}
          </div>
        </div>
        <div class="stats-item x-1084 y-675">
          <div class="stats-count">
            {{ t('enterprise.intro.stats.moreThan') }} 100+
          </div>
          <div class="stats-label">
            {{ t('enterprise.intro.stats.clients') }}
          </div>
        </div>
        <div class="stats-item x-822 y-832">
          <div class="stats-count">
            50+
          </div>
          <div class="stats-label">
            {{ t('enterprise.intro.stats.partners') }}
          </div>
        </div>
        <div class="stats-item x-1084 y-832">
          <div class="stats-count">
            10+
          </div>
          <div class="stats-label">
            {{ t('enterprise.intro.stats.countries') }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()
</script>

<style scoped>
.enterprise-intro-stats {
  position: relative;
  width: 100%;
  padding: 60px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
}

.decorative-logo {
  position: absolute;
  width: 614px;
  height: 687px;
  left: -307px;
  top: 60px; /* Reduced from 725px to stay within section context */
  opacity: 0.05;
  pointer-events: none;
  z-index: 0;
}

.content-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1232px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 120px;
}

.intro-box {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 525px;
}

.intro-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 36px;
  line-height: 110%;
  color: #000000;
  margin: 0;
}

.intro-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 123.9%;
  color: #000000;
  display: flex;
  flex-direction: column;
  gap: 16px;
  white-space: pre-line;
}

.stats-box {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
  max-width: 500px;
  padding-top: 10px;
}

.stats-item {
  width: 206px;
  height: 94px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  background: linear-gradient(#FFFFFF, #FFFFFF) padding-box,
              linear-gradient(282.82deg, #03B9E3 0%, #C82C88 100%) border-box;
  border: 2px solid transparent;
}

.stats-count {
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 36px;
  line-height: 52px;
  color: #000000;
  display: flex;
  align-items: center;
  text-align: center;
}

.stats-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 123.9%;
  color: #000000;
  text-align: center;
}

@media (max-width: 1024px) {
  .content-container {
    grid-template-columns: 1fr;
    padding: 0 40px;
    gap: 60px;
  }
  .intro-box {
    max-width: 100%;
  }
  .stats-box {
    grid-template-columns: repeat(2, 1fr);
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .enterprise-intro-stats {
    padding: 40px 0;
  }

  .content-container {
    padding: 0 16px;
    gap: 32px;
  }

  .intro-title {
    font-size: 28px;
  }

  .intro-text {
    font-size: 14px;
    gap: 12px;
  }

  .stats-box {
    gap: 16px;
  }

  .stats-item {
    width: 100%;
    height: 80px;
    border-radius: 16px;
  }

  .stats-count {
    font-size: 28px;
    line-height: 40px;
  }

  .stats-label {
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .enterprise-intro-stats {
    padding: 28px 0;
  }

  .intro-title {
    font-size: 24px;
  }

  .stats-box {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .stats-item {
    max-width: 200px;
    height: 72px;
  }

  .stats-count {
    font-size: 24px;
  }
}
</style>
