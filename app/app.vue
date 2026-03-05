<script setup lang="ts">
const { locale } = useI18n()

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  script: [
    { src: 'https://www.google.com/recaptcha/api.js', async: true, defer: true }
  ],
  htmlAttrs: {
    lang: locale
  }
})

useSeoMeta({
  ogImage: '/images/og-image.jpg',
  twitterImage: '/images/og-image.jpg',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />

    <main class="flex-grow relative mx-auto w-full overflow-hidden">
      <NuxtPage />
    </main>

    <AppFooter />
  </div>
</template>

<style>
/* Header is already sticky in AppHeader.vue */
</style>
