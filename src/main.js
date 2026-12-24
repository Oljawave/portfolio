import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './directives/reveal'
import { i18n, setLocale } from './i18n'
import { notifyOnFirstScroll } from './utils/telegram'

const app = createApp(App)
app.use(i18n)
app.directive('reveal', reveal)
app.mount('#app')

setLocale(i18n.global.locale.value)
notifyOnFirstScroll(() => i18n.global.locale.value)
