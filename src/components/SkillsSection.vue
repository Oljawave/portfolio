<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm } = useI18n()
</script>

<template>
  <section id="skills" class="wrap skills">
    <SectionHeading index="05 / 06" :title="t('skills.title')" />

    <div class="skills__grid">
      <div v-for="(g, i) in tm('skills.groups')" :key="g.title" class="skills__group" v-reveal="i * 70">
        <span class="label skills__group-title">{{ g.title }}</span>
        <ul class="skills__items">
          <li v-for="item in g.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  padding-bottom: 40px;
}

.skills__grid {
  margin-top: 8px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding: 40px 0;
}

.skills__group {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  padding-top: 20px;
}

.skills__group-title {
  display: block;
  margin-bottom: 16px;
}

.skills__items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skills__items li {
  font-size: clamp(17px, 2vw, 21px);
  font-weight: 500;
  letter-spacing: -0.01em;
}

@media (min-width: 700px) {
  .skills__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .skills__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
