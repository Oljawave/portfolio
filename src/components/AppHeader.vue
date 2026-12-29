<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import LanguageSwitch from './LanguageSwitch.vue'
import { resumes } from '../utils/resumes'

const { t } = useI18n()

const menuOpen = ref(false)
const scrolled = ref(false)

const links = computed(() => [
  { href: '#about', label: t('nav.about') },
  { href: '#experience', label: t('nav.experience') },
  { href: '#projects', label: t('nav.projects') },
  { href: '#freelance', label: t('nav.freelance') },
  { href: '#skills', label: t('nav.skills') },
  { href: '#contact', label: t('nav.contact') },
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
      <span v-for="n in 6" :key="n">{{ t('marquee') }}</span>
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
            :title="t(r.lang === 'ru' ? 'nav.resumeRu' : 'nav.resumeEn')"
            download
            class="header__resume"
            >CV {{ r.lang.toUpperCase() }}</a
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
        <LanguageSwitch />
        <div class="mobile-menu__resumes">
          <a
            v-for="r in resumes"
            :key="r.href"
            :href="r.href"
            :title="t(r.lang === 'ru' ? 'nav.resumeRu' : 'nav.resumeEn')"
            download
            class="mobile-menu__resume"
            >CV {{ r.lang.toUpperCase() }}</a
          >
        </div>
        <a href="mailto:gabdullin.olzhas1@gmail.com">gabdullin.olzhas1@gmail.com</a>
        <a href="tel:+77085176491">+7 (708) 517-64-91</a>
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
  animation: marquee 78s linear infinite;
  font-size: 12px;
  letter-spacing: 0.1em;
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
  background: var(--white);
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
  font-family: var(--display);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.2;
  text-transform: uppercase;
}

.header__right {
  display: none;
  align-items: center;
  gap: 22px;
}

.header__nav {
  display: flex;
  gap: 24px;
}

.header__link {
  position: relative;
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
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
  font-size: 15px;
  font-weight: 500;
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
  font-size: 16px;
  font-weight: 500;
  border: 1px solid var(--black);
  padding: 9px 20px;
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

@media (min-width: 1260px) {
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
  z-index: 45;
  overflow-y: auto;
  background: var(--white);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  padding: calc(var(--header) + 16px) clamp(20px, 5vw, 64px) 36px;
}

.mobile-menu__nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mobile-menu__nav a {
  font-family: var(--display);
  font-size: 32px;
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.02em;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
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
  text-decoration: underline;
  text-underline-offset: 0.28em;
}

@media (min-width: 1260px) {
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
