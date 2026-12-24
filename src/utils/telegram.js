const SENT_KEY = 'tg-visit-notified'

export async function sendTelegramMessage(text) {
  // no notifications while working on the site locally
  if (import.meta.env.DEV || ['localhost', '127.0.0.1'].includes(window.location.hostname)) return

  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID
  if (!token || !chatId) return

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    })
  } catch {
    // a failed notification must never break the page
  }
}

function alreadySent() {
  try {
    return sessionStorage.getItem(SENT_KEY) === '1'
  } catch {
    return false
  }
}

function markSent() {
  try {
    sessionStorage.setItem(SENT_KEY, '1')
  } catch {
    // private mode: worst case the visitor is reported once per page load
  }
}

// ?from=<tag> in a shared link names where the visitor came from, for sources that
// send no referrer (PDF resume, email, messengers)
const SOURCES = {
  mail: '✉️ почта',
  cv: '📄 резюме (PDF)',
  tg: 'Telegram',
  hh: 'hh.kz',
  li: 'LinkedIn',
}

function takeSourceTag() {
  const url = new URL(window.location.href)
  const tag = url.searchParams.get('from')
  if (!tag) return null
  // drop the tag from the address bar so it isn't passed on when the link is shared
  url.searchParams.delete('from')
  history.replaceState(history.state, '', url.pathname + url.search + url.hash)
  return SOURCES[tag] ?? tag
}

// Reports a visit once per browser session, on the visitor's first real scroll:
// the mouse wheel on desktop, a swipe on touch screens.
export function notifyOnFirstScroll(getLocale) {
  const tag = takeSourceTag()
  if (alreadySent()) return

  const events = ['wheel', 'touchmove']

  const onFirstScroll = () => {
    events.forEach((e) => window.removeEventListener(e, onFirstScroll))
    if (alreadySent()) return
    markSent()

    const device = window.matchMedia('(pointer: coarse)').matches ? '📱 телефон' : '💻 компьютер'
    const referrer = tag ?? (document.referrer ? new URL(document.referrer).hostname : 'прямой заход')
    sendTelegramMessage(
      `👀 Кто-то листает портфолио\n${device} · язык: ${getLocale()}\nоткуда: ${referrer}`,
    )
  }

  events.forEach((e) => window.addEventListener(e, onFirstScroll, { passive: true }))
}
