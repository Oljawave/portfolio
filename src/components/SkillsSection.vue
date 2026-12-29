<script setup>
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
</script>

<template>
  <section id="skills" class="section skills-section">
    <div class="wrap">
      <h2 class="title">{{ t('skills.title') }}</h2>
      <dl class="skills">
        <div v-for="g in tm('skills.groups')" :key="g.title" class="split skills__group">
          <dt>{{ g.title }}</dt>
          <dd>{{ g.items.join(', ') }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  padding-top: 0;
}

.skills {
  margin-top: clamp(32px, 4vw, 56px);
}

.skills__group {
  gap: 8px 56px;
  padding: 28px 0;
  border-top: 1px solid var(--line);
  font-size: clamp(20px, 1.8vw, 25px);
  line-height: 1.45;
}

.skills__group dt {
  font-family: var(--display);
  font-weight: 600;
}
</style>
