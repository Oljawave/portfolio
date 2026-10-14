<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  text: { type: String, required: true },
})

const { t } = useI18n()

const el = ref(null)
const expanded = ref(false)
const overflowing = ref(false)

function measure() {
  if (!el.value || expanded.value) return
  overflowing.value = el.value.scrollHeight > el.value.clientHeight + 1
}

let observer
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(el.value)
})
onBeforeUnmount(() => observer?.disconnect())

watch(
  () => props.text,
  async () => {
    expanded.value = false
    await nextTick()
    measure()
  },
)

function toggle() {
  expanded.value = !expanded.value
}
</script>

<template>
  <span class="desc">
    <span ref="el" class="desc__text" :class="{ 'desc__text--clamped': !expanded }">{{ text }}</span>
    <span
      v-if="overflowing || expanded"
      role="button"
      tabindex="0"
      class="desc__toggle label"
      :aria-expanded="expanded"
      @click.prevent.stop="toggle"
      @keydown.enter.prevent.stop="toggle"
      @keydown.space.prevent.stop="toggle"
    >
      {{ expanded ? t('projects.less') : t('projects.more') }}
    </span>
  </span>
</template>

<style scoped>
.desc {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.desc__text {
  font-size: 14px;
  color: #444;
  line-height: 1.5;
  max-width: 58ch;
}

.desc__text--clamped {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}

.desc__toggle {
  color: var(--black);
  border-bottom: 1px solid currentColor;
  cursor: pointer;
  letter-spacing: 0.12em;
}

.desc__toggle:focus-visible {
  outline: 2px solid var(--black);
  outline-offset: 3px;
}
</style>
