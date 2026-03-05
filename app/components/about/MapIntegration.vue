<template>
  <section class="contact-footer-section">
    <div class="section-container">
      <!-- Left: Contact Details -->
      <div class="contact-info">
        <div class="heading">
          <h2 class="contact-title-gradient">
            {{ t('contact.cooperation.title') }}
          </h2>
          <p class="contact-description">
            {{ t('contact.cooperation.subtitle') }}
          </p>
        </div>

        <div class="details-list">
          <!-- Address -->
          <div class="detail-item">
            <div class="icon-container address-bg">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="detail-text">
              <h4 class="detail-title">
                {{ t('footer.addressTitle') }}
              </h4>
              <p class="detail-content">
                {{ t('footer.address') }}
              </p>
            </div>
          </div>

          <!-- Phone -->
          <div class="detail-item">
            <div class="icon-container phone-bg">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 16.92V19.92C22.0011 20.1985 21.9436 20.4741 21.8315 20.7281C21.7194 20.9821 21.5552 21.2091 21.35 21.3932C21.1448 21.5774 20.9031 21.7147 20.6415 21.7954C20.3798 21.8761 20.1039 21.9184 19.82 21.92C17.7029 21.8901 15.654 21.3093 13.84 20.22C12.162 19.2263 10.7417 17.8967 9.66002 16.34C8.50884 14.673 7.8596 12.7214 7.78002 10.72C7.78162 10.4571 7.82281 10.196 7.90246 9.94432C7.9821 9.69265 8.10091 9.45607 8.25413 9.24719C8.40735 9.0383 8.59129 8.86178 8.79505 8.72477C8.99882 8.58775 9.2178 8.49326 9.44002 8.41001L12.06 7.41001C12.44 7.27001 12.87 7.39001 13.11 7.72001L14.39 9.53001C14.56 9.77001 14.58 10.09 14.44 10.35L13.34 12.44C13.8466 13.4346 14.5754 14.3005 15.47 14.97C16.3646 15.6395 17.394 16.1417 18.49 16.44L20.67 15.44C20.93 15.3 21.25 15.32 21.49 15.49L23.3 16.77C23.63 17.01 23.75 17.44 23.63 17.82L22.63 20.44C22.45 20.89 21.94 21.18 21.44 21.18"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="detail-text">
              <h4 class="detail-title">
                {{ t('footer.phoneTitle') }}
              </h4>
              <p class="detail-content">
                {{ CONTACT.PHONE }}
              </p>
            </div>
          </div>

          <!-- Email -->
          <div class="detail-item">
            <div class="icon-container email-bg">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4H4Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 6L12 13L2 6"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="detail-text">
              <h4 class="detail-title">
                {{ t('footer.emailTitle') }}
              </h4>
              <a
                :href="CONTACT.MAILTO"
                class="detail-content email-link"
              >
                {{ CONTACT.EMAIL }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Map -->
      <div class="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4493.189281162058!2d108.20654268430357!3d16.05572144497036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314219b7a8aa10e5%3A0x1aec8bd78364bdae!2zODggTMOqIMSQw6xuaCBMw70sIFRo4bqhYyBHacOhbiwgVGhhbmggS2jDqiwgxJDDoCBO4bq1bmcgNTAwMDAsIFZpZXRuYW0!5e1!3m2!1sen!2s!4v1772553281600!5m2!1sen!2s"
          width="100%"
          height="100%"
          style="border:0;"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT } from '~/constants/contact'

const { t } = useI18n()
</script>

<style scoped>
.contact-footer-section {
  width: 100%;
  padding: 100px 0;
  background: #FFF0FE;
  display: flex;
  justify-content: center;
}

.section-container {
  width: 100%;
  max-width: 1232px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
  padding: 0 20px;
}

.contact-info {
  flex: 0 1 450px;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.contact-title-gradient {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 40px;
  line-height: normal;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.text-black {
  -webkit-text-fill-color: #000000;
  color: #000000;
}

.contact-description {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 1.4;
  color: #000000;
  margin: 0;
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.detail-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
}

.icon-container {
  flex: none;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
}

.address-bg {
  background: linear-gradient(135deg, #FF4FBF 0%, #2563EB 100%);
}

.phone-bg {
  background: linear-gradient(135deg, #2563EB 0%, #00B8DB 100%);
}

.email-bg {
  background: linear-gradient(135deg, #9810FA 0%, #FF4FBF 100%);
}

.detail-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 20px;
  line-height: normal;
  color: #101828;
  margin: 0;
}

.detail-content {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: normal;
  color: #667085;
  margin: 0;
}

.email-link {
  text-decoration: none;
  transition: color 0.2s ease;
}

.email-link:hover {
  color: #008CED;
}

.map-container {
  width: 650px;
  height: 450px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  box-shadow: 0px 30px 60px -12px rgba(0, 0, 0, 0.15);
  border-radius: 24px;
  overflow: hidden;
}

@media (max-width: 1024px) {
  .contact-footer-section {
    padding: 60px 0;
  }

  .section-container {
    flex-direction: column;
    padding: 0 20px;
    align-items: center;
    gap: 40px;
  }

  .contact-info {
    flex: none;
    align-items: center;
    text-align: center;
  }

  .heading {
    align-items: center;
  }

  .details-list {
    width: fit-content;
    margin: 0 auto;
  }

  .detail-item {
    justify-content: flex-start;
    text-align: left;
  }

  .map-container {
    width: 100%;
    max-width: 592px;
  }
}

@media (max-width: 768px) {
  .contact-footer-section {
    padding: 48px 0;
  }

  .section-container {
    padding: 0 16px;
    gap: 32px;
  }

  .contact-title-gradient {
    font-size: 28px;
  }

  .contact-description {
    font-size: 16px;
  }

  .map-container {
    height: 300px;
    border-radius: 16px;
  }

  .detail-title {
    font-size: 18px;
  }

  .detail-content {
    font-size: 14px;
  }

  .icon-container {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }

  .details-list {
    gap: 24px;
  }
}

@media (max-width: 480px) {
  .contact-footer-section {
    padding: 36px 0;
  }

  .contact-title-gradient {
    font-size: 24px;
  }

  .map-container {
    height: 240px;
  }
}
</style>
