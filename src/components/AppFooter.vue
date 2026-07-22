<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <hr class="hairline" />
    <div class="wrap footer__inner">
      <span class="label">© {{ year }} {{ t('footer.rights') }}</span>
      <a href="#top" class="label footer__top">{{ t('footer.top') }}</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-bottom: 28px;
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 0;
}

.footer__top {
  transition: opacity 0.3s var(--ease);
}

.footer__top:hover {
  opacity: 0.5;
}
</style>
