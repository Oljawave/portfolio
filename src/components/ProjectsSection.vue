<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm } = useI18n()

const meta = [
  {
    n: '01',
    href: 'https://jonde.kz/',
    domain: 'jonde.kz',
    access: 'live',
  },
  {
    n: '02',
    href: 'https://api.jonde.kz/swagger-ui/index.html#/',
    domain: 'api.jonde.kz/swagger-ui',
    access: 'live',
  },
  { n: '03', href: 'https://app.bloooom.kz/', domain: 'app.bloooom.kz', access: 'live' },
  {
    n: '04',
    href: null,
    domain: 'Telegram · Mini App',
    access: 'closed',
  },
  {
    n: '05',
    href: 'http://85.29.149.182:55580/dtj/org',
    domain: '85.29.149.182 / dtj / org',
    access: 'restricted',
  },
  {
    n: '06',
    href: 'http://85.29.149.182:55580/dtj/ops',
    domain: '85.29.149.182 / dtj / ops',
    access: 'restricted',
  },
  {
    n: '07',
    href: 'https://www.behance.net/olzhasgabdullin',
    domain: 'behance.net/olzhasgabdullin',
    access: 'view-only',
  },
]

const projects = computed(() =>
  meta.map((m, i) => ({ ...m, ...tm('projects.items')[i] })),
)

const badgeKey = { restricted: 'restricted', 'view-only': 'viewOnly', closed: 'closed' }
const staticAccess = ['restricted', 'closed']
</script>

<template>
  <section id="projects" class="wrap projects">
    <SectionHeading index="03 / 06" :title="t('projects.title')" />

    <ul class="projects__list">
      <li v-for="(p, i) in projects" :key="p.name" class="projects__row" v-reveal="i * 70">
        <component
          :is="staticAccess.includes(p.access) ? 'div' : 'a'"
          :href="staticAccess.includes(p.access) ? undefined : p.href"
          :target="staticAccess.includes(p.access) ? undefined : '_blank'"
          :rel="staticAccess.includes(p.access) ? undefined : 'noopener'"
          class="projects__link"
          :class="{ 'projects__link--static': staticAccess.includes(p.access) }"
        >
          <span class="projects__num label">{{ p.n }}</span>

          <span class="projects__main">
            <span class="projects__name">
              {{ p.name }}
              <sup
                v-if="p.access !== 'live'"
                class="projects__badge"
                :class="`projects__badge--${p.access}`"
                :title="t(`projects.badgeTitles.${badgeKey[p.access]}`)"
              >
                {{ t(`projects.badges.${badgeKey[p.access]}`) }}
              </sup>
            </span>
            <span class="projects__desc">{{ p.desc }}</span>
            <span class="projects__tags">
              <span v-for="tag in p.tags" :key="tag" class="label projects__tag">{{ tag }}</span>
            </span>
          </span>

          <span v-if="p.access === 'restricted'" class="projects__domain projects__domain--confidential label">
            {{ t('projects.confidential') }}
          </span>
          <span v-else class="projects__domain label">{{ p.domain }}</span>

          <span v-if="!staticAccess.includes(p.access)" class="projects__arrow" aria-hidden="true">↗</span>
        </component>
      </li>
    </ul>

    <div class="projects__notes">
      <p v-for="note in tm('projects.notes')" :key="note" class="projects__note label">
        {{ note }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding-bottom: 40px;
}

.projects__list {
  margin-top: 8px;
}

.projects__row {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
}

.projects__row:last-child {
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.projects__link {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 24px;
  padding: 30px 0;
  transition: opacity 0.3s var(--ease);
}

.projects__num {
  min-width: 26px;
  color: var(--grey);
}

.projects__main {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.projects__name {
  font-size: clamp(22px, 3.4vw, 34px);
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.projects__badge {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 1px solid var(--black);
  border-radius: 20px;
  padding: 4px 9px;
  color: var(--black);
}

.projects__badge--view-only {
  border-style: dashed;
  color: var(--grey);
  border-color: var(--grey);
}

.projects__desc {
  font-size: 14px;
  color: #444;
  line-height: 1.5;
  max-width: 58ch;
}

.projects__tags {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.projects__tag {
  color: var(--grey);
}

.projects__domain {
  display: none;
  white-space: nowrap;
  color: var(--grey);
}

.projects__domain--confidential {
  font-style: italic;
  letter-spacing: 0.08em;
}

.projects__arrow {
  font-size: 22px;
  transition: transform 0.35s var(--ease);
  flex-shrink: 0;
}

.projects__link:hover .projects__arrow {
  transform: translate(4px, -4px);
}

.projects__link:hover {
  opacity: 0.6;
}

.projects__link--static {
  cursor: default;
}

.projects__link--static:hover {
  opacity: 1;
}

.projects__notes {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.projects__note {
  max-width: 70ch;
  line-height: 1.6;
  text-transform: none;
  letter-spacing: 0;
}

@media (min-width: 760px) {
  .projects__domain {
    display: inline;
  }
}
</style>
