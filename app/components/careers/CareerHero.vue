<template>
  <section class="career-hero">
    <div class="hero-bg" />
  </section>
</template>

<style scoped>
.career-hero {
  position: relative;
  width: 100%;
  height: 536px;
  overflow: hidden;
  display: flex;
  align-items: center;
  clip-path: polygon(0 0, 100% 0, 100% 84%, 0 100%);
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(282.82deg, rgba(215, 247, 255, 0.58) 0.06%, rgba(200, 44, 136, 0.58) 86.5%),
              url('/images/enterprise/casestudy-04.jpg');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.hero-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 135px;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  max-width: 612px;
}

.hero-title {
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 36px;
  line-height: 52px;
  color: #FFFFFF;
  margin: 0;
}

.hero-description {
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
  justify-content: center;
  width: 310px;
  height: 54px;
  background: linear-gradient(282.82deg, #03B9E3 0.06%, #C82C88 99.94%);
  box-shadow: 0px 4px 10px rgba(145, 0, 101, 0.5);
  border-radius: 100px;
  border: none;
  cursor: pointer;
  margin-top: 12px;
}

.cta-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 18px;
  letter-spacing: -0.01em;
  color: #FFFFFF;
}

@media (max-width: 1024px) {
  .hero-container {
    padding: 0 40px;
  }

  .career-hero {
    height: 420px;
  }
}

@media (max-width: 768px) {
  .career-hero {
    height: 320px;
    clip-path: polygon(0 0, 100% 0, 100% 90%, 0 100%);
  }

  .hero-container {
    padding: 0 24px;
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
    max-width: 280px;
    height: 48px;
    padding: 12px;
  }
}

@media (max-width: 480px) {
  .career-hero {
    height: 260px;
    clip-path: polygon(0 0, 100% 0, 100% 92%, 0 100%);
  }
}
</style>
