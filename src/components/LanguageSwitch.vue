<script setup>
import { useI18n } from 'vue-i18n'
import { setLocale, SUPPORTED_LOCALES } from '@/i18n'

const { locale, t } = useI18n()
</script>

<template>
  <div class="lang">
    <button
      v-for="l in SUPPORTED_LOCALES"
      :key="l"
      class="lang__item"
      :class="{ 'is-active': locale === l }"
      @click="setLocale(l)"
      type="button"
      :aria-pressed="locale === l"
    >
      {{ t(`lang.${l}`) }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  font-size: 16px;
  display: flex;
  margin-left: -10px;
}

.lang__item {
  min-height: 44px;
  padding: 0 10px;
  color: var(--grey);
}

.lang__item.is-active,
.lang__item:hover {
  color: var(--black);
}

.lang__item.is-active {
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.35em;
}
</style>
