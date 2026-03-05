<template>
  <section class="enterprise-team">
    <div class="section-container">
      <h2 class="team-title-gradient">
        {{ t('enterprise.team.title') }}
      </h2>

      <div class="team-stats">
        <div class="team-stat-item">
          <div class="stat-count">
            40+
          </div>
          <div class="stat-label">
            {{ t('enterprise.team.staff') }}
          </div>
        </div>
        <div class="team-stat-item">
          <div class="stat-count">
            5+
          </div>
          <div class="stat-label">
            {{ t('enterprise.team.experts') }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>

<style scoped>
.enterprise-team {
  width: 100%;
  padding: 60px 0;
  background: #FFFFFF;
  display: flex;
  justify-content: center;
}

.section-container {
  width: 100%;
  max-width: 1170px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 27px;
}

.team-title-gradient {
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
}

.team-stats {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 64px;
}

.team-stat-item {
  width: 235px;
  height: 70px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  background: linear-gradient(#FFFFFF, #FFFFFF) padding-box,
              linear-gradient(282.82deg, #03B9E3 0%, #C82C88 100%) border-box;
  border: 2px solid transparent;
}

.stat-count {
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 20px;
  line-height: 52px;
  color: #000000;
  display: flex;
  align-items: center;
  text-align: center;
  margin: 0;
}

.stat-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 123.9%;
  color: #000000;
  margin: 0;
}

@media (max-width: 768px) {
  .enterprise-team {
    padding: 40px 0;
  }

  .section-container {
    padding: 0 16px;
    gap: 20px;
  }

  .team-title-gradient {
    font-size: 24px;
  }

  .team-stats {
    flex-direction: row;
    gap: 16px;
    width: 100%;
    padding: 0 16px;
  }

  .team-stat-item {
    width: 100%;
    max-width: 200px;
    height: 64px;
    border-radius: 16px;
  }

  .stat-count {
    font-size: 18px;
    line-height: 32px;
  }

  .stat-label {
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .team-stats {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .team-stat-item {
    max-width: 180px;
  }
}
</style>
