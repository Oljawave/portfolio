<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm } = useI18n()

const meta = [
  { href: 'https://www.behance.net/olzhasgabdullin', handle: '@olzhasgabdullin' },
  { href: 'https://github.com/Oljawave/', handle: '@Oljawave' },
]

const links = computed(() => meta.map((m, i) => ({ ...m, ...tm('design.items')[i] })))
</script>

<template>
  <section id="design" class="wrap design">
    <SectionHeading index="05 / 07" :title="t('design.title')" />

    <div class="design__grid">
      <a
        v-for="(l, i) in links"
        :key="l.title"
        :href="l.href"
        target="_blank"
        rel="noopener"
        class="design__card"
        v-reveal="i * 80"
      >
        <span class="design__card-top">
          <span class="label">{{ l.handle }}</span>
          <span class="design__arrow">↗</span>
        </span>
        <span class="design__card-title">{{ l.title }}</span>
        <span class="design__card-desc">{{ l.desc }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.design {
  padding-bottom: 40px;
}

.design__grid {
  margin-top: 8px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  background: rgba(0, 0, 0, 0.12);
}

.design__card {
  background: var(--white);
  padding: 44px clamp(0px, 2vw, 8px) 44px 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
  transition:
    background 0.35s var(--ease),
    color 0.35s var(--ease);
}

.design__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.design__arrow {
  font-size: 20px;
  transition: transform 0.35s var(--ease);
}

.design__card-title {
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 800;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.design__card-desc {
  font-size: 14px;
  color: #444;
}

.design__card:hover {
  background: var(--black);
  color: var(--white);
}

.design__card:hover .design__card-desc {
  color: rgba(255, 255, 255, 0.6);
}

.design__card:hover .arrow,
.design__card:hover .design__arrow {
  transform: translate(4px, -4px);
}

@media (min-width: 760px) {
  .design__grid {
    grid-template-columns: 1fr 1fr;
  }
  .design__card {
    padding: 56px clamp(20px, 3vw, 40px);
  }
}
</style>
