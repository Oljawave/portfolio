<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm } = useI18n()
</script>

<template>
  <section id="about" class="wrap about">
    <SectionHeading index="01 / 07" :title="t('about.title')" />

    <div class="about__grid">
      <div class="about__text" v-reveal>
        <p v-for="para in tm('about.paragraphs')" :key="para">{{ para }}</p>
      </div>

      <dl class="about__stats">
        <div v-for="(s, i) in tm('about.stats')" :key="s.label" class="about__stat" v-reveal="i * 80">
          <dt class="about__stat-value">{{ s.value }}</dt>
          <dd class="about__stat-label label">{{ s.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding-bottom: 40px;
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 56px;
  padding: 48px 0 40px;
}

.about__text {
  font-size: clamp(16px, 2vw, 21px);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.01em;
  max-width: 62ch;
  display: flex;
  flex-direction: column;
  gap: 1.5em;
}

.about__stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px 24px;
}

.about__stat {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  padding-top: 14px;
}

.about__stat-value {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.about__stat-label {
  margin-top: 4px;
}

@media (min-width: 860px) {
  .about__grid {
    grid-template-columns: 1.4fr 1fr;
  }
}
</style>
