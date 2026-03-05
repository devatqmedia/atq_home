<template>
  <div class="contact-dialog-overlay">
    <div class="contact-dialog">
      <button
        class="close-button"
        @click="closeDialog"
      >
        &times;
      </button>

      <div class="contact-header">
        <h1>{{ $t('contact.title') }}</h1>
      </div>

      <div class="contact-content">
        <div class="contact-left-panel">
          <div class="section-connect">
            <h2>{{ $t('contact.connect.title') }}</h2>
            <p>{{ $t('contact.connect.question') }}</p>
            <p>{{ $t('contact.connect.ready') }}</p>
          </div>

          <div class="section-contact-coop">
            <h2>{{ $t('contact.cooperation.title') }}</h2>
            <div class="email-display">
              <span class="email-text">{{ CONTACT.EMAIL }}</span>
            </div>
          </div>
        </div>

        <form
          class="contact-right-form"
          @submit.prevent="submitForm"
        >
          <div class="form-row">
            <BaseInput
              v-model="formData.name"
              :label="$t('contact.form.name')"
              :placeholder="$t('contact.form.name')"
              required
            />
            <BaseInput
              v-model="formData.email"
              :label="'Email'"
              :placeholder="'Email'"
              type="email"
              required
            />
          </div>
          <BaseInput
            v-model="formData.subject"
            :label="$t('contact.form.subject')"
            :placeholder="$t('contact.form.subject')"
            required
          />
          <BaseTextArea
            v-model="formData.message"
            :label="$t('contact.form.message')"
            :placeholder="$t('contact.form.message')"
            required
          />
          <div
            class="g-recaptcha"
            data-sitekey="6LdZX5ArAAAAANOUKB0Gtv0q_tDuX4NCGSxq2P9T"
          />
          <BaseButton
            type="submit"
            class="w-full"
          >
            {{ $t('contact.form.submit') }}
          </BaseButton>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import BaseInput from '~/components/common/inputs/BaseInput.vue'
import BaseTextArea from '~/components/common/inputs/BaseTextArea.vue'
import BaseButton from '../buttons/BaseButton.vue'
import emailjs from '@emailjs/browser'
import { CONTACT } from '~/constants/contact'

const emit = defineEmits(['close', 'submit'])

const { t } = useI18n()
const siteKey = '6LdZX5ArAAAAANOUKB0Gtv0q_tDuX4NCGSxq2P9T'

const formData = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

onMounted(() => {
  const renderRecaptcha = () => {
    if ((window as unknown as { grecaptcha: unknown }).grecaptcha) {
      (window as unknown as { grecaptcha: { render: (el: Element | null, options: { sitekey: string }) => void } }).grecaptcha.render(document.querySelector('.g-recaptcha'), {
        sitekey: siteKey
      })
      return true
    }
    return false
  }

  if (!renderRecaptcha()) {
    const interval = setInterval(() => {
      if (renderRecaptcha()) {
        clearInterval(interval)
      }
    }, 500)
  }
})

const closeDialog = () => {
  emit('close')
}

const submitForm = () => {
  const { name, email, subject, message } = formData.value
  const recaptchaToken = (document.querySelector('[name="g-recaptcha-response"]') as HTMLInputElement)?.value

  if (!name || !email || !subject || !message) {
    alert(t('contact.validation.required'))
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert(t('contact.validation.invalidEmail'))
    return
  }

  if (!recaptchaToken) {
    alert(t('contact.validation.recaptcha'))
    return
  }

  emailjs.send(
    'service_84exv66',
    'template_p6b2yrh',
    {
      name,
      email,
      'time': new Date().toLocaleString(),
      subject,
      message,
      'g-recaptcha-response': recaptchaToken
    },
    'sbcSrFenBqHhenoeD'
  )
    .then(() => {
      alert(t('contact.validation.success'))
      formData.value = {
        name: '',
        email: '',
        subject: '',
        message: ''
      }
      emit('close')
      if ((window as unknown as { grecaptcha: unknown }).grecaptcha) {
        (window as unknown as { grecaptcha: { reset: () => void } }).grecaptcha.reset()
      }
    })
    .catch((err: Error) => {
      console.error('Email send failed:', err)
      alert(t('contact.validation.error'))
    })
}
</script>

<style scoped>
@import '@/assets/styles/_variables.css';

.contact-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  overflow-y: auto;
}

.contact-dialog {
  background: var(--gradient-dark-blue);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 8px;
  width: 100%;
  max-width: 1100px;
  max-height: 90vh;
  /* overflow-y: auto; */
  padding: 30px;
  color: var(--color-white);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.close-button {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  color: var(--color-white);
  font-size: 40px;
  cursor: pointer;
  z-index: 10;
}

.contact-header {
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 20px;
}

.contact-header h1 {
  font-size: 36px;
  font-weight: bold;
  margin: 0;
  color: var(--color-white);
  text-align: left;
}

.contact-content {
  display: flex;
  flex-grow: 1;
  gap: 30px;
  flex-direction: row;
  overflow-y: auto;
}

.contact-left-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding-right: 20px;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.contact-left-panel h2 {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 10px;
  color: var(--color-white);
}

.section-connect p {
  font-size: 14px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 5px;
}

.email-display {
  background-color: rgba(255, 255, 255, 0.1);
  padding: 10px 15px;
  border-radius: 4px;
  display: inline-block;
}

.email-text {
  font-size: 16px;
  color: var(--color-white);
  font-weight: 500;
}

.city-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.city-button {
  background-color: rgba(255, 255, 255, 0.1);
  color: var(--color-white);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 8px 15px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.city-button:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: var(--color-white);
}

.contact-right-form {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-left: 20px;
}

.contact-right-form .form-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.contact-right-form .form-row .base-input {
  flex: 1;
}

.contact-right-form :deep(.base-input input),
.contact-right-form :deep(.base-textarea textarea) {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: var(--color-white);
}

.contact-right-form :deep(.base-input input::placeholder),
.contact-right-form :deep(.base-textarea textarea::placeholder) {
  color: rgba(255, 255, 255, 0.6);
}

.contact-right-form :deep(.base-input label),
.contact-right-form :deep(.base-textarea label) {
  color: var(--color-white);
}

@media (max-width: 768px) {
  .close-button {
    font-size: 30px;
  }
  .contact-content {
    flex-direction: column;
  }
  .contact-left-panel {
    padding-right: 0;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    padding-bottom: 20px;
  }
  .contact-right-form {
    padding-left: 0;
    padding-top: 20px;
  }
  .contact-dialog {
    padding: 20px;
  }
  .contact-header h1 {
    font-size: 28px;
  }
}
</style>
