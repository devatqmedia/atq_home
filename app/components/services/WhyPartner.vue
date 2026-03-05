<template>
  <section class="why-partner">
    <div class="section-container">
      <h2 class="section-title-gradient">
        {{ t('services.why.title') }}
      </h2>

      <div class="items-container">
        <div class="items-row top-row">
          <div
            v-for="(item, index) in topRowItems"
            :key="index"
            class="partner-item"
          >
            <div class="icon-frame">
              <img
                :src="item.icon"
                :alt="item.title"
                class="icon-img"
              >
            </div>
            <h3 class="item-title">
              {{ item.title }}
            </h3>
            <p class="item-description">
              {{ item.description }}
            </p>
          </div>
        </div>

        <div class="items-row bottom-row">
          <div
            v-for="(item, index) in bottomRowItems"
            :key="index"
            class="partner-item large"
          >
            <div class="icon-frame">
              <img
                :src="item.icon"
                :alt="item.title"
                class="icon-img"
              >
            </div>
            <h3 class="item-title">
              {{ item.title }}
            </h3>
            <p class="item-description">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const topRowItems = computed(() => [
  {
    title: t('services.why.items.strategy.title'),
    description: t('services.why.items.strategy.description'),
    icon: '/logos/1.svg'
  },
  {
    title: t('services.why.items.solution.title'),
    description: t('services.why.items.solution.description'),
    icon: '/logos/2.svg'
  },
  {
    title: t('services.why.items.focus.title'),
    description: t('services.why.items.focus.description'),
    icon: '/logos/3.svg'
  }
])

const bottomRowItems = computed(() => [
  {
    title: t('services.why.items.partnership.title'),
    description: t('services.why.items.partnership.description'),
    icon: '/logos/4.svg'
  },
  {
    title: t('services.why.items.creative.title'),
    description: t('services.why.items.creative.description'),
    icon: '/logos/5.svg'
  }
])
</script>

<style scoped>
.why-partner {
  position: relative;
  width: 100%;
  padding: 100px 0;
  background: linear-gradient(282.82deg, #C2E7FF 0.06%, #FFCDFE 99.94%);
  display: flex;
  justify-content: center;
  border-top: 1px solid #000000;
  border-bottom: 1px solid #000000;
  box-sizing: border-box;
}

.section-container {
  width: 100%;
  max-width: 1362px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 68px;
  z-index: 1;
}

.section-title-gradient {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 32px;
  line-height: 110%;
  text-align: center;
  background: linear-gradient(90deg, #008CED 0%, #FF68D2 55.29%, #C5008B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  width: 100%;
  font-feature-settings: 'salt' on, 'liga' off;
}

.items-container {
  display: flex;
  flex-direction: column;
  gap: 60px;
  width: 100%;
}

.items-row {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
  gap: 25px;
  width: 100%;
}

.partner-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  width: 443px;
  text-align: center;
}

.partner-item.large {
  width: 426px;
}

.icon-frame {
  width: 58px;
  height: 58px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.icon-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.item-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 20px;
  line-height: 28px;
  color: #E600A2;
  margin: 0;
}

.item-description {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  color: #4A5565;
  margin: 0;
  width: 100%;
}

@media (max-width: 1200px) {
  .items-row {
    flex-wrap: wrap;
    gap: 40px;
  }
  .partner-item, .partner-item.large {
    width: 100%;
    max-width: 400px;
  }
}

@media (max-width: 768px) {
  .why-partner {
    padding: 48px 0;
  }
  .section-container {
    gap: 32px;
    padding: 0 16px;
  }
  .section-title-gradient {
    font-size: 24px;
  }
  .items-container {
    gap: 32px;
  }
  .items-row {
    gap: 32px;
  }
  .partner-item, .partner-item.large {
    gap: 12px;
  }
  .item-title {
    font-size: 18px;
    line-height: 24px;
  }
  .item-description {
    font-size: 14px;
    line-height: 22px;
  }
  .icon-frame {
    width: 48px;
    height: 48px;
  }
}

@media (max-width: 480px) {
  .why-partner {
    padding: 36px 0;
  }
  .section-title-gradient {
    font-size: 20px;
  }
}
</style>
