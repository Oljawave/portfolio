<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ProjectGallery from './ProjectGallery.vue'

const { t, tm } = useI18n()

const files = import.meta.glob('../assets/images/*.webp', { eager: true, import: 'default' })
const shot = (file, w, h) => ({ src: files[`../assets/images/${file}.webp`], w, h })

// Same order as projects.items; `note` is an index in projects.notes
const meta = [
  {
    href: 'https://jonde.kz/',
    domain: 'jonde.kz',
    images: [
      shot('jonde-1', 1715, 950),
      shot('jonde-2', 1509, 947),
      shot('jonde-3', 1592, 949),
      shot('jonde-4', 1577, 950),
      shot('jonde-5', 1563, 949),
    ],
  },
  {
    href: 'https://apps.apple.com/kz/app/jonde/id6788039252',
    domain: 'App Store',
    framed: false,
    images: [shot('jonde-app-1', 2000, 1500), ...[2, 3, 4, 5, 6, 7, 8].map((n) => shot(`jonde-app-${n}`, 1000, 1250))],
  },
  { images: [shot('jonde-api-1', 1282, 877), shot('jonde-api-2', 1359, 844)] },
  {
    href: 'https://app.bloooom.kz/',
    domain: 'app.bloooom.kz',
    images: [shot('bloooom-1', 1096, 657), shot('bloooom-2', 1005, 601)],
  },
  { images: [1, 2, 3].map((n) => shot(`bloooom-tg-${n}`, 390, 844)) },
  { note: 0, images: [shot('dtj-org-2', 1918, 951), shot('dtj-org-1', 1917, 947)] },
  {
    note: 0,
    images: [
      shot('dtj-org-3', 1915, 951),
      shot('dtj-ops-4', 1914, 948),
      shot('dtj-ops-3', 1913, 947),
      shot('dtj-ops-2', 1916, 945),
      shot('dtj-ops-1', 1917, 950),
      shot('dtj-org-4', 1915, 945),
    ],
  },
  { note: 1, href: 'https://www.behance.net/olzhasgabdullin', domain: 'Behance' },
  { images: [shot('reccom-1', 1902, 952), shot('reccom-2', 1897, 943)] },
]

const projects = computed(() =>
  meta.map((m, i) => ({
    ...m,
    ...tm('projects.items')[i],
    access: m.note === undefined ? !m.href && t('projects.noLink') : tm('projects.notes')[m.note],
  })),
)
</script>

<template>
  <section id="projects" class="section projects">
    <div class="wrap">
      <h2 class="title">{{ t('projects.title') }}</h2>

      <article v-for="p in projects" :key="p.name" class="project" :class="{ 'project--text': !p.images }">
        <div class="project__info">
          <h3 class="project__name">{{ p.name }}</h3>
          <div class="project__body">
            <p>{{ p.desc }}</p>
            <p class="project__muted">{{ p.tags.join(', ') }}</p>
            <a v-if="p.href" :href="p.href" target="_blank" rel="noopener" class="link">
              {{ t('projects.open', { place: p.domain }) }}
            </a>
            <p v-if="p.access" class="project__muted">{{ p.access }}</p>
          </div>
        </div>
        <ProjectGallery v-if="p.images" :name="p.name" :images="p.images" :framed="p.framed ?? true" />
      </article>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding-top: 0;
}

.project {
  display: grid;
  gap: 28px;
  margin-top: 56px;
  padding-top: 40px;
  border-top: 1px solid var(--line);
}

.project__info,
.project__body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.project__name {
  font-size: clamp(28px, 2.7vw, 38px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.project__muted {
  color: var(--grey);
}

@media (min-width: 1000px) {
  .project {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    gap: 56px;
    margin-top: 72px;
    padding-top: 56px;
  }

  /* No screenshots: the description takes the gallery's column */
  .project--text .project__info {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: subgrid;
    column-gap: 56px;
  }

  .project--text .project__body {
    max-width: 38em;
  }
}
</style>
