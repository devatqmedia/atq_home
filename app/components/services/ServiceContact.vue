<template>
  <section
    id="contact-section"
    class="service-contact"
  >
    <!-- Decorative background elements -->
    <div class="decoration logo-left">
      <img
        src="/images/atq.png"
        alt="decoration"
      >
    </div>
    <div class="decoration logo-right">
      <img
        src="/images/atq.png"
        alt="decoration"
      >
    </div>

    <div class="section-container">
      <div class="contact-card">
        <h2 class="contact-title-gradient">
          {{ t('services.contact.title') }}
        </h2>

        <div class="contact-info">
          <p class="contact-label">
            {{ t('services.contact.description') }}
          </p>
          <div class="email-box">
            <a
              :href="CONTACT.MAILTO"
              class="email-link"
            >{{ CONTACT.EMAIL }}</a>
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
.service-contact {
  position: relative;
  width: 100%;
  padding: 120px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.decoration {
  position: absolute;
  pointer-events: none;
  opacity: 0.05;
  z-index: 0;
}

.logo-left {
  width: 400px;
  left: -150px;
  bottom: -100px;
  transform: rotate(-15deg);
}

.logo-right {
  width: 600px;
  right: -100px;
  top: 50%;
  transform: translateY(-50%);
}

.section-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1440px;
  padding: 0 140px;
  display: flex;
  justify-content: flex-start;
}

.contact-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
  max-width: 700px;
}

.contact-title-gradient {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 36px;
  line-height: 1.2;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.contact-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
}

.contact-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  color: #000000;
  margin: 0;
}

.email-box {
  box-sizing: border-box;
  width: auto;
  min-width: 400px;
  max-width: 100%;
  height: 56px;
  border: 1px solid #4A5565;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 40px;
  background: #FFFFFF;
  transition: all 0.3s ease;
}

.email-box:hover {
  border-color: #E600A2;
  box-shadow: 0 4px 12px rgba(230, 0, 162, 0.1);
}

.email-link {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 500;
  text-decoration: underline;
  color: #000000;
  transition: color 0.2s ease;
}

.email-link:hover {
  color: #E600A2;
}

@media (max-width: 1024px) {
  .section-container {
    padding: 0 40px;
  }
  .contact-title-gradient {
    font-size: 32px;
  }
}

@media (max-width: 768px) {
  .service-contact {
    padding: 60px 0;
  }
  .section-container {
    padding: 0 16px;
    justify-content: center;
  }
  .contact-card {
    align-items: center;
    text-align: center;
    gap: 24px;
  }
  .contact-title-gradient {
    font-size: 24px;
  }
  .contact-label {
    font-size: 16px;
  }
  .email-box {
    min-width: 100%;
    padding: 0 20px;
  }
  .logo-left, .logo-right {
    opacity: 0.03;
  }
}

@media (max-width: 480px) {
  .service-contact {
    padding: 48px 0;
  }
  .contact-title-gradient {
    font-size: 20px;
  }
  .contact-label {
    font-size: 14px;
  }
  .email-link {
    font-size: 15px;
  }
  .email-box {
    height: 48px;
  }
}
</style>
