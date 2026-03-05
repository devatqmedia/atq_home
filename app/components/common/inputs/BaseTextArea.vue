<template>
  <div class="base-textarea">
    <label
      v-if="label"
      :for="textareaId"
    >{{ label }}</label>
    <textarea
      :id="textareaId"
      v-model="model"
      :placeholder="placeholder"
      :required="required"
      rows="5"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  placeholder?: string
  required?: boolean
}

defineProps<Props>()
const model = defineModel<string>()

const textareaId = `textarea-${Math.random().toString(36).slice(2, 8)}`
</script>

<style scoped>
.base-textarea {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.base-textarea label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
}

.base-textarea textarea {
  width: 100%;
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-main);
  font-size: 14px;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s;
}

.base-textarea textarea:focus {
  border-color: var(--color-primary);
}
</style>
