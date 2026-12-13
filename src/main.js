import './style.css'

// ============================================================
// CONFIG – edit these paths for your QR codes
// ============================================================
const QR_PATHS = {
  crypto: '/qrcodes/user0224666_qr.webp',   // crypto / wallet QR
  payment: '/qrcodes/Inegmat_qr.webp',      // Cash App / Venmo / PayPal etc.
}

const profiles = [
  {
    username: 'user0224666',
    name: 'Nox Studios',
    role: 'Game / Web Developer · Owner of SignalForgeStudios',
    bio: 'Building games, engines, AI chat tools, and creative software. Focused on local-first experiences and open-source game tech.',
    avatar: 'https://github.com/user0224666.png',
    website: 'https://nox.taild27a0e.ts.net/',
    repos: [
      { name: 'NoxVideo', desc: 'Video studio project' },
      { name: 'ChatterBot-AI', desc: 'Official ChatterBot AI downloads' },
      { name: 'Platformerz', desc: 'Jump, run, and survive in crazy levels' },
      { name: 'NoxRenzora', desc: 'Fork of Renzora Engine' },
    ],
    stats: { followers: 1, following: 3, repos: 6 },
  },
  {
    username: 'Inegmat',
    name: 'Inegmat',
    role: 'Developer',
    bio: 'New profile. Building cool things.',
    avatar: 'https://github.com/Inegmat.png',
    website: null,
    repos: [],
    stats: { followers: 1, following: 0, repos: 0 },
  },
]

function createProfileCard(p) {
  const reposHtml =
    p.repos.length > 0
      ? `
    <div class="repos">
      <h3>Popular Repositories</h3>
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
      : `<div class="repos"><h3>Repositories</h3><p style="color:var(--text-muted);font-size:0.9rem">No public repositories yet.</p></div>`

  return `
    <article class="profile-card">
      <div class="profile-header">
        <img class="avatar" src="${p.avatar}" alt="${p.name}" width="72" height="72"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'" />
        <div class="avatar-placeholder" style="display:none">${p.name.charAt(0)}</div>
        <div class="profile-info">
          <h2>${p.name}</h2>
          <a class="username" href="https://github.com/${p.username}" target="_blank" rel="noopener">@${p.username}</a>
          <div class="role">${p.role}</div>
        </div>
      </div>

      <div class="stats">
        <div class="stat">
          <span class="stat-value">${p.stats.followers}</span>
          <span class="stat-label">Followers</span>
        </div>
        <div class="stat">
          <span class="stat-value">${p.stats.following}</span>
          <span class="stat-label">Following</span>
        </div>
        <div class="stat">
          <span class="stat-value">${p.stats.repos}</span>
          <span class="stat-label">Repos</span>
        </div>
      </div>

      <p class="bio">${p.bio}</p>
      ${reposHtml}

      <div class="profile-actions">
        <a class="btn btn-primary" href="https://github.com/${p.username}" target="_blank" rel="noopener">
          View on GitHub
        </a>
        ${
          p.website
            ? `<a class="btn btn-ghost" href="${p.website}" target="_blank" rel="noopener">Website</a>`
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
      <p>${subtitle}</p>
    </div>
  `
}

document.querySelector('#app').innerHTML = `
  <header class="header">
    <div class="badge">GitHub Showcase</div>
    <h1>Nox Studios × Inegmat</h1>
    <p>Dark-themed profile hub for our open-source work, games, and tools.</p>
  </header>

  <section class="profiles">
    ${profiles.map(createProfileCard).join('')}
  </section>

  <section class="support-section">
    <h2>Support the Projects</h2>
    <p>
      Prefer crypto or a quick payment link? Scan a QR below.
      Paths are configured in <code>src/main.js</code> — drop your images into
      <code>public/qrcodes/</code> and update the paths.
    </p>
    <div class="qr-grid">
      ${createQRCard('Crypto / Wallet', 'BTC · ETH · SOL · etc.', 'crypto')}
      ${createQRCard('Payment App', 'Cash App · Venmo · PayPal · Stripe', 'payment')}
    </div>
  </section>

  <section class="howto">
    <h2>How to implement real payments</h2>
    <ol>
      <li>
        <strong>Simple QR route (what this site uses)</strong> —
        Generate a QR for your wallet address or payment app link.
        Put the PNG/SVG in <code>public/qrcodes/</code> and set the path in <code>QR_PATHS</code>.
      </li>
      <li>
        <strong>Stripe Checkout</strong> —
        Create a product in the Stripe Dashboard. Use Payment Links (easiest) or Checkout Sessions.
      </li>
      <li>
        <strong>PayPal / Cash App / Venmo</strong> —
        Just generate a QR of your payment link and drop it in the folder above.
      </li>
      <li>
        <strong>Security</strong> —
        Never put secret API keys in frontend code.
      </li>
    </ol>
  </section>

  <footer class="footer">
    <p>
      Built with Vite ·
      <a href="https://github.com/user0224666" target="_blank" rel="noopener">user0224666</a>
      ·
      <a href="https://github.com/Inegmat" target="_blank" rel="noopener">Inegmat</a>
    </p>
  </footer>
`
