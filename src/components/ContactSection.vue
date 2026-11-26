<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t } = useI18n()

const socials = [
  { label: 'GitHub', href: 'https://github.com/Oljawave/' },
  { label: 'Behance', href: 'https://www.behance.net/olzhasgabdullin' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/olzhas-gabdullin' },
]
</script>

<template>
  <section id="contact" class="wrap contact">
    <SectionHeading index="07 / 07" :title="t('contact.title')" />

    <div class="contact__body">
      <a href="mailto:gabdullin.olzhas1@gmail.com" class="contact__email" v-reveal>
        gabdullin.olzhas1<span class="contact__email-at">@</span>gmail.com
      </a>

      <div class="contact__grid">
        <div class="contact__col" v-reveal="60">
          <span class="label">{{ t('contact.phoneLabel') }}</span>
          <a href="tel:+77085176491">+7 (708) 517-64-91</a>
          <a href="https://t.me/ocnjandres" target="_blank" rel="noopener">Telegram · @ocnjandres</a>
        </div>
        <div class="contact__col" v-reveal="100">
          <span class="label">{{ t('contact.locationLabel') }}</span>
          <span>{{ t('contact.locationValue') }}</span>
        </div>
        <div class="contact__col" v-reveal="140">
          <span class="label">{{ t('contact.socialsLabel') }}</span>
          <div class="contact__socials">
            <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener">{{
              s.label
            }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding-bottom: 60px;
}

.contact__body {
  padding: 8px 0 40px;
}

.contact__email {
  display: block;
  font-size: clamp(26px, 6.4vw, 68px);
  font-weight: 700;
  letter-spacing: -0.03em;
  padding: 40px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.15);
  word-break: break-word;
}

.contact__email-at {
  color: var(--grey);
}

.contact__grid {
  margin-top: 40px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
}

.contact__col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact__col a,
.contact__col span:not(.label) {
  font-size: 18px;
  font-weight: 500;
}

.contact__col a {
  width: fit-content;
  position: relative;
}

.contact__col a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: -2px;
  height: 1px;
  background: var(--black);
  transition: right 0.35s var(--ease);
}

.contact__col a:hover::after {
  right: 0;
}

.contact__socials {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (min-width: 700px) {
  .contact__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
