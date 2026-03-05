<template>
  <section class="recruitment-process-section">
    <!-- Decorative Logo -->
    <div class="decorative-logo">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>

    <div class="section-container">
      <h2 class="section-title uppercase text-center">
        {{ t('careers.process') }}<br>
        <span class="text-gradient">{{ t('careers.at') }} {{ CONTACT.NAME }}</span>
      </h2>

      <div class="steps-container">
        <div class="steps-grid">
          <template
            v-for="(step, index) in steps"
            :key="index"
          >
            <div
              class="step-item"
              :class="'step-' + (index+1)"
            >
              <div class="step-circle">
                <span class="step-number-gradient">{{ String(index + 1).padStart(2, '0') }}</span>
              </div>
              <h3 class="step-label uppercase">
                {{ step.label }}
              </h3>
            </div>

            <!-- Arrow Divider -->
            <div
              v-if="index < steps.length - 1"
              class="step-arrow"
            >
              <svg
                width="25"
                height="28"
                viewBox="0 0 25 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 0.650024L24.58 14.325L0 28.0001V0.650024Z"
                  fill="#181818"
                />
              </svg>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()

const steps = computed(() => [
  { label: t('careers.steps.step1') },
  { label: t('careers.steps.step2') },
  { label: t('careers.steps.step3') },
  { label: t('careers.steps.step4') },
  { label: t('careers.steps.step5') }
])
</script>

<style scoped>
.recruitment-process-section {
  position: relative;
  width: 100%;
  padding: 60px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.decorative-logo {
  position: absolute;
  width: 486px;
  height: 543px;
  left: -257px;
  top: 100px;
  opacity: 0.05;
  pointer-events: none;
  z-index: 0;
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

.uppercase {
  text-transform: uppercase;
}

.text-center {
  text-align: center;
}

.text-gradient {
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-title {
  width: 100%;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 32px;
  line-height: 140%;
  color: #181818;
  margin: 0;
}

.steps-container {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.steps-grid {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0;
}

.step-arrow {
  margin-top: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  width: 180px;
}

.step-circle {
  width: 100px;
  height: 100px;
  background: linear-gradient(#FFFFFF, #FFFFFF) padding-box,
              linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%) border-box;
  border: 2px solid transparent;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
}

.step-number-gradient {
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 36px;
  line-height: 140%;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.step-label {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 140%;
  text-align: center;
  color: #181818;
  margin: 0;
  max-width: 200px;
}

@media (max-width: 1024px) {
  .step-arrow {
    display: none;
  }
  .steps-grid {
    flex-wrap: wrap;
    gap: 40px;
    justify-content: center;
  }
  .section-container {
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .recruitment-process-section {
    padding: 40px 0;
  }

  .section-container {
    gap: 28px;
    padding: 0 16px;
  }

  .section-title {
    font-size: 24px;
  }

  .steps-grid {
    flex-direction: column;
    align-items: flex-start;
    gap: 32px;
    width: 100%;
    max-width: 300px;
    margin: 0 auto;
  }

  .step-item {
    flex-direction: row;
    width: 100%;
    align-items: center;
    gap: 24px;
  }

  .step-circle {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
  }

  .step-number-gradient {
    font-size: 24px;
  }

  .step-label {
    font-size: 18px;
    max-width: 100%;
    text-align: left;
  }

  .steps-container {
    margin-top: 8px;
  }
}

@media (max-width: 480px) {
  .recruitment-process-section {
    padding: 28px 0;
  }

  .section-title {
    font-size: 20px;
  }

  .steps-grid {
    gap: 24px;
    max-width: 260px;
  }

  .step-item {
    gap: 16px;
  }

  .step-circle {
    width: 56px;
    height: 56px;
  }

  .step-number-gradient {
    font-size: 20px;
  }

  .step-label {
    font-size: 16px;
  }
}
</style>
