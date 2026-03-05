<template>
  <div class="relative w-[140px] h-[40px] bg-white rounded-[20px] flex overflow-hidden">
    <button
      class="w-1/2 h-full flex items-center justify-center gap-2 relative transition-all"
      :class="currentLang === 'vi'
        ? 'bg-gradient-to-t from-black/20 to-black/20 bg-[#0B4CFE] text-white rounded-[20px]'
        : 'text-black'"
      @click="setLang('vi')"
    >
      <div class="w-[20px] h-[13px] flex items-center justify-center">
        <FlagVNIcon class="block" />
      </div>
      <span class="text-[13px] font-normal leading-[18px]">VN</span>
    </button>
    <button
      class="w-1/2 h-full flex items-center justify-center gap-2 relative transition-all"
      :class="currentLang === 'en'
        ? 'bg-gradient-to-t from-black/20 to-black/20 bg-[#0B4CFE] text-white rounded-[20px]'
        : 'text-black'"
      @click="setLang('en')"
    >
      <div class="w-[20px] h-[13px] flex items-center justify-center">
        <FlagUKIcon class="block" />
      </div>
      <span class="text-[13px] font-normal leading-[18px]">EN</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import FlagVNIcon from '../icons/FlagVNIcon.vue'
import FlagUKIcon from '../icons/FlagUKIcon.vue'

const { locale: currentLang, setLocale: setLang } = useI18n()
</script>
