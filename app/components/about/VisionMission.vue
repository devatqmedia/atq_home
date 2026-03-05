<template>
  <section class="vision-mission-section">
    <!-- Background Blobs -->
    <div class="bg-blob blob-1" />
    <div class="bg-blob blob-2" />

    <!-- Decorative Logos -->
    <div class="decorative-logo left">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>
    <div class="decorative-logo right">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>

    <div class="section-container">
      <div class="heading-container">
        <h2 class="section-title-gradient">
          {{ t('visionMission.title') }}
        </h2>
        <p class="section-subtitle">
          {{ t('visionMission.subtitle') }}
        </p>
      </div>

      <div class="cards-container">
        <!-- Vision Card -->
        <div class="card vision-card">
          <div class="icon-box vision-icon-bg">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 12 12Z"
                stroke="white"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                stroke="white"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <h3 class="card-title vision-title">
            {{ t('visionMission.vision.title') }}
          </h3>
          <p class="card-description">
            {{ t('visionMission.vision.description') }}
          </p>
        </div>

        <!-- Mission Card -->
        <div class="card mission-card">
          <div class="icon-box mission-icon-bg">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="white"
                stroke-width="2.5"
              />
              <circle
                cx="12"
                cy="12"
                r="6"
                stroke="white"
                stroke-width="2.5"
              />
              <circle
                cx="12"
                cy="12"
                r="2"
                stroke="white"
                stroke-width="2.5"
              />
            </svg>
          </div>
          <h3 class="card-title mission-title">
            {{ t('visionMission.mission.title') }}
          </h3>
          <p class="card-description">
            {{ t('visionMission.mission.description') }}
          </p>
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
.vision-mission-section {
  position: relative;
  width: 100%;
  padding: 100px 0;
  background-color: #FFFFFF;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

/* Background Blobs */
.bg-blob {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  filter: blur(140px);
  z-index: 0;
  opacity: 0.2;
}

.blob-1 {
  background: radial-gradient(circle, #FCE7FF 0%, transparent 70%);
  left: -200px;
  top: 10%;
}

.blob-2 {
  background: radial-gradient(circle, #D4EBFF 0%, transparent 70%);
  right: -200px;
  bottom: 0%;
}

.decorative-logo {
  position: absolute;
  opacity: 0.05;
  pointer-events: none;
  z-index: 0;
}

.decorative-logo.left {
  width: 450px;
  left: -150px;
  top: 50px;
  transform: rotate(-10deg);
}

.decorative-logo.right {
  width: 550px;
  right: -180px;
  bottom: 0px;
  transform: rotate(15deg);
}

.section-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1140px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 60px;
}

.heading-container {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-title-gradient {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 48px;
  line-height: normal;
  margin: 0;
  background: linear-gradient(90deg, #3B82F6 0%, #EB4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 18px;
  color: #1F2937;
  margin: 0;
}

.cards-container {
  display: flex;
  flex-direction: row;
  gap: 32px;
  width: 100%;
  justify-content: center;
  padding: 0 20px;
}

.card {
  position: relative;
  flex: 1;
  max-width: 540px;
  min-height: 320px;
  border-radius: 24px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0px 12px 30px rgba(0, 0, 0, 0.04);
  /* Preparation for gradient border */
  z-index: 1;
}

.card::before {
  content: "";
  position: absolute;
  inset: -1.5px;
  border-radius: 25px;
  padding: 1.5px;
  background: linear-gradient(135deg, #3B82F6 0%, #EB4899 100%);
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: -1;
}

.card:hover::before {
  opacity: 1;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.08);
}

.vision-card {
  background: linear-gradient(135deg, #FDF2FF 0%, #E8F4FF 100%);
}

.mission-card {
  background: linear-gradient(135deg, #FFF0FD 0%, #E3F2FF 100%);
}

.icon-box {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.vision-icon-bg {
  background: linear-gradient(135deg, #E24EEF 0%, #B84EF7 100%);
}

.mission-icon-bg {
  background: linear-gradient(135deg, #3B82F6 0%, #0EA5E9 100%);
}

.card-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 24px;
  margin: 0;
}

.vision-title {
  color: #D946EF;
}

.mission-title {
  color: #3B82F6;
}

.card-description {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 17px;
  line-height: 1.7;
  color: #4B5563;
  margin: 0;
}

@media (max-width: 1024px) {
  .vision-mission-section {
    padding: 60px 0;
  }

  .section-container {
    gap: 40px;
  }

  .cards-container {
    flex-direction: column;
    align-items: center;
  }

  .card {
    width: 100%;
    max-width: 600px;
  }

  .section-title-gradient {
    font-size: 36px;
  }
}

@media (max-width: 768px) {
  .vision-mission-section {
    padding: 48px 0;
  }

  .section-container {
    gap: 32px;
    padding: 0 16px;
  }

  .cards-container {
    padding: 0;
    gap: 20px;
  }

  .card {
    min-height: auto;
    padding: 28px;
    border-radius: 20px;
    gap: 16px;
  }

  .section-title-gradient {
    font-size: 28px;
  }

  .section-subtitle {
    font-size: 15px;
  }

  .card-title {
    font-size: 20px;
  }

  .card-description {
    font-size: 15px;
    line-height: 1.6;
  }

  .icon-box {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }

  .icon-box svg {
    width: 22px;
    height: 22px;
  }
}

@media (max-width: 480px) {
  .vision-mission-section {
    padding: 36px 0;
  }

  .card {
    padding: 24px;
  }

  .section-title-gradient {
    font-size: 24px;
  }
}
</style>
