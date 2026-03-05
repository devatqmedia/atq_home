<template>
  <section class="enterprise-hero">
    <div class="hero-bg" />
  </section>
</template>

<style scoped>
.enterprise-hero {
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
  background: linear-gradient(282.82deg, rgba(215, 247, 255, 0.46) 0.06%, rgba(178, 0, 105, 0.46) 86.5%),
              url('/images/enterprise/casestudy-04.jpg');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

@media (max-width: 768px) {
  .enterprise-hero {
    height: 300px;
  }
}
</style>
