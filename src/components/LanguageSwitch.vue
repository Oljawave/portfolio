<script setup>
import { useI18n } from 'vue-i18n'
import { setLocale, SUPPORTED_LOCALES } from '@/i18n'

defineProps({
  variant: { type: String, default: 'light' },
})

const { locale, t } = useI18n()
</script>

<template>
  <div class="lang" :class="`lang--${variant}`">
    <button
      v-for="l in SUPPORTED_LOCALES"
      :key="l"
      class="lang__item"
      :class="{ 'is-active': locale === l }"
      @click="setLocale(l)"
      type="button"
    >
      {{ t(`lang.${l}`) }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
}

.lang__item {
  padding: 6px 8px;
  color: var(--grey);
  transition: color 0.25s var(--ease);
}

.lang--light .lang__item.is-active {
  color: var(--black);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.lang--light .lang__item:hover {
  color: var(--black);
}

.lang--dark .lang__item {
  color: rgba(255, 255, 255, 0.5);
}

.lang--dark .lang__item.is-active {
  color: var(--white);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.lang--dark .lang__item:hover {
  color: var(--white);
}
</style>
