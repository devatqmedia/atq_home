<template>
  <div class="base-input">
    <label
      v-if="label"
      :for="inputId"
    >{{ label }}</label>
    <input
      :id="inputId"
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :required="required"
    >
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  placeholder?: string
  type?: string
  required?: boolean
}

defineProps<Props>()
const model = defineModel<string>()

const inputId = `input-${Math.random().toString(36).slice(2, 8)}`
</script>

<style scoped>
.base-input {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.base-input label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
}

.base-input input {
  width: 100%;
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-main);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.base-input input:focus {
  border-color: var(--color-primary);
}
</style>
