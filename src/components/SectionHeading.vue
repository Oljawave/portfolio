<script setup>
defineProps({
  index: { type: String, required: true },
  title: { type: String, required: true },
  note: { type: String, default: '' },
})
</script>

<template>
  <div class="heading" v-reveal>
    <span class="heading__index label">{{ index }}</span>
    <h2 class="heading__title">{{ title }}</h2>
    <span v-if="note" class="heading__note label">{{ note }}</span>
  </div>
  <hr class="hairline heading__rule" />
</template>

<style scoped>
.heading {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 20px;
  padding-top: 100px;
}

.heading__index {
  color: var(--grey);
}

.heading__title {
  font-size: clamp(28px, 5vw, 46px);
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.heading__note {
  margin-left: auto;
  text-align: right;
}

.heading__rule {
  margin-top: 28px;
}
</style>
