import './style.css'

// ============================================================
// CONFIG – QR codes
// ============================================================
const QR_PATHS = {
  crypto: './qrcodes/user0224666_qr.webp',
}

// ============================================================
// Translations
// ============================================================
const translations = {
  en: {
    badge: 'GitHub Showcase',
    title: 'Nox Studios × Inegmat',
    subtitle:
      'Our mission is to prove to everyone that anyone can achieve something significant, and to help anyone who wants to create something new to do so without fear.',
    viewOnGithub: 'View on GitHub',
    website: 'Website',
    followers: 'Followers',
    following: 'Following',
    repos: 'Repos',
    popularRepos: 'Popular Repositories',
    noRepos: 'No public repositories yet.',
    supportTitle: 'Support the Projects',
    supportText: 'We use crypto, not cash.',
    cryptoTitle: 'Crypto / Wallet',
    cryptoSubtitle: '',
    footer: 'Built with Vite',
    langBtn: 'RU',
  },
  ru: {
    badge: 'Витрина GitHub',
    title: 'Nox Studios × Inegmat',
    subtitle:
      'Наша миссия — доказать каждому, что любой может добиться чего-то значимого, и помочь тем, кто хочет создать что-то новое, делать это без страха.',
    viewOnGithub: 'Смотреть на GitHub',
    website: 'Сайт',
    followers: 'Подписчики',
    following: 'Подписки',
    repos: 'Репозитории',
    popularRepos: 'Популярные репозитории',
    noRepos: 'Публичных репозиториев пока нет.',
    supportTitle: 'Поддержать проекты',
    supportText: 'Мы используем крипту, а не наличные.',
    cryptoTitle: 'Крипто / Кошелёк',
    cryptoSubtitle: '',
    footer: 'Сделано на Vite',
    langBtn: 'EN',
  },
}

let currentLang = localStorage.getItem('lang') || 'en'

const profiles = [
  {
    username: 'user0224666',
    name: 'Nox Studios',
    role: {
      en: 'Game / Web Developer · Owner of SignalForgeStudios',
      ru: 'Разработчик игр и веб-приложений · Владелец SignalForgeStudios',
    },
    bio: {
      en: 'Building games, engines, AI chat tools, and creative software. Focused on local-first experiences and open-source game tech.',
      ru: 'Создаём игры, движки, ИИ-чат-инструменты и креативное ПО. Фокус на локальных решениях и open-source технологиях.',
    },
    avatar: 'https://github.com/user0224666.png',
    website: 'https://nox.taild27a0e.ts.net/',
    repos: [
      { name: 'NoxVideo' },
      { name: 'ChatterBot-AI' },
      { name: 'Platformerz' },
      { name: 'NoxRenzora' },
    ],
    stats: { followers: 1, following: 3, repos: 6 },
  },
  {
    username: 'Inegmat',
    name: 'Inegmat',
    role: {
      en: 'Developer',
      ru: 'Разработчик',
    },
    bio: {
      en: 'New profile. Building cool things.',
      ru: 'Новый профиль. Создаём крутые вещи.',
    },
    avatar: 'https://github.com/Inegmat.png',
    website: null,
    repos: [],
    stats: { followers: 1, following: 0, repos: 0 },
  },
]

function t(key) {
  return translations[currentLang][key] || key
}

function createProfileCard(p) {
  const reposHtml =
    p.repos.length > 0
      ? `
    <div class="repos">
      <h3>${t('popularRepos')}</h3>
      <ul class="repo-list">
        ${p.repos
          .map(
            (r) => `
          <li>
            <a href="https://github.com/${p.username}/${r.name}" target="_blank" rel="noopener">
              <span class="dot"></span>
              <span>${r.name}</span>
            </a>
          </li>`
          )
          .join('')}
      </ul>
    </div>`
      : `<div class="repos"><h3>${t('popularRepos')}</h3><p style="color:var(--text-muted);font-size:0.9rem">${t('noRepos')}</p></div>`

  return `
    <article class="profile-card">
      <div class="profile-header">
        <img class="avatar" src="${p.avatar}" alt="${p.name}" width="72" height="72"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'" />
        <div class="avatar-placeholder" style="display:none">${p.name.charAt(0)}</div>
        <div class="profile-info">
          <h2>${p.name}</h2>
          <a class="username" href="https://github.com/${p.username}" target="_blank" rel="noopener">@${p.username}</a>
          <div class="role">${p.role[currentLang]}</div>
        </div>
      </div>

      <div class="stats">
        <div class="stat">
          <span class="stat-value">${p.stats.followers}</span>
          <span class="stat-label">${t('followers')}</span>
        </div>
        <div class="stat">
          <span class="stat-value">${p.stats.following}</span>
          <span class="stat-label">${t('following')}</span>
        </div>
        <div class="stat">
          <span class="stat-value">${p.stats.repos}</span>
          <span class="stat-label">${t('repos')}</span>
        </div>
      </div>

      <p class="bio">${p.bio[currentLang]}</p>
      ${reposHtml}

      <div class="profile-actions">
        <a class="btn btn-primary" href="https://github.com/${p.username}" target="_blank" rel="noopener">
          ${t('viewOnGithub')}
        </a>
        ${
          p.website
            ? `<a class="btn btn-ghost" href="${p.website}" target="_blank" rel="noopener">${t('website')}</a>`
            : ''
        }
      </div>
    </article>
  `
}

function createQRCard(title, subtitle, pathKey) {
  const path = QR_PATHS[pathKey]
  const isPlaceholder = path.includes('PLACEHOLDER')

  return `
    <div class="qr-card">
      <div class="qr-placeholder" id="qr-${pathKey}">
        ${
          isPlaceholder
            ? `Replace path in<br><code>src/main.js</code><br>QR_PATHS.${pathKey}`
            : `<img src="${path}" alt="${title} QR code" />`
        }
      </div>
      <h3>${title}</h3>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>
  `
}

function render() {
  document.querySelector('#app').innerHTML = `
    <header class="header">
      <div class="header-top">
        <div class="badge">${t('badge')}</div>
        <button id="lang-toggle" class="lang-btn">${t('langBtn')}</button>
      </div>
      <h1>${t('title')}</h1>
      <p>${t('subtitle')}</p>
    </header>

    <section class="profiles">
      ${profiles.map(createProfileCard).join('')}
    </section>

    <section class="support-section">
      <h2>${t('supportTitle')}</h2>
      <p>${t('supportText')}</p>
      <div class="qr-grid">
        ${createQRCard(t('cryptoTitle'), t('cryptoSubtitle'), 'crypto')}
      </div>
    </section>

    <footer class="footer">
      <p>
        ${t('footer')} ·
        <a href="https://github.com/user0224666" target="_blank" rel="noopener">user0224666</a>
        ·
        <a href="https://github.com/Inegmat" target="_blank" rel="noopener">Inegmat</a>
      </p>
    </footer>
  `

  document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ru' : 'en'
    localStorage.setItem('lang', currentLang)
    render()
  })
}

render()
