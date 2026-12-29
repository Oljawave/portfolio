<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="about" class="section about">
    <div class="wrap split">
      <h2 class="title">{{ t('about.title') }}</h2>
      <div>
        <div class="about__text">
          <p v-for="para in tm('about.paragraphs')" :key="para">{{ para }}</p>
        </div>
        <ul class="about__stats">
          <li v-for="s in tm('about.stats')" :key="s.label">
            <strong>{{ s.value }}</strong> {{ s.label }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--stage);
}

.about__text {
  display: grid;
  gap: 1.1em;
  max-width: 34em;
  font-size: clamp(19px, 1.7vw, 23px);
  line-height: 1.5;
}

.about__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 48px;
  line-height: 1.35;
}

.about__stats strong {
  display: block;
  font-family: var(--display);
  font-size: clamp(32px, 3vw, 42px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

@media (min-width: 760px) {
  .about__stats {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
