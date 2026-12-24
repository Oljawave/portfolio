<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'
import aituLogo from '../assets/images/aitu-logo.webp'

const { t, tm } = useI18n()

const openIndex = ref(0)

function toggle(i) {
  openIndex.value = openIndex.value === i ? -1 : i
}
</script>

<template>
  <section id="experience" class="wrap experience">
    <SectionHeading index="02 / 07" :title="t('experience.title')" :note="t('experience.total')" />

    <ul class="experience__list">
      <li
        v-for="(job, i) in tm('experience.jobs')"
        :key="job.company"
        class="experience__row"
        v-reveal="i * 60"
      >
        <button class="experience__head" @click="toggle(i)" :aria-expanded="openIndex === i">
          <span class="experience__period label">{{ job.period }}</span>
          <span class="experience__titles">
            <span class="experience__role">{{ job.role }}</span>
            <span class="experience__company label">{{ job.company }}</span>
          </span>
          <span class="experience__toggle" :class="{ 'is-open': openIndex === i }">+</span>
        </button>

        <div class="experience__body" :class="{ 'is-open': openIndex === i }">
          <ul class="experience__points">
            <li v-for="p in job.points" :key="p">{{ p }}</li>
          </ul>
        </div>
      </li>
    </ul>

    <div class="experience__edu" v-reveal>
      <span class="label">{{ t('experience.educationLabel') }}</span>
      <div class="experience__edu-row">
        <img
          :src="aituLogo"
          width="510"
          height="262"
          alt="Astana IT University"
          class="experience__edu-logo"
          loading="lazy"
          decoding="async"
        />
        <p>{{ t('experience.educationText') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  padding-bottom: 40px;
}

.experience__list {
  margin-top: 8px;
}

.experience__row {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
}

.experience__row:last-child {
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.experience__head {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 26px 0;
  text-align: left;
}

.experience__period {
  white-space: nowrap;
  min-width: 130px;
}

.experience__titles {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.experience__role {
  font-size: clamp(18px, 2.6vw, 26px);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.experience__toggle {
  font-size: 22px;
  font-weight: 300;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--black);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.35s var(--ease);
  flex-shrink: 0;
}

.experience__toggle.is-open {
  transform: rotate(135deg);
}

.experience__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s var(--ease);
}

.experience__body.is-open {
  grid-template-rows: 1fr;
}

.experience__body > * {
  overflow: hidden;
}

.experience__points {
  padding: 0 0 28px 146px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 68ch;
}

.experience__points li {
  position: relative;
  padding-left: 18px;
  font-size: 15px;
  line-height: 1.6;
  color: #333;
}

.experience__points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 1px;
  background: var(--black);
}

.experience__edu {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.experience__edu-row {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.experience__edu-logo {
  display: block;
  height: 56px;
  width: auto;
}

.experience__edu p {
  font-size: 16px;
}

@media (max-width: 640px) {
  .experience__head {
    grid-template-columns: 1fr auto;
  }
  .experience__period {
    grid-column: 1 / -1;
    order: -1;
    min-width: 0;
  }
  .experience__points {
    padding-left: 0;
  }
}
</style>
