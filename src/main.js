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
    navHome: 'Home',
    navProjects: 'Projects',
    navSupport: 'Support',
    projectsTitle: 'Projects',
    noxEngineTitle: 'Nox Engine',
    noxEngineDesc:
      'A local-first game engine focused on real-time tools, performance, and creative freedom. Built by Nox Studios.',
    evolvedTitle: "How much we've evolved",
    evolvedSubtitle: 'From early prototypes to the current vision of Nox Engine.',
    download: 'Download',
    version: 'Version',
    nev1: 'NEV1 — Early Prototype',
    nev2: 'NEV2 — Core Systems',
    nev3: 'NEV3 — Current Build',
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
    navHome: 'Главная',
    navProjects: 'Проекты',
    navSupport: 'Поддержка',
    projectsTitle: 'Проекты',
    noxEngineTitle: 'Nox Engine',
    noxEngineDesc:
      'Локальный игровой движок, ориентированный на инструменты реального времени, производительность и творческую свободу. Создан Nox Studios.',
    evolvedTitle: 'Как далеко мы продвинулись',
    evolvedSubtitle: 'От ранних прототипов до текущего видения Nox Engine.',
    download: 'Скачать',
    version: 'Версия',
    nev1: 'NEV1 — Ранний прототип',
    nev2: 'NEV2 — Основные системы',
    nev3: 'NEV3 — Текущая сборка',
  },
}

let currentLang = localStorage.getItem('lang') || 'en'
let currentSection = localStorage.getItem('section') || 'home'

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

function createHomeSection() {
  return `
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
  `
}

function createProjectsSection() {
  return `
    <header class="section-header">
      <div class="badge">${t('projectsTitle')}</div>
      <h1>${t('noxEngineTitle')}</h1>
      <p>${t('noxEngineDesc')}</p>
    </header>

    <div class="evolution-section">
      <div class="evolution-header">
        <h2>${t('evolvedTitle')}</h2>
        <p>${t('evolvedSubtitle')}</p>
      </div>

      <div class="evolution-scroll" id="evolution-scroll">
        <div class="evolution-sticky">
          <div class="engine-preview" id="engine-preview">
            <div class="engine-window">
              <div class="engine-titlebar">
                <div class="engine-dots">
                  <span></span><span></span><span></span>
                </div>
                <span class="engine-title">Nox Engine</span>
                <div class="engine-version" id="engine-version-label">NEV1</div>
              </div>
              <div class="engine-viewport">
                <img src="./images/NEV1.png" alt="Nox Engine Version 1" class="engine-img active" data-version="1" />
                <img src="./images/NEV2.png" alt="Nox Engine Version 2" class="engine-img" data-version="2" />
                <img src="./images/NEV3.png" alt="Nox Engine Version 3" class="engine-img" data-version="3" />
              </div>
            </div>
            <div class="version-caption" id="version-caption">${t('nev1')}</div>
          </div>
        </div>

        <!-- Spacer panels that drive the scroll progress -->
        <div class="scroll-panel" data-version="1"></div>
        <div class="scroll-panel" data-version="2"></div>
        <div class="scroll-panel" data-version="3"></div>
      </div>

      <div class="download-area">
        <a class="btn btn-primary btn-lg" href="https://github.com/user0224666" target="_blank" rel="noopener">
          ${t('download')} Nox Engine
        </a>
        <p class="download-note">Latest public builds & source available on GitHub</p>
      </div>
    </div>
  `
}

function createSupportSection() {
  return `
    <header class="section-header">
      <div class="badge">${t('supportTitle')}</div>
      <h1>${t('supportTitle')}</h1>
      <p>${t('supportText')}</p>
    </header>

    <section class="support-section">
      <div class="qr-grid">
        ${createQRCard(t('cryptoTitle'), t('cryptoSubtitle'), 'crypto')}
      </div>
    </section>
  `
}

function render() {
  const contentMap = {
    home: createHomeSection,
    projects: createProjectsSection,
    support: createSupportSection,
  }

  document.querySelector('#app').innerHTML = `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <span class="brand-mark">N</span>
        <span class="brand-text">Nox</span>
      </div>
      <nav class="sidebar-nav">
        <button class="nav-item ${currentSection === 'home' ? 'active' : ''}" data-section="home">
          <span class="nav-icon">⌂</span>
          <span>${t('navHome')}</span>
        </button>
        <button class="nav-item ${currentSection === 'projects' ? 'active' : ''}" data-section="projects">
          <span class="nav-icon">◆</span>
          <span>${t('navProjects')}</span>
        </button>
        <button class="nav-item ${currentSection === 'support' ? 'active' : ''}" data-section="support">
          <span class="nav-icon">✦</span>
          <span>${t('navSupport')}</span>
        </button>
      </nav>
      <div class="sidebar-footer">
        <button id="lang-toggle" class="lang-btn">${t('langBtn')}</button>
      </div>
    </aside>

    <main class="main-content" id="main-content">
      ${contentMap[currentSection]()}
      <footer class="footer">
        <p>
          ${t('footer')} ·
          <a href="https://github.com/user0224666" target="_blank" rel="noopener">user0224666</a>
          ·
          <a href="https://github.com/Inegmat" target="_blank" rel="noopener">Inegmat</a>
        </p>
      </footer>
    </main>
  `

  // Nav handlers
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSection = btn.dataset.section
      localStorage.setItem('section', currentSection)
      render()
    })
  })

  // Lang toggle
  document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ru' : 'en'
    localStorage.setItem('lang', currentLang)
    render()
  })

  // Evolution scroll logic (only on projects section)
  if (currentSection === 'projects') {
    initEvolutionScroll()
  }
}

function initEvolutionScroll() {
  const scrollContainer = document.getElementById('evolution-scroll')
  if (!scrollContainer) return

  const imgs = scrollContainer.querySelectorAll('.engine-img')
  const caption = document.getElementById('version-caption')
  const versionLabel = document.getElementById('engine-version-label')

  const captions = [t('nev1'), t('nev2'), t('nev3')]
  const labels = ['NEV1', 'NEV2', 'NEV3']

  let current = 0

  const updateVersion = (index) => {
    if (index === current) return

    // Mark the current one as "prev" so it flips out
    imgs.forEach((img, i) => {
      img.classList.remove('active', 'prev')
      if (i === current) {
        img.classList.add('prev')
      }
    })

    // Next frame: bring the new one in
    requestAnimationFrame(() => {
      imgs.forEach((img, i) => {
        if (i === index) {
          img.classList.add('active')
        }
      })
    })

    current = index
    if (caption) caption.textContent = captions[index]
    if (versionLabel) versionLabel.textContent = labels[index]
  }

  // Use IntersectionObserver on the spacer panels
  const panels = scrollContainer.querySelectorAll('.scroll-panel')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const v = parseInt(entry.target.dataset.version, 10) - 1
          updateVersion(v)
        }
      })
    },
    {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    }
  )

  panels.forEach((p) => observer.observe(p))

  // Continuous scroll progress fallback
  const onScroll = () => {
    const rect = scrollContainer.getBoundingClientRect()
    const total = scrollContainer.offsetHeight - window.innerHeight
    if (total <= 0) return
    const progress = Math.min(1, Math.max(0, -rect.top / total))
    const idx = Math.min(2, Math.floor(progress * 3))
    updateVersion(idx)
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

render()
