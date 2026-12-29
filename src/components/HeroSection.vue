<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="top" class="hero">
    <div class="wrap hero__inner">
      <div class="hero__top">
        <span class="label">{{ t('hero.badge') }}</span>
        <span class="label">{{ t('hero.location') }}</span>
      </div>

      <h1 class="hero__title">
        <span class="hero__line">Olzhas</span>
        <span class="hero__line hero__line--outline">Gabdullin</span>
      </h1>

      <div class="hero__bottom">
        <p class="hero__role" v-html="t('hero.role')"></p>
        <a href="#projects" class="hero__scroll">
          <span class="hero__scroll-circle">
            <span class="hero__scroll-arrow">↓</span>
          </span>
          <span class="label">{{ t('hero.scroll') }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: calc(var(--header) + 28px);
  padding-bottom: 40px;
}

.hero__inner {
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.hero__top {
  display: flex;
  justify-content: space-between;
}

.hero__title {
  margin: auto 0;
  padding: 40px 0;
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.03em;
  font-size: clamp(56px, 13vw, 190px);
  text-transform: uppercase;
}

.hero__line {
  display: block;
}

.hero__line--outline {
  /* The fill is painted over the inner half of the stroke and hides overlapping glyph contours */
  -webkit-text-stroke: 3px var(--black);
  paint-order: stroke fill;
  color: var(--white);
}

.hero__bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.hero__role {
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 400;
  line-height: 1.3;
}

.hero__scroll {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hero__scroll-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--black);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: bob 2.4s ease-in-out infinite;
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(6px);
  }
}

.hero__scroll-arrow {
  font-size: 16px;
}
</style>
