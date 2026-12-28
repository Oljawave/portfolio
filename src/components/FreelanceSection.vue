<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'
import madiyar from '../assets/images/freelance-madiyar.webp'
import jaryq from '../assets/images/freelance-jaryq.webp'
import jonde from '../assets/images/freelance-jonde-landing.webp'
import serpin from '../assets/images/freelance-serpin.webp'

const { t, tm } = useI18n()

const meta = [
  { href: 'https://madiyar-sayabek.vercel.app/', domain: 'madiyar-sayabek.vercel.app', img: madiyar },
  { href: 'https://jaryq-cut.vercel.app/', domain: 'jaryq-cut.vercel.app', img: jaryq },
  { href: 'https://jonde.kz/', domain: 'jonde.kz', img: jonde },
  { href: 'https://oljawave.vercel.app/', domain: 'oljawave.vercel.app', img: serpin },
]

const sites = computed(() => meta.map((m, i) => ({ ...m, ...tm('freelance.items')[i] })))
</script>

<template>
  <section id="freelance" class="wrap freelance">
    <SectionHeading index="04 / 07" :title="t('freelance.title')" />

    <ul class="freelance__grid">
      <li v-for="(s, i) in sites" :key="s.href" v-reveal="i * 80">
        <a :href="s.href" target="_blank" rel="noopener" class="freelance__card">
          <span class="freelance__shot">
            <img :src="s.img" width="1440" height="900" :alt="s.name" loading="lazy" decoding="async" />
          </span>
          <span class="freelance__top">
            <span class="freelance__name">{{ s.name }}</span>
            <span class="freelance__arrow" aria-hidden="true">↗</span>
          </span>
          <span class="freelance__desc">{{ s.desc }}</span>
          <span class="freelance__domain label">{{ s.domain }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.freelance {
  padding-bottom: 40px;
}

.freelance__grid {
  margin-top: 8px;
  padding: 40px 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px 24px;
}

.freelance__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.freelance__shot {
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.12);
  margin-bottom: 8px;
  transition: border-color 0.3s var(--ease);
}

.freelance__shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.6s var(--ease);
}

.freelance__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.freelance__name {
  font-size: clamp(20px, 2.4vw, 26px);
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}

.freelance__arrow {
  font-size: 20px;
  transition: transform 0.35s var(--ease);
}

.freelance__desc {
  font-size: 14px;
  color: #444;
  line-height: 1.5;
}

.freelance__domain {
  text-transform: none;
  letter-spacing: 0.04em;
}

.freelance__card:hover .freelance__shot {
  border-color: var(--black);
}

.freelance__card:hover .freelance__shot img {
  transform: scale(1.03);
}

.freelance__card:hover .freelance__arrow {
  transform: translate(4px, -4px);
}

.freelance__card:focus-visible {
  outline: 2px solid var(--black);
  outline-offset: 4px;
}

@media (min-width: 700px) {
  .freelance__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
