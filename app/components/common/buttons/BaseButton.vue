<template>
  <button
    class="button-base"
    :type="type"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <div
      v-if="$slots.icon"
      class="button-icon"
    >
      <slot name="icon" />
    </div>
    <span class="button-text">
      <slot />
    </span>
    <div
      v-if="$slots.iconAfter"
      class="button-icon"
    >
      <slot name="iconAfter" />
    </div>
  </button>
</template>

<script setup lang="ts">
interface Props {
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

defineProps<Props>()
defineEmits(['click'])
</script>

<style scoped>
@import '@/assets/styles/_button-base.css';
</style>
