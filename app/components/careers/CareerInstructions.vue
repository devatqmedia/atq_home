<template>
  <section class="career-instructions-section">
    <div class="section-container">
      <h2 class="section-title-gradient">
        {{ t('careers.instructions.title') }}
      </h2>

      <div class="content-box">
        <p class="description">
          {{ t('careers.instructions.p1') }}
          <a
            :href="CONTACT.MAILTO"
            class="email-link"
          >
            {{ CONTACT.EMAIL }}
          </a>
        </p>

        <div class="details">
          <p>
            {{ t('careers.instructions.p2') }}
          </p>
          <p>
            {{ t('careers.instructions.p3') }}
          </p>
          <ul class="bullet-list">
            <li>{{ t('careers.instructions.li1') }}</li>
            <li>{{ t('careers.instructions.li2') }}</li>
            <li>{{ t('careers.instructions.li3') }}</li>
          </ul>

          <p class="closing-text">
            {{ t('careers.instructions.p4') }}
          </p>
        </div>
      </div>
    </div>

    <!-- Decorative Logo at bottom right -->
    <div class="decorative-logo">
      <img
        src="/images/atq.png"
        :alt="CONTACT.NAME"
      >
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()
</script>

<style scoped>
.career-instructions-section {
  position: relative;
  width: 100%;
  padding: 60px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
  overflow: hidden;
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
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 32px;
  line-height: 140%;
  text-align: center;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.content-box {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
}

.description {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 150%;
  color: #000000;
  margin: 0;
}

.email-link {
  color: #000000;
  text-decoration: none;
  transition: color 0.2s ease;
}

.email-link:hover {
  color: #008CED;
}

.details {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 150%;
  color: #000000;
  display: flex;
  flex-direction: column;
}

.details p {
  margin: 0;
}

.bullet-list {
  list-style-type: disc;
  padding-left: 30px;
  margin: 0;
}

.bullet-list li {
  margin: 0;
}

.closing-text {
  margin-top: 16px !important;
}

.decorative-logo {
  position: absolute;
  width: 315px;
  height: 353px;
  right: -100px;
  bottom: 0px;
  opacity: 0.05;
  pointer-events: none;
  z-index: 0;
}

@media (max-width: 768px) {
  .career-instructions-section {
    padding: 40px 0;
  }
  .section-container {
    padding: 0 16px;
    gap: 24px;
  }
  .section-title-gradient {
    font-size: 24px;
  }
  .description, .details {
    font-size: 16px;
  }
  .content-box {
    gap: 24px;
  }
}

@media (max-width: 480px) {
  .career-instructions-section {
    padding: 28px 0;
  }
  .section-title-gradient {
    font-size: 20px;
  }
  .description, .details {
    font-size: 14px;
  }
}
</style>
