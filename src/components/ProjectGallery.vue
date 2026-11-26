<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  name: { type: String, required: true },
  images: { type: Array, required: true },
})

const { t } = useI18n()

const strip = ref(null)
const canPrev = ref(false)
const canNext = ref(false)

function updateArrows() {
  const el = strip.value
  if (!el) return
  canPrev.value = el.scrollLeft > 2
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 2
}

function scrollStrip(dir) {
  const el = strip.value
  el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
}

let resizeObserver
onMounted(() => {
  updateArrows()
  resizeObserver = new ResizeObserver(updateArrows)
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
    <div class="gallery__viewport">
      <ul ref="strip" class="gallery__strip" @scroll.passive="updateArrows">
        <li v-for="(img, i) in images" :key="img.src">
          <button
            type="button"
            class="gallery__thumb"
            :aria-label="t('projects.gallery.open', { n: i + 1 })"
            @click="open(i)"
          >
            <img
              :src="img.src"
              :width="img.w"
              :height="img.h"
              :alt="alt(i)"
              loading="lazy"
              decoding="async"
              @load="updateArrows"
            />
          </button>
        </li>
      </ul>

      <button
        v-show="canPrev"
        type="button"
        class="gallery__arrow gallery__arrow--prev"
        :aria-label="t('projects.gallery.prev')"
        @click="scrollStrip(-1)"
      >
        ←
      </button>
      <button
        v-show="canNext"
        type="button"
        class="gallery__arrow gallery__arrow--next"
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
        <figcaption class="lightbox__caption label">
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
  padding: 0 0 30px;
}

.gallery__strip {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.gallery__strip::-webkit-scrollbar {
  display: none;
}

.gallery__viewport {
  position: relative;
}

.gallery__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--white);
  border: 1px solid rgba(0, 0, 0, 0.15);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  color: var(--black);
  font-size: 18px;
  transition:
    background 0.3s var(--ease),
    color 0.3s var(--ease);
}

.gallery__arrow:hover {
  background: var(--black);
  color: var(--white);
}

.gallery__arrow:focus-visible {
  outline: 2px solid var(--black);
  outline-offset: 2px;
}

.gallery__arrow--prev {
  left: 8px;
}

.gallery__arrow--next {
  right: 8px;
}

.gallery__strip li {
  flex-shrink: 0;
  scroll-snap-align: start;
}

.gallery__thumb {
  display: block;
  border: 1px solid rgba(0, 0, 0, 0.12);
  overflow: hidden;
  cursor: zoom-in;
  transition: border-color 0.3s var(--ease);
}

.gallery__thumb img {
  display: block;
  height: 140px;
  width: auto;
  transition: transform 0.5s var(--ease);
}

.gallery__thumb:hover {
  border-color: var(--black);
}

.gallery__thumb:hover img {
  transform: scale(1.03);
}

.gallery__thumb:focus-visible {
  outline: 2px solid var(--black);
  outline-offset: 2px;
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
  color: rgba(255, 255, 255, 0.6);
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
  .gallery {
    padding-left: 50px;
  }

  .gallery__thumb img {
    height: 180px;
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
