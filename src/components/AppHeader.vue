<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import LanguageSwitch from './LanguageSwitch.vue'

const { t } = useI18n()

const menuOpen = ref(false)
const scrolled = ref(false)

const links = computed(() => [
  { href: '#about', label: t('nav.about') },
  { href: '#experience', label: t('nav.experience') },
  { href: '#projects', label: t('nav.projects') },
  { href: '#skills', label: t('nav.skills') },
  { href: '#contact', label: t('nav.contact') },
])

const resumes = computed(() => [
  { href: '/resume/Gabdullin_Olzhas_CV_RU.pdf', label: 'CV RU', title: t('nav.resumeRu') },
  { href: '/resume/Gabdullin_Olzhas_CV_EN.pdf', label: 'CV EN', title: t('nav.resumeEn') },
])

function onScroll() {
  scrolled.value = window.scrollY > 8
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <span>{{ t('marquee') }}</span>
      <span>{{ t('marquee') }}</span>
    </div>
  </div>

  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="wrap header__inner">
      <a href="#top" class="header__logo">OLZHAS<br />GABDULLIN</a>

      <div class="header__right">
        <nav class="header__nav">
          <a v-for="l in links" :key="l.href" :href="l.href" class="header__link">{{ l.label }}</a>
        </nav>

        <LanguageSwitch class="header__lang" />

        <div class="header__resumes">
          <a
            v-for="r in resumes"
            :key="r.href"
            :href="r.href"
            :title="r.title"
            download
            class="header__resume"
            >{{ r.label }}</a
          >
        </div>

        <a href="mailto:gabdullin.olzhas1@gmail.com" class="header__cta">{{ t('nav.write') }}</a>
      </div>

      <button
        class="header__burger"
        :class="{ 'is-open': menuOpen }"
        @click="menuOpen = !menuOpen"
        :aria-expanded="menuOpen"
        aria-label="Menu"
      >
        <span></span><span></span>
      </button>
    </div>
  </header>

  <transition name="menu">
    <div class="mobile-menu" v-if="menuOpen">
      <nav class="mobile-menu__nav">
        <a
          v-for="(l, i) in links"
          :key="l.href"
          :href="l.href"
          @click="closeMenu"
          :style="{ transitionDelay: `${i * 40}ms` }"
          >{{ l.label }}</a
        >
      </nav>
      <div class="mobile-menu__footer">
        <LanguageSwitch variant="dark" />
        <div class="mobile-menu__resumes">
          <a
            v-for="r in resumes"
            :key="r.href"
            :href="r.href"
            :title="r.title"
            download
            class="mobile-menu__resume label"
            >{{ r.label }}</a
          >
        </div>
        <span class="label">gabdullin.olzhas1@gmail.com</span>
        <span class="label">+7 (708) 517-64-91</span>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.marquee {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  overflow: hidden;
  background: var(--black);
  color: var(--white);
  height: 30px;
  display: flex;
  align-items: center;
}

.marquee__track {
  display: flex;
  white-space: nowrap;
  animation: marquee 26s linear infinite;
  font-size: 11px;
  letter-spacing: 0.16em;
  font-weight: 500;
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.header {
  position: fixed;
  top: 30px;
  left: 0;
  right: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s var(--ease);
}

.header--scrolled {
  border-bottom-color: rgba(0, 0, 0, 0.1);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 76px;
}

.header__logo {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.3;
  text-transform: uppercase;
}

.header__right {
  display: none;
  align-items: center;
  gap: 32px;
}

.header__nav {
  display: flex;
  gap: 32px;
}

.header__link {
  position: relative;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding-bottom: 3px;
}

.header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 0;
  height: 1px;
  background: var(--black);
  transition: right 0.35s var(--ease);
}

.header__link:hover::after {
  right: 0;
}

.header__resumes {
  display: flex;
  gap: 2px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
}

.header__resume {
  padding: 6px 8px;
  color: var(--grey);
  border: 1px solid rgba(0, 0, 0, 0.14);
  transition:
    color 0.25s var(--ease),
    border-color 0.25s var(--ease);
}

.header__resume:hover {
  color: var(--black);
  border-color: var(--black);
}

.header__cta {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border: 1px solid var(--black);
  padding: 10px 20px;
  transition:
    background 0.3s var(--ease),
    color 0.3s var(--ease);
}

.header__cta:hover {
  background: var(--black);
  color: var(--white);
}

.header__burger {
  width: 28px;
  height: 20px;
  position: relative;
}

.header__burger span {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--black);
  transition: transform 0.3s var(--ease), opacity 0.3s var(--ease), top 0.3s var(--ease);
}

.header__burger span:first-child {
  top: 4px;
}

.header__burger span:last-child {
  top: 15px;
}

.header__burger.is-open span:first-child {
  top: 9px;
  transform: rotate(45deg);
}

.header__burger.is-open span:last-child {
  top: 9px;
  transform: rotate(-45deg);
}

@media (min-width: 860px) {
  .header__right {
    display: flex;
  }
  .header__burger {
    display: none;
  }
}

.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 55;
  background: var(--black);
  color: var(--white);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 110px clamp(20px, 6vw, 64px) 48px;
}

.mobile-menu__nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mobile-menu__nav a {
  font-size: clamp(32px, 9vw, 56px);
  font-weight: 600;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.mobile-menu__footer {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mobile-menu__resumes {
  display: flex;
  gap: 10px;
  margin: 4px 0;
}

.mobile-menu__resume {
  color: rgba(255, 255, 255, 0.7);
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 2px;
}

.mobile-menu__resume:hover {
  color: var(--white);
  border-color: var(--white);
}

.mobile-menu__footer .label {
  color: rgba(255, 255, 255, 0.5);
}

@media (min-width: 860px) {
  .mobile-menu {
    display: none;
  }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.35s var(--ease);
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
</style>
