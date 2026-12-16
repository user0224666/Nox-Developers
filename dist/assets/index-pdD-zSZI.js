(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={crypto:`./qrcodes/project_qr.webp`},t={en:{badge:`GitHub Showcase`,title:`Nox Studios × Inegmat`,subtitle:`Our mission is to prove to everyone that anyone can achieve something significant, and to help anyone who wants to create something new to do so without fear.`,viewOnGithub:`View on GitHub`,website:`Website`,followers:`Followers`,following:`Following`,repos:`Repos`,popularRepos:`Popular Repositories`,noRepos:`No public repositories yet.`,supportTitle:`Support the Projects`,supportText:`We use crypto, not cash.`,cryptoTitle:`Crypto / Wallet`,cryptoSubtitle:``,footer:`Built with Vite`,langBtn:`RU`,navHome:`Home`,navProjects:`Projects`,navSupport:`Support`,projectsTitle:`Projects`,noxEngineTitle:`Nox Engine`,noxEngineDesc:`A local-first game engine focused on real-time tools, performance, and creative freedom. Built by Nox Studios.`,evolvedTitle:`How much we've evolved`,evolvedSubtitle:`From early prototypes to the current vision of Nox Engine.`,download:`Download`,version:`Version`,nev1:`NEV1 — Early Prototype`,nev2:`NEV2 — Core Systems`,nev3:`NEV3 — Current Build`},ru:{badge:`Витрина GitHub`,title:`Nox Studios × Inegmat`,subtitle:`Наша миссия — доказать каждому, что любой может добиться чего-то значимого, и помочь тем, кто хочет создать что-то новое, делать это без страха.`,viewOnGithub:`Смотреть на GitHub`,website:`Сайт`,followers:`Подписчики`,following:`Подписки`,repos:`Репозитории`,popularRepos:`Популярные репозитории`,noRepos:`Публичных репозиториев пока нет.`,supportTitle:`Поддержать проекты`,supportText:`Мы используем крипту, а не наличные.`,cryptoTitle:`Крипто / Кошелёк`,cryptoSubtitle:``,footer:`Сделано на Vite`,langBtn:`EN`,navHome:`Главная`,navProjects:`Проекты`,navSupport:`Поддержка`,projectsTitle:`Проекты`,noxEngineTitle:`Nox Engine`,noxEngineDesc:`Локальный игровой движок, ориентированный на инструменты реального времени, производительность и творческую свободу. Создан Nox Studios.`,evolvedTitle:`Как далеко мы продвинулись`,evolvedSubtitle:`От ранних прототипов до текущего видения Nox Engine.`,download:`Скачать`,version:`Версия`,nev1:`NEV1 — Ранний прототип`,nev2:`NEV2 — Основные системы`,nev3:`NEV3 — Текущая сборка`}},n=localStorage.getItem(`lang`)||`en`,r=localStorage.getItem(`section`)||`home`,i=[{username:`user0224666`,name:`Nox Studios`,role:{en:`Game / Web Developer · Owner of SignalForgeStudios`,ru:`Разработчик игр и веб-приложений · Владелец SignalForgeStudios`},bio:{en:`Building games, engines, AI chat tools, and creative software. Focused on local-first experiences and open-source game tech.`,ru:`Создаём игры, движки, ИИ-чат-инструменты и креативное ПО. Фокус на локальных решениях и open-source технологиях.`},avatar:`https://github.com/user0224666.png`,website:`https://nox.taild27a0e.ts.net/`,repos:[{name:`NoxVideo`},{name:`ChatterBot-AI`},{name:`Platformerz`},{name:`NoxRenzora`}],stats:{followers:1,following:3,repos:6}},{username:`Inegmat`,name:`Inegmat`,role:{en:`Developer`,ru:`Разработчик`},bio:{en:`New profile. Building cool things.`,ru:`Новый профиль. Создаём крутые вещи.`},avatar:`https://github.com/Inegmat.png`,website:null,repos:[],stats:{followers:1,following:0,repos:0}}];function a(e){return t[n][e]||e}function o(e){let t=e.repos.length>0?`
    <div class="repos">
      <h3>${a(`popularRepos`)}</h3>
      <ul class="repo-list">
        ${e.repos.map(t=>`
          <li>
            <a href="https://github.com/${e.username}/${t.name}" target="_blank" rel="noopener">
              <span class="dot"></span>
              <span>${t.name}</span>
            </a>
          </li>`).join(``)}
      </ul>
    </div>`:`<div class="repos"><h3>${a(`popularRepos`)}</h3><p style="color:var(--text-muted);font-size:0.9rem">${a(`noRepos`)}</p></div>`;return`
    <article class="profile-card">
      <div class="profile-header">
        <img class="avatar" src="${e.avatar}" alt="${e.name}" width="72" height="72"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'" />
        <div class="avatar-placeholder" style="display:none">${e.name.charAt(0)}</div>
        <div class="profile-info">
          <h2>${e.name}</h2>
          <a class="username" href="https://github.com/${e.username}" target="_blank" rel="noopener">@${e.username}</a>
          <div class="role">${e.role[n]}</div>
        </div>
      </div>

      <div class="stats">
        <div class="stat">
          <span class="stat-value">${e.stats.followers}</span>
          <span class="stat-label">${a(`followers`)}</span>
        </div>
        <div class="stat">
          <span class="stat-value">${e.stats.following}</span>
          <span class="stat-label">${a(`following`)}</span>
        </div>
        <div class="stat">
          <span class="stat-value">${e.stats.repos}</span>
          <span class="stat-label">${a(`repos`)}</span>
        </div>
      </div>

      <p class="bio">${e.bio[n]}</p>
      ${t}

      <div class="profile-actions">
        <a class="btn btn-primary" href="https://github.com/${e.username}" target="_blank" rel="noopener">
          ${a(`viewOnGithub`)}
        </a>
        ${e.website?`<a class="btn btn-ghost" href="${e.website}" target="_blank" rel="noopener">${a(`website`)}</a>`:``}
      </div>
    </article>
  `}function s(t,n,r){let i=e[r];return`
    <div class="qr-card">
      <div class="qr-placeholder" id="qr-${r}">
        ${i.includes(`PLACEHOLDER`)?`Replace path in<br><code>src/main.js</code><br>QR_PATHS.${r}`:`<img src="${i}" alt="${t} QR code" />`}
      </div>
      <h3>${t}</h3>
      ${n?`<p>${n}</p>`:``}
    </div>
  `}function c(){return`
    <header class="header">
      <div class="header-top">
        <div class="badge">${a(`badge`)}</div>
        <button id="lang-toggle" class="lang-btn">${a(`langBtn`)}</button>
      </div>
      <h1>${a(`title`)}</h1>
      <p>${a(`subtitle`)}</p>
    </header>

    <section class="profiles">
      ${i.map(o).join(``)}
    </section>
  `}function l(){return`
    <header class="section-header">
      <div class="badge">${a(`projectsTitle`)}</div>
      <h1>${a(`noxEngineTitle`)}</h1>
      <p>${a(`noxEngineDesc`)}</p>
    </header>

    <div class="evolution-section">
      <div class="evolution-header">
        <h2>${a(`evolvedTitle`)}</h2>
        <p>${a(`evolvedSubtitle`)}</p>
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
            <div class="version-caption" id="version-caption">${a(`nev1`)}</div>
          </div>
        </div>

        <!-- Spacer panels that drive the scroll progress -->
        <div class="scroll-panel" data-version="1"></div>
        <div class="scroll-panel" data-version="2"></div>
        <div class="scroll-panel" data-version="3"></div>
      </div>

      <div class="download-area">
        <a class="btn btn-primary btn-lg" href="https://github.com/user0224666" target="_blank" rel="noopener">
          ${a(`download`)} Nox Engine
        </a>
        <p class="download-note">Latest public builds & source available on GitHub</p>
      </div>
    </div>
  `}function u(){return`
    <header class="section-header">
      <div class="badge">${a(`supportTitle`)}</div>
      <h1>${a(`supportTitle`)}</h1>
      <p>${a(`supportText`)}</p>
    </header>

    <section class="support-section">
      <div class="qr-grid">
        ${s(a(`cryptoTitle`),a(`cryptoSubtitle`),`crypto`)}
      </div>
    </section>
  `}function d(){let e={home:c,projects:l,support:u};document.querySelector(`#app`).innerHTML=`
    <aside class="sidebar">
      <div class="sidebar-brand">
        <span class="brand-mark">N</span>
        <span class="brand-text">Nox</span>
      </div>
      <nav class="sidebar-nav">
        <button class="nav-item ${r===`home`?`active`:``}" data-section="home">
          <span class="nav-icon">⌂</span>
          <span>${a(`navHome`)}</span>
        </button>
        <button class="nav-item ${r===`projects`?`active`:``}" data-section="projects">
          <span class="nav-icon">◆</span>
          <span>${a(`navProjects`)}</span>
        </button>
        <button class="nav-item ${r===`support`?`active`:``}" data-section="support">
          <span class="nav-icon">✦</span>
          <span>${a(`navSupport`)}</span>
        </button>
      </nav>
      <div class="sidebar-footer">
        <button id="lang-toggle" class="lang-btn">${a(`langBtn`)}</button>
      </div>
    </aside>

    <main class="main-content" id="main-content">
      ${e[r]()}
      <footer class="footer">
        <p>
          ${a(`footer`)} ·
          <a href="https://github.com/user0224666" target="_blank" rel="noopener">user0224666</a>
          ·
          <a href="https://github.com/Inegmat" target="_blank" rel="noopener">Inegmat</a>
        </p>
      </footer>
    </main>
  `,document.querySelectorAll(`.nav-item`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.section,localStorage.setItem(`section`,r),d()})}),document.getElementById(`lang-toggle`).addEventListener(`click`,()=>{n=n===`en`?`ru`:`en`,localStorage.setItem(`lang`,n),d()}),r===`projects`&&f()}function f(){let e=document.getElementById(`evolution-scroll`);if(!e)return;let t=e.querySelectorAll(`.engine-img`),n=document.getElementById(`version-caption`),r=document.getElementById(`engine-version-label`),i=[a(`nev1`),a(`nev2`),a(`nev3`)],o=[`NEV1`,`NEV2`,`NEV3`],s=0,c=e=>{e!==s&&(s=e,t.forEach((t,n)=>{t.classList.toggle(`active`,n===e)}),n&&(n.textContent=i[e]),r&&(r.textContent=o[e]))},l=e.querySelectorAll(`.scroll-panel`),u=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting){let t=parseInt(e.target.dataset.version,10)-1;c(t)}})},{root:null,rootMargin:`-40% 0px -40% 0px`,threshold:0});l.forEach(e=>u.observe(e));let d=()=>{let t=e.getBoundingClientRect(),n=e.offsetHeight-window.innerHeight;if(n<=0)return;let r=Math.min(1,Math.max(0,-t.top/n)),i=Math.min(2,Math.floor(r*3));c(i)};window.addEventListener(`scroll`,d,{passive:!0}),d()}d();