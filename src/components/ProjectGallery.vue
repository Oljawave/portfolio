<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import DeviceMockup from './DeviceMockup.vue'

const props = defineProps({
  name: { type: String, required: true },
  images: { type: Array, required: true },
  // Images that are already mockups go on the stage without a frame
  framed: { type: Boolean, default: true },
})

const { t } = useI18n()

const PER_SLIDE = 3

// Landscape shots get a slide each, portrait ones stand side by side
const slides = computed(() => {
  const out = []
  props.images.forEach((img, index) => {
    const portrait = img.h > img.w
    const last = out.at(-1)
    if (portrait && last?.portrait && last.shots.length < PER_SLIDE) last.shots.push({ ...img, index })
    else out.push({ portrait, shots: [{ ...img, index }] })
  })
  return out
})

const strip = ref(null)
const slide = ref(0)

function updateSlide() {
  const el = strip.value
  if (el?.clientWidth) slide.value = Math.round(el.scrollLeft / el.clientWidth)
}

function scrollStrip(dir) {
  const el = strip.value
  el.scrollTo({ left: (slide.value + dir) * el.clientWidth, behavior: 'smooth' })
}

let resizeObserver
onMounted(() => {
  updateSlide()
  resizeObserver = new ResizeObserver(updateSlide)
  resizeObserver.observe(strip.value)
})
onBeforeUnmount(() => resizeObserver?.disconnect())

const dialog = ref(null)
const current = ref(0)

function open(i) {
  current.value = i
  dialog.value.showModal()
}

function close() {
  dialog.value.close()
}

function step(dir) {
  const len = props.images.length
  current.value = (current.value + dir + len) % len
}

function onKey(e) {
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}

function onBackdrop(e) {
  if (e.target === dialog.value) close()
}

const alt = (i) => t('projects.gallery.alt', { name: props.name, n: i + 1 })
</script>

<template>
  <div class="gallery">
    <ul ref="strip" class="gallery__strip" @scroll.passive="updateSlide">
      <li v-for="(s, i) in slides" :key="i" class="gallery__slide">
        <button
          v-for="img in s.shots"
          :key="img.src"
          type="button"
          class="gallery__shot"
          :class="{ 'gallery__shot--art': !framed, 'gallery__shot--third': !framed && s.portrait }"
          :aria-label="t('projects.gallery.open', { n: img.index + 1 })"
          @click="open(img.index)"
        >
          <DeviceMockup v-if="framed" :img="img" :type="s.portrait ? 'phone' : 'laptop'" :alt="alt(img.index)" />
          <img v-else :src="img.src" :width="img.w" :height="img.h" :alt="alt(img.index)" loading="lazy" decoding="async" />
        </button>
      </li>
    </ul>

    <div v-if="slides.length > 1" class="gallery__nav">
      <span class="gallery__count">{{ slide + 1 }} / {{ slides.length }}</span>
      <button
        type="button"
        class="gallery__arrow"
        :disabled="slide === 0"
        :aria-label="t('projects.gallery.prev')"
        @click="scrollStrip(-1)"
      >
        ←
      </button>
      <button
        type="button"
        class="gallery__arrow"
        :disabled="slide === slides.length - 1"
        :aria-label="t('projects.gallery.next')"
        @click="scrollStrip(1)"
      >
        →
      </button>
    </div>

    <dialog ref="dialog" class="lightbox" @keydown="onKey" @click="onBackdrop">
      <figure class="lightbox__figure">
        <img
          :src="images[current].src"
          :width="images[current].w"
          :height="images[current].h"
          :alt="alt(current)"
          class="lightbox__img"
        />
        <figcaption class="lightbox__caption">
          {{ name }} · {{ current + 1 }} / {{ images.length }}
        </figcaption>
      </figure>

      <button type="button" class="lightbox__btn lightbox__close" :aria-label="t('projects.gallery.close')" @click="close">
        ✕
      </button>
      <template v-if="images.length > 1">
        <button type="button" class="lightbox__btn lightbox__prev" :aria-label="t('projects.gallery.prev')" @click="step(-1)">
          ←
        </button>
        <button type="button" class="lightbox__btn lightbox__next" :aria-label="t('projects.gallery.next')" @click="step(1)">
          →
        </button>
      </template>
    </dialog>
  </div>
</template>

<style scoped>
.gallery {
  min-width: 0;
}

.gallery__strip {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  background: var(--stage);
}

.gallery__strip::-webkit-scrollbar {
  display: none;
}

.gallery__slide {
  flex: 0 0 100%;
  aspect-ratio: 3 / 2;
  container-type: size;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4cqw;
  overflow: hidden;
  scroll-snap-align: start;
}

.gallery__shot {
  display: block;
  cursor: zoom-in;
}

.gallery__shot:focus-visible {
  outline: 3px solid var(--black);
  outline-offset: -6px;
}

.gallery__shot--art {
  height: 100%;
}

.gallery__shot--third {
  height: 88%;
}

.gallery__shot--art img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* These files have wide empty margins around the phone */
.gallery__shot--third {
  width: 33.33cqw;
  margin: 0 -4.2cqw;
}

.gallery__shot--third img {
  object-fit: cover;
}

.gallery__nav {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}

.gallery__count {
  margin-right: auto;
  color: var(--grey);
  font-variant-numeric: tabular-nums;
}

.gallery__arrow {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid var(--black);
  color: var(--black);
  font-size: 21px;
  transition:
    background 0.3s var(--ease),
    color 0.3s var(--ease),
    opacity 0.3s var(--ease);
}

.gallery__arrow:hover:not(:disabled) {
  background: var(--black);
  color: var(--white);
}

.gallery__arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

.gallery__arrow:focus-visible {
  outline: 3px solid var(--black);
  outline-offset: 3px;
}

.lightbox {
  max-width: none;
  max-height: none;
  width: 100vw;
  height: 100dvh;
  margin: 0;
  border: none;
  padding: 0;
  background: transparent;
}

.lightbox[open] {
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox::backdrop {
  background: rgba(10, 10, 10, 0.92);
}

.lightbox__figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  pointer-events: none;
}

.lightbox__img {
  max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 120px);
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: auto;
}

.lightbox__caption {
  color: var(--grey-on-black);
}

.lightbox__btn {
  position: fixed;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  color: var(--white);
  font-size: 18px;
  transition:
    background 0.3s var(--ease),
    color 0.3s var(--ease);
}

.lightbox__btn:hover {
  background: var(--white);
  color: var(--black);
}

.lightbox__close {
  top: 16px;
  right: 16px;
}

.lightbox__prev,
.lightbox__next {
  bottom: 16px;
}

.lightbox__prev {
  left: calc(50% - 56px);
}

.lightbox__next {
  left: calc(50% + 8px);
}

@media (min-width: 760px) {
  .gallery__slide {
    aspect-ratio: 16 / 10;
  }

  .gallery__shot--third {
    height: 100%;
  }

  .lightbox__img {
    max-width: calc(100vw - 180px);
    max-height: calc(100dvh - 80px);
  }

  .lightbox__prev,
  .lightbox__next {
    top: 50%;
    bottom: auto;
    transform: translateY(-50%);
  }

  .lightbox__prev {
    left: 24px;
  }

  .lightbox__next {
    left: auto;
    right: 24px;
  }
}
</style>
