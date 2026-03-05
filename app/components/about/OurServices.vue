<template>
  <section class="business-section">
    <!-- Background blobs for aesthetic -->
    <div class="bg-blob blob-1" />
    <div class="bg-blob blob-2" />

    <div class="section-container">
      <div class="heading">
        <h2 class="section-title-gradient">
          {{ t('about.business.title') }}
        </h2>
        <p class="section-subtitle">
          {{ t('about.business.subtitle') }}
        </p>
      </div>

      <div class="cards-grid">
        <div
          v-for="(service, index) in services"
          :key="index"
          class="business-card"
        >
          <!-- Card Content Wrapper -->
          <div class="card-inner">
            <!-- 1. Large Number -->
            <div class="card-number">
              {{ index + 1 }}
            </div>

            <!-- 2. Export/Arrow Icon -->
            <div class="export-icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 11L21.2 2.80005"
                  stroke="white"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 6.8V2H17.2"
                  stroke="white"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V13"
                  stroke="white"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <!-- 3. Floating Image -->
            <div class="image-wrapper">
              <img
                :src="service.image"
                :alt="service.title"
                class="floating-img"
              >
            </div>

            <!-- 4. Text Content (Title & Description) -->
            <div class="text-content">
              <h3 class="card-title">
                {{ service.title }}
              </h3>
              <p class="card-description">
                {{ service.description }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Button -->
      <NuxtLink
        to="/services"
        class="see-more-btn"
      >
        <span>{{ t('common.seeMore') }}</span>
        <div class="btn-arrow">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line
              x1="5"
              y1="12"
              x2="19"
              y2="12"
            />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const services = computed(() => [
  {
    title: t('services.grid.advertising.title'),
    description: t('services.grid.advertising.description'),
    image: '/images/about/service-ads.png'
  },
  {
    title: t('services.grid.web.title'),
    description: t('services.grid.web.description'),
    image: '/images/about/service-web.png'
  },
  {
    title: t('services.grid.video.title'),
    description: t('services.grid.video.description'),
    image: '/images/about/service-video.png'
  },
  {
    title: t('services.grid.seo.title'),
    description: t('services.grid.seo.description'),
    image: '/images/about/service-seo.png'
  }
])
</script>

<style scoped>
.business-section {
  position: relative;
  width: 100%;
  padding: 100px 0;
  background-color: #F0F4FF;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

/* Background Blobs */
.bg-blob {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  filter: blur(120px);
  z-index: 0;
  opacity: 0.4;
}

.blob-1 {
  background: radial-gradient(circle, #D4E8FF 0%, transparent 70%);
  left: -200px;
  top: 10%;
}

.blob-2 {
  background: radial-gradient(circle, #F3D9FF 0%, transparent 70%);
  right: -200px;
  bottom: 10%;
}

.section-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1240px;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 80px;
}

.heading {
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
  color: #333;
  margin: 0;
}

.cards-grid {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 28px;
  width: 100%;
  flex-wrap: wrap;
}

.business-card {
  position: relative;
  width: 275px;
  height: 404px;
  background: linear-gradient(204.6deg, #47BBFF 0.19%, #6C003E 70.6%);
  box-shadow: 0px 12px 10px -3px rgba(52, 23, 82, 0.5);
  border-radius: 16px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
  overflow: hidden;
}

.business-card:hover {
  width: 289px;
  height: 424px;
  box-shadow: 0px 12px 23px -3px #5C0B63;
  margin-top: -10px;
  margin-bottom: -10px;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
}

/* 1. Large Number 96px */
.card-number {
  position: absolute;
  left: 21px;
  top: 5px;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 96px;
  line-height: 110%; /* adjusted to look like design */
  color: #FFFFFF;
  z-index: 2;
  transition: all 0.4s ease;
}

/* 2. Export Icon 48x48 at 212, 13 */
.export-icon {
  position: absolute;
  width: 48px;
  height: 48px;
  left: 212px;
  top: 13px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
  transition: all 0.4s ease;
}

.business-card:hover .export-icon {
  opacity: 0;
  visibility: hidden;
}

/* 3. Floating Image */
.image-wrapper {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.floating-img {
  width: 160px;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.business-card:hover .image-wrapper {
  left: calc(100% - 60px);
  top: 60px;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
}

.business-card:hover .floating-img {
  width: 100%;
}

/* 4. Text Content */
.text-content {
  position: absolute;
  left: 30px;
  bottom: 30px;
  width: calc(100% - 60px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 3;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 22px;
  line-height: normal;
  color: #FFFFFF;
  margin: 0;
}

.card-description {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 28px;
  color: #FFFFFF;
  margin: 0;
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  visibility: hidden;
}

.business-card:hover .card-description {
  opacity: 1;
  max-height: 200px;
  visibility: visible;
}

/* See More Button */
.see-more-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 4px 4px 4px 24px;
  background: linear-gradient(90deg, #0076C4 0%, #9D3C8B 100%);
  border-radius: 100px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.see-more-btn span {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: white;
}

.btn-arrow {
  width: 44px;
  height: 44px;
  background: white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #610B45;
}

.see-more-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

@media (max-width: 1200px) {
  .cards-grid {
    gap: 20px;
  }

  .business-card {
    width: 240px;
    height: 360px;
  }

  .business-card:hover {
    width: 255px;
    height: 380px;
  }
}

@media (max-width: 1024px) {
  .business-section {
    padding: 60px 0;
  }

  .section-container {
    gap: 40px;
    padding: 0 16px;
  }

  .section-title-gradient {
    font-size: 36px;
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    max-width: 580px;
    margin: 0 auto;
  }

  .business-card {
    width: 100%;
    height: 360px;
  }

  .business-card:hover {
    width: 100%;
    height: 360px;
    margin-top: 0;
    margin-bottom: 0;
  }
}

@media (max-width: 768px) {
  .business-section {
    padding: 48px 0;
  }

  .section-container {
    gap: 32px;
  }

  .section-title-gradient {
    font-size: 28px;
  }

  .section-subtitle {
    font-size: 15px;
  }

  .cards-grid {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    padding: 0 16px;
    width: 100%;
  }

  .business-card {
    width: 100%;
    max-width: 340px;
    height: 360px;
  }

  .business-card:hover {
    width: 100%;
    max-width: 340px;
    height: 360px;
    margin-top: 0;
    margin-bottom: 0;
    box-shadow: 0px 12px 10px -3px rgba(52, 23, 82, 0.5);
  }

  .card-number {
    font-size: 72px;
    left: 16px;
  }

  .export-icon {
    width: 36px;
    height: 36px;
    left: auto;
    right: 12px;
    top: 12px;
  }

  .text-content {
    left: 20px;
    bottom: 20px;
    width: calc(100% - 40px);
    gap: 8px;
  }

  .card-title {
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .business-section {
    padding: 36px 0;
  }

  .section-title-gradient {
    font-size: 24px;
  }

  .business-card {
    max-width: 280px;
    height: 340px;
  }

  .business-card:hover {
    max-width: 280px;
    height: 340px;
  }
}
</style>
