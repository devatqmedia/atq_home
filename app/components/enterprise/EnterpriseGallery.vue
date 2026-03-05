<template>
  <section class="enterprise-gallery">
    <div class="gallery-container">
      <div class="gallery-column left">
        <div class="case-item case-1">
          <div class="image-wrapper overlay-pink">
            <img
              src="/images/enterprise/casestudy-01.jpg"
              alt="Case Study 01"
            >
          </div>
        </div>
        <div class="case-item case-3">
          <div class="image-wrapper overlay-warm">
            <img
              src="/images/enterprise/casestudy-03.jpg"
              alt="Case Study 03"
            >
          </div>
        </div>

        <div class="recruitment-teaser">
          <h3 class="recruitment-title">
            {{ t('enterprise.gallery.title') }}
          </h3>
          <button
            class="see-more-btn"
            @click="handleSeeMore"
          >
            <span class="btn-text">{{ t('common.seeMore') }}</span>
            <div class="btn-icon">
              <svg
                width="17"
                height="15"
                viewBox="0 0 17 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.5 7.36502H15.5M15.5 7.36502L9.5 1.36502M15.5 7.36502L9.5 13.365"
                  stroke="#000000"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <div class="gallery-column right">
        <div class="case-item case-2">
          <div class="image-wrapper overlay-gray">
            <img
              src="/images/enterprise/casestudy-02.jpg"
              alt="Case Study 02"
            >
          </div>
        </div>
        <div class="case-item case-4">
          <div class="image-wrapper overlay-blue">
            <img
              src="/images/enterprise/casestudy-04.jpg"
              alt="Case Study 04"
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const handleSeeMore = () => {
  navigateTo(localePath('/careers'))
}
</script>

<style scoped>
.enterprise-gallery {
  width: 100%;
  padding: 60px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.gallery-container {
  width: 100%;
  max-width: 1440px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 24px;
  padding: 0 55px;
}

.gallery-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
  flex: 1;
}

.case-item {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.image-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.case-1 .image-wrapper { height: 429.89px; }
.case-2 .image-wrapper { height: 677.55px; }
.case-3 .image-wrapper { height: 409.31px; }
.case-4 .image-wrapper { height: 352.73px; }

.overlay-pink::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(167, 0, 191, 0.2);
}

.overlay-warm::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(248, 169, 255, 0.2);
}

.overlay-gray::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.05);
  backdrop-filter: grayscale(1);
}

.overlay-blue::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(72, 115, 255, 0.32);
}

.recruitment-teaser {
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12.19px;
  padding-right: 20px;
}

.recruitment-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 32px;
  line-height: 43px;
  color: #000000;
  margin: 0;
}

.see-more-btn {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 8px 8px 8px 16px;
  gap: 12px;
  width: 162px;
  height: 56px;
  background: linear-gradient(90deg, #0086BA 0%, #B40073 100%);
  box-shadow: 0px 4px 10px rgba(145, 0, 101, 0.5);
  border-radius: 38px;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.see-more-btn:hover {
  transform: scale(1.02);
}

.btn-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  letter-spacing: -0.01em;
  color: #FFFFFF;
}

.btn-icon {
  width: 40px;
  height: 40px;
  background: #FFFFFF;
  border-radius: 33px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.btn-icon svg path {
  stroke: #000000;
}

@media (max-width: 1024px) {
  .gallery-container {
    flex-direction: column;
    padding: 0 24px;
  }

  .gallery-column.left {
    padding-top: 0;
  }

  .case-1 .image-wrapper,
  .case-2 .image-wrapper,
  .case-3 .image-wrapper,
  .case-4 .image-wrapper {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .enterprise-gallery {
    padding: 40px 0;
  }

  .gallery-container {
    padding: 0 16px;
    gap: 16px;
  }

  .gallery-column {
    gap: 16px;
  }

  .case-1 .image-wrapper,
  .case-2 .image-wrapper,
  .case-3 .image-wrapper,
  .case-4 .image-wrapper {
    height: 220px;
  }

  .recruitment-teaser {
    margin-top: 16px;
    align-items: center;
    text-align: center;
    padding-right: 0;
  }

  .recruitment-title {
    font-size: 24px;
    line-height: 32px;
  }

  .see-more-btn {
    width: 148px;
    height: 48px;
    padding: 6px 6px 6px 14px;
  }

  .btn-text {
    font-size: 16px;
  }

  .btn-icon {
    width: 36px;
    height: 36px;
  }
}

@media (max-width: 480px) {
  .enterprise-gallery {
    padding: 28px 0;
  }

  .case-1 .image-wrapper,
  .case-2 .image-wrapper,
  .case-3 .image-wrapper,
  .case-4 .image-wrapper {
    height: 180px;
  }

  .recruitment-title {
    font-size: 20px;
    line-height: 28px;
  }
}
</style>
