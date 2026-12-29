<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import DeviceMockup from './DeviceMockup.vue'
import madiyar from '../assets/images/freelance-madiyar.webp'
import jaryq from '../assets/images/freelance-jaryq.webp'
import jonde from '../assets/images/freelance-jonde-landing.webp'
import serpin from '../assets/images/freelance-serpin.webp'

const { t, tm } = useI18n()

const meta = [
  { href: 'https://madiyar-sayabek.vercel.app/', domain: 'madiyar-sayabek.vercel.app', img: madiyar },
  { href: 'https://jaryq-cut.vercel.app/', domain: 'jaryq-cut.vercel.app', img: jaryq },
  { href: 'https://jonde.kz/', domain: 'jonde.kz', img: jonde },
  { href: 'https://oljawave.vercel.app/', domain: 'oljawave.vercel.app', img: serpin, mockup: true },
]
const sites = computed(() => meta.map((m, i) => ({ ...m, ...tm('freelance.items')[i] })))

const profiles = ['https://www.behance.net/olzhasgabdullin', 'https://github.com/Oljawave/']
const more = computed(() => profiles.map((href, i) => ({ href, ...tm('design.items')[i] })))
</script>

<template>
  <section id="freelance" class="section">
    <div class="wrap">
      <h2 class="title">{{ t('freelance.title') }}</h2>

      <ul class="sites">
        <li v-for="s in sites" :key="s.href">
          <a :href="s.href" target="_blank" rel="noopener" class="site">
            <span class="site__stage">
              <img v-if="s.mockup" :src="s.img" width="1440" height="900" :alt="s.name" loading="lazy" decoding="async" />
              <DeviceMockup v-else :img="{ src: s.img, w: 1440, h: 900 }" :alt="s.name" />
            </span>
            <span class="site__name">{{ s.name }}</span>
            <span>{{ s.desc }}</span>
            <span class="link">{{ s.domain }}</span>
          </a>
        </li>
      </ul>

      <div class="split more">
        <h3 class="more__title">{{ t('design.title') }}</h3>
        <ul class="more__list">
          <li v-for="m in more" :key="m.href">
            <a :href="m.href" target="_blank" rel="noopener" class="link more__link">{{ m.title }}</a>
            <p>{{ m.desc }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sites {
  display: grid;
  gap: 56px 32px;
  margin-top: clamp(40px, 5vw, 72px);
}

@media (min-width: 760px) {
  .sites {
    grid-template-columns: 1fr 1fr;
    row-gap: 80px;
  }
}

.site {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.site__stage {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 10;
  container-type: size;
  margin-bottom: 14px;
  background: var(--stage);
}

.site__stage > img {
  display: block;
  width: 100%;
  height: 100%;
}

.site__name {
  font-family: var(--display);
  font-size: clamp(26px, 2.4vw, 34px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.site:hover .link {
  text-decoration-thickness: 3px;
}

.more {
  margin-top: clamp(72px, 9vw, 120px);
}

.more__title {
  font-size: clamp(26px, 2.4vw, 34px);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.more__list {
  display: grid;
  gap: 32px;
}

.more__link {
  font-family: var(--display);
  font-size: clamp(26px, 2.4vw, 34px);
  line-height: 1.35;
}

@media (min-width: 600px) {
  .more__list {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
