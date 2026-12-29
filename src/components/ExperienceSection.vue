<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import aituLogo from '../assets/images/aitu-logo.webp'
import factorLogo from '../assets/images/factor-logo.svg'
import kazakhmysLogo from '../assets/images/kazakhmys-logo.svg'

const PREVIEW = 2
// Same order as experience.jobs
const logos = [
  { src: factorLogo, w: 3130, h: 890 },
  { src: kazakhmysLogo, w: 1024, h: 374 },
]

const { t, tm } = useI18n()
const open = ref([])

function toggle(i) {
  open.value = open.value.includes(i) ? open.value.filter((n) => n !== i) : [...open.value, i]
}
const pointsOf = (job, i) => (open.value.includes(i) ? job.points : job.points.slice(0, PREVIEW))
</script>

<template>
  <section id="experience" class="section">
    <div class="wrap">
      <h2 class="title">{{ t('experience.title') }}</h2>
      <p class="experience__total">{{ t('experience.total') }}</p>

      <article v-for="(job, i) in tm('experience.jobs')" :key="job.company" class="split job">
        <div>
          <h3 class="job__role">{{ job.role }}</h3>
          <p>{{ job.company }}</p>
          <p class="job__period">{{ job.period }}</p>
          <img :src="logos[i].src" :width="logos[i].w" :height="logos[i].h" :alt="job.company" class="job__logo" />
        </div>
        <div>
          <ul class="job__points">
            <li v-for="p in pointsOf(job, i)" :key="p">{{ p }}</li>
          </ul>
          <button
            v-if="job.points.length > PREVIEW"
            type="button"
            class="link job__toggle"
            :aria-expanded="open.includes(i)"
            @click="toggle(i)"
          >
            {{ open.includes(i) ? t('projects.less') : t('projects.more') }}
          </button>
        </div>
      </article>

      <div class="split job">
        <h3 class="job__role">{{ t('experience.educationLabel') }}</h3>
        <div class="edu">
          <img :src="aituLogo" width="510" height="262" alt="Astana IT University" loading="lazy" decoding="async" />
          <p>{{ t('experience.educationText') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience__total {
  margin-top: 16px;
  font-size: clamp(20px, 1.8vw, 25px);
  color: var(--grey);
}

.job {
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1px solid var(--line);
}

.job__role {
  margin-bottom: 8px;
  font-size: clamp(24px, 2.2vw, 31px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.job__period {
  color: var(--grey);
}

.job__logo {
  display: block;
  width: auto;
  height: 44px;
  margin-top: 20px;
}

.job__points {
  display: grid;
  gap: 20px;
  max-width: 40em;
}

.job__toggle {
  margin-top: 24px;
}

.edu {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px 28px;
}

.edu img {
  display: block;
  width: auto;
  height: 68px;
}
</style>
