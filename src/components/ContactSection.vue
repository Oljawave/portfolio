<script setup>
import { useI18n } from 'vue-i18n'
import { resumes } from '../utils/resumes'

const { t } = useI18n()
const year = new Date().getFullYear()

const socials = [
  { label: 'GitHub', href: 'https://github.com/Oljawave/' },
  { label: 'Behance', href: 'https://www.behance.net/olzhasgabdullin' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/olzhas-gabdullin' },
]
const resumeKeys = { ru: 'nav.resumeRu', en: 'nav.resumeEn' }
</script>

<template>
  <section id="contact" class="section contact">
    <div class="wrap">
      <h2 class="title">{{ t('contact.title') }}</h2>
      <a href="mailto:gabdullin.olzhas1@gmail.com" class="contact__email">gabdullin.olzhas1@gmail.com</a>

      <div class="contact__grid">
        <div class="contact__col">
          <h3>{{ t('contact.phoneLabel') }}</h3>
          <a href="tel:+77085176491" class="link">+7 (708) 517-64-91</a>
          <a href="https://t.me/ocnjandres" target="_blank" rel="noopener" class="link">Telegram @ocnjandres</a>
        </div>
        <div class="contact__col">
          <h3>{{ t('contact.socialsLabel') }}</h3>
          <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener" class="link">{{ s.label }}</a>
        </div>
        <div class="contact__col">
          <h3>{{ t('contact.resumeLabel') }}</h3>
          <a v-for="r in resumes" :key="r.lang" :href="r.href" download class="link">{{ t(resumeKeys[r.lang]) }}</a>
        </div>
        <div class="contact__col">
          <h3>{{ t('contact.locationLabel') }}</h3>
          <p>{{ t('contact.locationValue') }}</p>
        </div>
      </div>

      <footer class="contact__footer">
        <span>© {{ year }} {{ t('footer.rights') }}</span>
        <a href="#top" class="link">{{ t('footer.top') }}</a>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.contact {
  border-top: 1px solid var(--line);
  padding-bottom: 36px;
}

.contact__email {
  display: block;
  width: fit-content;
  margin-top: clamp(28px, 4vw, 48px);
  font-size: clamp(22px, 5vw, 64px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.03em;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.18em;
}

.contact__email:hover {
  text-decoration-thickness: 5px;
}

.contact__grid {
  display: grid;
  gap: 40px 32px;
  margin-top: clamp(56px, 7vw, 96px);
}

@media (min-width: 600px) {
  .contact__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1000px) {
  .contact__grid {
    grid-template-columns: repeat(4, auto);
    justify-content: space-between;
  }
}

.contact__col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact__col h3 {
  font-size: 18px;
  font-weight: 400;
  color: var(--grey);
}

.contact__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 32px;
  margin-top: clamp(72px, 9vw, 128px);
  color: var(--grey);
}
</style>
