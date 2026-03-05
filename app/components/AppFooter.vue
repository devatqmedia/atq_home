<template>
  <footer class="app-footer">
    <div class="footer-container">
      <!-- Logo and Company Name Column -->
      <div class="footer-column footer-logo-col">
        <img
          src="/logos/logo_atq_home.svg"
          alt="ATQ Home"
          class="footer-logo"
        >
        <p class="footer-company-name">
          {{ $t('footer.company_full') }}
          <span class="footer-company-highlight">{{ $t('footer.company_name') }}</span>
        </p>
      </div>

      <!-- Contact Info Column -->
      <div class="footer-column">
        <h3 class="footer-h3">
          {{ $t('footer.contact') }}
        </h3>
        <ul class="footer-list">
          <li class="footer-li">
            <Icon
              name="lucide:phone"
              class="footer-icon text-[#008CED]"
            />
            <span class="footer-link">{{ CONTACT.PHONE }}</span>
          </li>
          <li class="footer-li">
            <Icon
              name="lucide:mail"
              class="footer-icon text-[#008CED]"
            />
            <a
              :href="CONTACT.MAILTO"
              class="footer-link"
            >
              {{ CONTACT.EMAIL }}
            </a>
          </li>
          <li class="footer-li">
            <Icon
              name="lucide:map-pin"
              class="footer-icon text-[#008CED]"
            />
            <span class="footer-link">{{ $t('footer.address') }}</span>
          </li>
        </ul>
      </div>

      <!-- Explore Column -->
      <div class="footer-column">
        <h3 class="footer-h3">
          {{ $t('footer.discover') }}
        </h3>
        <ul class="footer-list">
          <li
            v-for="item in navItems"
            :key="item.path"
            class="footer-li"
          >
            <NuxtLink
              :to="item.path"
              class="footer-link flex-link"
            >
              <Icon
                name="lucide:chevron-right"
                class="footer-icon-sm text-[#EB4899]"
              />
              {{ $t(item.labelKey) }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Connect Column -->
      <div class="footer-column">
        <h3 class="footer-h3">
          {{ $t('footer.connect') }}
        </h3>
        <div class="footer-social-media">
          <a
            :href="CONTACT.FACEBOOK"
            target="_blank"
            class="social-icon"
            aria-label="Facebook"
          >
            <img
              src="~/assets/icons/fb.svg"
              alt="Facebook"
              class="social-icon-img"
            >
          </a>
          <a
            :href="CONTACT.FACEBOOK"
            class="social-icon"
            aria-label="Zalo"
          >
            <img
              src="~/assets/icons/zalo.svg"
              alt="Zalo"
              class="social-icon-img"
            >
          </a>
          <a
            :href="CONTACT.MAILTO"
            class="social-icon"
            aria-label="Gmail"
          >
            <img
              src="~/assets/icons/mail.svg"
              alt="Gmail"
              class="social-icon-img"
            >
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { navItems } from '~/data/navigation'
import { CONTACT } from '~/constants/contact'
</script>

<style scoped>
.app-footer {
  width: 100%;
  height: 320px;
  background: #EBEBEB;
  display: flex;
  justify-content: center;
  align-items: center;
  border-top: 1px solid #FDF2F8;
}

.footer-container {
  width: 1232px;
  max-width: 100%;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
  padding: 0 20px;
  box-sizing: border-box;
}

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 220px; /* Default width */
  flex: none;
}

.footer-column:nth-child(2) {
  width: 280px; /* Liên hệ */
}

.footer-column:nth-child(3) {
  width: 160px; /* Khám phá */
}

.footer-column:nth-child(4) {
  width: 180px; /* Kết nối */
}

.footer-logo-col {
  justify-content: center;
  align-items: center;
  gap: 18px;
  width: 360px;
  margin-right: auto;
}

.footer-logo {
  width: 272px;
  height: 77px;
  object-fit: contain;
}

.footer-company-name {
  width: 100%;
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 134%;
  text-align: center;
  font-feature-settings: 'salt' on, 'liga' off;
  color: #000000;
  margin: 0;
}

.footer-company-highlight {
  font-weight: 700;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer-h3 {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 18px;
  line-height: 28px;
  color: #000000;
  margin: 0;
  width: 100%;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.footer-li {
  width: 100%;
  height: auto;
  min-height: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.footer-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin-top: 2px;
}

.footer-icon-sm {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 3px;
}

.flex-link {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-link {
  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #000000;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: #008CED;
}

.footer-social-media {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0;
  gap: 20px;
}

.social-icon-img {
  width: 30px;
  height: 30px;
  object-fit: contain;
  transition: opacity 0.2s ease;
}

.social-icon-img:hover {
  opacity: 0.7;
}

@media (max-width: 1024px) {
  .app-footer {
    height: auto;
    padding: 40px 0;
  }

  .footer-container {
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 32px;
  }

  .footer-column,
  .footer-column:nth-child(2),
  .footer-column:nth-child(3),
  .footer-column:nth-child(4) {
    align-items: flex-start;
    text-align: left;
    width: 280px;
    max-width: 100%;
  }

  .footer-logo-col {
    align-items: center;
    text-align: center;
    max-width: 100%;
    margin-right: 0;
  }

  .footer-company-name {
    text-align: center;
  }
}

@media (max-width: 768px) {
  .app-footer {
    padding: 32px 0;
  }

  .footer-container {
    gap: 28px;
  }

  .footer-column,
  .footer-column:nth-child(2),
  .footer-column:nth-child(3),
  .footer-column:nth-child(4) {
    width: 260px;
  }

  .footer-logo {
    width: 200px;
    height: auto;
  }

  .footer-company-name {
    font-size: 16px;
    width: auto;
  }

  .footer-h3 {
    font-size: 16px;
  }

  .footer-link {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .app-footer {
    padding: 24px 0;
  }

  .footer-container {
    gap: 24px;
    padding: 0 16px;
  }

  .footer-column,
  .footer-column:nth-child(2),
  .footer-column:nth-child(3),
  .footer-column:nth-child(4) {
    width: 240px;
  }

  .footer-logo-col {
    max-width: 100%;
  }

  .footer-logo {
    width: 160px;
  }

  .footer-company-name {
    font-size: 14px;
  }
}
</style>
