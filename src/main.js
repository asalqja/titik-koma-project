import './style.css';
import { siteConfig } from './data/siteConfig.js';
import { PROJECT_CATEGORIES, projects } from './data/projects.js';

const THEME_KEY = 'titik-koma:theme';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function logoSvg() {
  return `
    <svg class="brand-mark" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#5b4bff" stroke="#171923" stroke-width="4" />
      <circle cx="33" cy="21" r="6.5" fill="#ffb703" />
      <path d="M39 34a6.5 6.5 0 0 0-12.5-2.5A6.5 6.5 0 0 0 33 41c-1 4-4 7-8 9l4 4c7-3 10-10 10-20z" fill="#ffffff" />
    </svg>
  `;
}

function renderProjectCard(project) {
  const tagsHtml = project.tags
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join('');

  const isVideo = project.mediaType === 'video';
  const linksHtml = [
    `<button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(project.id)}">${isVideo ? '▶ Tonton &amp; Detail' : 'Detail'}</button>`,
  ];
  if (isVideo && project.briefOption) {
    linksHtml.push(
      `<button type="button" class="btn btn-amber btn-sm" data-select-brief="${escapeHtml(project.briefOption)}">Pesan Animasi →</button>`
    );
  }
  if (project.demoUrl) {
    linksHtml.push(
      `<a class="btn btn-mint btn-sm" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer">Demo Live ↗</a>`
    );
  }
  if (project.repoUrl) {
    linksHtml.push(
      `<a class="btn btn-ghost btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
    );
  }

  const thumbContent = isVideo
    ? `
      <div class="project-thumb video-thumb" data-open-project="${escapeHtml(project.id)}" role="button" tabindex="0" aria-label="Tonton video ${escapeHtml(project.title)}">
        <img class="video-thumb-backdrop" src="${escapeHtml(project.posterUrl)}" alt="" aria-hidden="true" loading="lazy" />
        <img class="video-thumb-poster" src="${escapeHtml(project.posterUrl)}" alt="Preview ${escapeHtml(project.title)}" loading="lazy" />
        <span class="video-play-pill">▶ Tonton ${escapeHtml(project.durationLabel?.split('•')[0]?.trim() || 'Video')}</span>
        <span class="status-badge ${escapeHtml(project.statusType)}">${escapeHtml(project.status)}</span>
      </div>
    `
    : `
      <div class="project-thumb">
        ${project.artwork}
        <span class="status-badge ${escapeHtml(project.statusType)}">${escapeHtml(project.status)}</span>
      </div>
    `;

  return `
    <article class="project-card reveal" data-category="${escapeHtml(project.category)}">
      ${thumbContent}
      <div class="project-body">
        <div class="project-cat" style="color: ${escapeHtml(project.accent)}">${escapeHtml(project.categoryLabel)}</div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <div class="tag-row">${tagsHtml}</div>
        <div class="project-actions">${linksHtml.join('')}</div>
      </div>
    </article>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  const filtersHtml = PROJECT_CATEGORIES.map(
    (c, idx) =>
      `<button type="button" class="filter-btn${idx === 0 ? ' active' : ''}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
  ).join('');

  app.innerHTML = `
    <div class="bg-blobs" aria-hidden="true">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>

    <header class="navbar">
      <div class="container nav-inner">
        <a href="#beranda" class="brand" aria-label="${escapeHtml(siteConfig.brandName)}">
          ${logoSvg()}
          <span class="brand-name">${escapeHtml(siteConfig.shortBrand)} <span class="dot-semi">;</span> Project</span>
        </a>

        <ul class="nav-links">
          <li><a href="#karya">Karya</a></li>
          <li><a href="#animasi">Animasi</a></li>
          <li><a href="#layanan">Layanan</a></li>
          <li><a href="#tentang">Tentang</a></li>
          <li><a href="#kontak">Kontak</a></li>
        </ul>

        <div class="nav-actions">
          <button type="button" id="theme-toggle" class="icon-btn" title="Ganti Tema Terang / Gelap" aria-label="Ganti Tema">🌙</button>
          <a href="#kontak" class="btn btn-amber btn-sm nav-cta-desktop">Ajak Ngobrol</a>
          <button type="button" id="mobile-menu-btn" class="icon-btn mobile-menu-btn" aria-label="Buka Menu" aria-expanded="false">☰</button>
        </div>
      </div>
      <nav id="mobile-drawer" class="mobile-drawer" aria-label="Menu Mobile">
        <a href="#karya">Karya</a>
        <a href="#animasi">Animasi</a>
        <a href="#layanan">Layanan</a>
        <a href="#tentang">Tentang</a>
        <a href="#kontak">Kontak</a>
      </nav>
    </header>

    <main>
      <section id="beranda" class="hero">
        <div class="container hero-grid">
          <div>
            <div class="status-pill">
              <span class="status-dot"></span>
              <span>${escapeHtml(siteConfig.availabilityText)}</span>
            </div>
            <h1>
              Bikin web yang <span class="marker-highlight">hidup &amp; berwarna</span><span class="semi-highlight">;</span> bukan sekadar jadi.
            </h1>
            <p class="hero-desc">
              Halo! <strong>${escapeHtml(siteConfig.brandName)}</strong> membantu UMKM, kreator, dan brand membangun
              <strong>landing page</strong>, <strong>web app ringan</strong>, <strong>pengalaman 3D interaktif</strong>,
              hingga <strong>video animasi kreatif</strong> yang siap tayang di HP maupun laptop.
            </p>
            <div class="hero-cta">
              <a href="#karya" class="btn btn-primary">Lihat Karya ↓</a>
              <a href="#animasi" class="btn btn-amber">Tonton Animasi ▶</a>
            </div>
            <div class="hero-chips">
              <span class="chip chip-amber">⚡ Cepat &amp; Ringan</span>
              <span class="chip chip-mint">📱 Responsif HP</span>
              <span class="chip chip-coral">🎮 Interaktif 3D</span>
              <span class="chip chip-indigo">🎬 Video Animasi</span>
            </div>
          </div>

          <div class="hero-visual">
            <div class="floating-badge badge-top">✨ Creative Code</div>
            <div class="code-window">
              <div class="window-bar">
                <div class="window-dots"><span></span><span></span><span></span></div>
                <span class="window-title mono">studio.config.js</span>
              </div>
              <pre class="code-body"><code><span class="tok-kw">const</span> titikKoma = {
  brand: <span class="tok-str">'Titik Koma Project'</span>,
  mark: <span class="tok-str">';'</span>,
  fokus: [
    <span class="tok-str">'Landing Page UMKM'</span>,
    <span class="tok-str">'Web App &amp; Tools'</span>,
    <span class="tok-str">'Game Web 3D'</span>,
    <span class="tok-str">'Video Animasi &amp; Shorts'</span>,
  ],
  siapFreelance: <span class="tok-num">true</span>,
}<span class="tok-punc">;</span>

<span class="tok-fn">bangunIdeKamu</span>(titikKoma)<span class="tok-punc">;</span></code></pre>
            </div>
            <div class="floating-badge badge-bottom">🚀 Auto-Deploy Ready</div>
          </div>
        </div>
      </section>

      <section id="karya" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Portofolio Pilihan</span>
              <h2>Karya &amp; Eksperimen Terbaru</h2>
              <p class="section-sub">
                Mulai dari game voxel 3D interaktif yang sudah live, landing page &amp; web app siap pakai, sampai video animasi storytelling untuk sosial media.
              </p>
            </div>
            <div class="filter-group" role="tablist" aria-label="Filter kategori proyek">
              ${filtersHtml}
            </div>
          </div>

          <div id="projects-grid" class="projects-grid">
            ${projects.map(renderProjectCard).join('')}
          </div>
        </div>
      </section>

      <section id="animasi" class="section">
        <div class="container">
          <div class="animasi-showcase reveal">
            <div class="phone-stage">
              <div class="floating-badge animasi-badge-top">🎬 9:16 Reels &amp; Shorts</div>
              <div class="phone-mockup">
                <div class="phone-notch" aria-hidden="true"></div>
                <div class="phone-screen">
                  <video
                    id="showcase-video"
                    controls
                    playsinline
                    preload="metadata"
                    poster="${escapeHtml(siteConfig.animationPosterUrl)}"
                    src="${escapeHtml(siteConfig.animationVideoUrl)}"
                  ></video>
                  <button type="button" id="showcase-play-btn" class="showcase-play-overlay" aria-label="Putar video Kisah Bilal bin Rabah">
                    <span class="play-circle">▶</span>
                    <span class="play-label">Putar Karya</span>
                  </button>
                </div>
              </div>
              <div class="floating-badge animasi-badge-bottom">⏱ 01:52 • HD Audio</div>
            </div>

            <div class="animasi-copy">
              <span class="section-kicker">Studio Video Animasi</span>
              <h2>Cerita &amp; Promosi Lebih Hidup Lewat Video Animasi<span class="semi-highlight">;</span></h2>
              <p>
                Tonton contoh karya asli kami — <strong>Kisah Bilal bin Rabah</strong> — animasi storytelling vertikal lengkap dengan
                subtitle dinamis dan audio penuh. Mau bikin konten serupa untuk channel, dakwah, edukasi, atau promosi produkmu?
                Bisa pesan langsung lewat <strong>${escapeHtml(siteConfig.brandName)}</strong>!
              </p>

              <div class="animasi-features">
                <div class="animasi-feat-item">
                  <span class="feat-icon">📱</span>
                  <div>
                    <h4>Format Reels, Shorts &amp; TikTok</h4>
                    <p>Vertikal 9:16 atau landscape 16:9 siap langsung di-upload.</p>
                  </div>
                </div>
                <div class="animasi-feat-item">
                  <span class="feat-icon">📖</span>
                  <div>
                    <h4>Storytelling &amp; Edukasi</h4>
                    <p>Kisah tokoh, dakwah, sejarah, hingga materi visual menarik.</p>
                  </div>
                </div>
                <div class="animasi-feat-item">
                  <span class="feat-icon">🛍️</span>
                  <div>
                    <h4>Promo &amp; Iklan UMKM</h4>
                    <p>Perkenalkan produk atau brand kamu dengan visual berkesan.</p>
                  </div>
                </div>
                <div class="animasi-feat-item">
                  <span class="feat-icon">🎙️</span>
                  <div>
                    <h4>Siap Tayang Full Audio</h4>
                    <p>Narasi, musik latar, dan subtitle berwarna opsional.</p>
                  </div>
                </div>
              </div>

              <div class="hero-cta" style="margin-bottom: 0">
                <button type="button" class="btn btn-amber" data-select-brief="Video Animasi / Reels &amp; Shorts">Pesan Video Animasi →</button>
                <button type="button" id="showcase-toggle-btn" class="btn btn-ghost">▶ Putar / Jeda Karya</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="layanan" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Yang Bisa Dibantu</span>
              <h2>Layanan Ramah Freelance &amp; UMKM</h2>
              <p class="section-sub">
                Cocok untuk yang butuh website pertama, tampilan segar, atau tool kecil tanpa ribet langganan mahal.
              </p>
            </div>
          </div>

          <div class="services-grid">
            <div class="service-card reveal" style="--card-accent: var(--coral)">
              <div class="service-icon">🎨</div>
              <h3>Landing Page &amp; Portofolio</h3>
              <p>Halaman profil usaha, kafe, produk digital, atau personal brand yang menarik dan nyaman di HP.</p>
              <ul class="service-list">
                <li>Desain modern &amp; berwarna</li>
                <li>Tombol order langsung ke WhatsApp</li>
                <li>Deploy siap pakai ke Netlify/Vercel</li>
              </ul>
            </div>

            <div class="service-card reveal" style="--card-accent: var(--mint)">
              <div class="service-icon">🛠️</div>
              <h3>Web App &amp; Tool Bisnis</h3>
              <p>Aplikasi browser ringan seperti generator invoice, kalkulator HPP, katalog produk, atau form rekap.</p>
              <ul class="service-list">
                <li>Cepat &amp; bisa dipakai tanpa install</li>
                <li>Simpan data otomatis di browser</li>
                <li>Siap ekspor / cetak rapi ke PDF</li>
              </ul>
            </div>

            <div class="service-card reveal" style="--card-accent: var(--indigo)">
              <div class="service-icon">🎮</div>
              <h3>Web Interaktif &amp; Game 3D</h3>
              <p>Pengalaman visual Three.js, mini game edukasi/promosi HTML5, dan eksperimen web unik.</p>
              <ul class="service-list">
                <li>Ringan di laptop maupun HP</li>
                <li>Efek audio &amp; animasi prosedural</li>
                <li>Kontrol keyboard &amp; sentuh responsif</li>
              </ul>
            </div>

            <div class="service-card reveal" style="--card-accent: var(--amber)">
              <div class="service-icon">🎬</div>
              <h3>Video Animasi &amp; Shorts</h3>
              <p>Video animasi storytelling untuk Reels, YouTube Shorts, TikTok, dakwah, edukasi, dan iklan UMKM.</p>
              <ul class="service-list">
                <li>Format vertikal 9:16 atau 16:9</li>
                <li>Subtitle dinamis &amp; audio penuh</li>
                <li>Revisi naskah &amp; alur cerita fleksibel</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" class="section">
        <div class="container">
          <div class="about-grid">
            <div class="about-card reveal">
              <span class="section-kicker">Filosofi ;</span>
              <h2>Kenapa <span style="color: var(--coral)">Titik Koma</span>?</h2>
              <p>
                Dalam pemrograman dan penulisan, <strong>titik koma (;)</strong> berarti kalimat belum berakhir — selalu ada
                lanjutan cerita dan ide baru yang bisa dibangun.
              </p>
              <p>
                Fokus kami sederhana: bikin karya digital — dari <strong>website &amp; aplikasi ringan</strong> hingga
                <strong>video animasi bercerita</strong> — yang bersih, cepat, menarik, dan ramah untuk proyek awal maupun UMKM.
              </p>
              <div class="stack-pills">
                <span class="stack-pill">HTML5</span>
                <span class="stack-pill">CSS3</span>
                <span class="stack-pill">JavaScript</span>
                <span class="stack-pill">Vite</span>
                <span class="stack-pill">Three.js</span>
                <span class="stack-pill">Web Audio</span>
                <span class="stack-pill">Video Animasi</span>
                <span class="stack-pill">Motion Storytelling</span>
                <span class="stack-pill">Git &amp; GitHub</span>
                <span class="stack-pill">Netlify / Vercel</span>
              </div>
            </div>

            <div class="about-card reveal">
              <span class="section-kicker">Cara Kerja</span>
              <h2>3 Langkah Simpel</h2>
              <div class="workflow-steps">
                <div class="step-item">
                  <div class="step-num s1">1</div>
                  <div>
                    <h4>Cerita Ide &amp; Tujuan</h4>
                    <p>Kirim brief singkat soal usaha, referensi warna, dan halaman yang dibutuhkan.</p>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-num s2">2</div>
                  <div>
                    <h4>Bangun &amp; Review</h4>
                    <p>Prototipe dibuat cepat agar kamu bisa langsung coba lewat link preview dan minta revisi.</p>
                  </div>
                </div>
                <div class="step-item">
                  <div class="step-num s3">3</div>
                  <div>
                    <h4>Rilis Online</h4>
                    <p>Website tayang lewat hosting modern dan siap dibagikan ke pelangganmu.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontak" class="section">
        <div class="container">
          <div class="contact-box reveal">
            <div class="contact-info">
              <span class="section-kicker">Mulai Proyek</span>
              <h2>Punya ide seru? Yuk lanjutkan bareng<span class="semi-highlight">;</span></h2>
              <p>
                Isi brief singkat di samping — pesan otomatis dirapikan dan disalin ke clipboard agar siap kamu kirim lewat
                <strong> Email</strong> atau <strong>DM Instagram ${escapeHtml(siteConfig.instagramHandle)}</strong>.
              </p>
              <div class="contact-links">
                <a class="contact-link" href="mailto:${escapeHtml(siteConfig.email)}">
                  <span>✉️</span>
                  <span>${escapeHtml(siteConfig.email)}</span>
                </a>
                <a class="contact-link" href="${escapeHtml(siteConfig.instagramUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>📸</span>
                  <span>Instagram: ${escapeHtml(siteConfig.instagramHandle)}</span>
                </a>
                <a class="contact-link" href="${escapeHtml(siteConfig.githubUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>🐙</span>
                  <span>GitHub: github.com/${escapeHtml(siteConfig.githubHandle)}</span>
                </a>
              </div>
            </div>

            <form id="brief-form" class="contact-form">
              <div class="field">
                <label for="brief-name">Nama / Usaha</label>
                <input id="brief-name" type="text" placeholder="Contoh: Budi — Kopi Senja" required />
              </div>
              <div class="field">
                <label for="brief-type">Jenis Proyek</label>
                <select id="brief-type">
                  <option value="Landing Page UMKM / Portofolio">Landing Page UMKM / Portofolio</option>
                  <option value="Web App / Tool Bisnis Ringan">Web App / Tool Bisnis Ringan</option>
                  <option value="Game Mini / Web Interaktif 3D">Game Mini / Web Interaktif 3D</option>
                  <option value="Video Animasi / Reels &amp; Shorts">Video Animasi / Reels &amp; Shorts</option>
                  <option value="Lainnya / Tanya Dulu">Lainnya / Tanya Dulu</option>
                </select>
              </div>
              <div class="field">
                <label for="brief-msg">Cerita Singkat</label>
                <textarea id="brief-msg" placeholder="Ceritakan sedikit kebutuhan atau referensi gaya yang kamu suka..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Salin &amp; Siapkan Brief →</button>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <span>© ${new Date().getFullYear()} <strong>${escapeHtml(siteConfig.brandName)}</strong> — ${escapeHtml(siteConfig.tagline)}</span>
        <a href="${escapeHtml(siteConfig.githubUrl)}" target="_blank" rel="noopener noreferrer">github.com/${escapeHtml(siteConfig.githubHandle)} ↗</a>
      </div>
    </footer>

    <div id="project-modal" class="modal-backdrop" aria-hidden="true">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div id="modal-art" class="modal-art"></div>
        <div id="modal-body" class="modal-body"></div>
      </div>
    </div>

    <div id="toast" role="status" aria-live="polite"></div>
  `;
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
}

function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const saved = (() => {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  })();

  const apply = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    toggleBtn.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.title = isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap';
  };

  apply(saved === 'dark' ? 'dark' : 'light');

  toggleBtn.addEventListener('click', () => {
    const next =
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Abaikan
    }
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  btn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? '✕' : '☰';
  });
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = '☰';
    });
  });
}

function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
}

function initProjectModal() {
  const backdrop = document.getElementById('project-modal');
  const artEl = document.getElementById('modal-art');
  const bodyEl = document.getElementById('modal-body');

  const close = () => {
    const modalVideo = document.getElementById('modal-video');
    if (modalVideo) {
      modalVideo.pause();
    }
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    artEl.innerHTML = '';
  };

  const open = (projectId) => {
    const p = projects.find((item) => item.id === projectId);
    if (!p) return;

    const showcaseVideo = document.getElementById('showcase-video');
    if (p.mediaType === 'video' && showcaseVideo && !showcaseVideo.paused) {
      showcaseVideo.pause();
    }

    artEl.innerHTML =
      p.mediaType === 'video'
        ? `
      <div class="modal-video-stage">
        <video
          id="modal-video"
          controls
          playsinline
          preload="metadata"
          poster="${escapeHtml(p.posterUrl)}"
          src="${escapeHtml(p.videoUrl)}"
        ></video>
      </div>
      <button type="button" id="modal-close-btn" class="modal-close" aria-label="Tutup">✕</button>
    `
        : `
      ${p.artwork}
      <button type="button" id="modal-close-btn" class="modal-close" aria-label="Tutup">✕</button>
    `;

    const actionBtns = [];
    if (p.demoUrl) {
      actionBtns.push(
        `<a class="btn btn-mint btn-sm" href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Buka Demo Live ↗</a>`
      );
    }
    if (p.repoUrl) {
      actionBtns.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Lihat Source di GitHub ↗</a>`
      );
    }
    if (p.briefOption) {
      actionBtns.push(
        `<button type="button" class="btn btn-amber btn-sm" data-select-brief="${escapeHtml(p.briefOption)}">Pesan Proyek Serupa →</button>`
      );
    } else {
      actionBtns.push(
        `<a class="btn btn-amber btn-sm" href="#kontak" id="modal-ask-btn">Pesan Proyek Serupa →</a>`
      );
    }

    bodyEl.innerHTML = `
      <div class="project-cat" style="color: ${escapeHtml(p.accent)}; margin-bottom: 4px">${escapeHtml(p.categoryLabel)} • ${escapeHtml(p.status)}</div>
      <h3 id="modal-title">${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.summary)}</p>
      <ul class="modal-highlights">
        ${p.highlights.map((h) => `<li><span>${escapeHtml(h)}</span></li>`).join('')}
      </ul>
      <div class="tag-row" style="margin-bottom: 18px">
        ${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
      </div>
      <div class="project-actions">${actionBtns.join('')}</div>
    `;

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');

    document.getElementById('modal-close-btn')?.addEventListener('click', close);
    document.getElementById('modal-ask-btn')?.addEventListener('click', close);
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) open(trigger.dataset.openProject);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.video-thumb[data-open-project]')) {
      e.preventDefault();
      open(e.target.dataset.openProject);
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  return { close };
}

function initShowcaseVideo() {
  const video = document.getElementById('showcase-video');
  const overlayBtn = document.getElementById('showcase-play-btn');
  const toggleBtn = document.getElementById('showcase-toggle-btn');
  if (!video || !overlayBtn || !toggleBtn) return;

  const syncUi = () => {
    const isPlaying = !video.paused && !video.ended;
    overlayBtn.classList.toggle('is-hidden', isPlaying);
    toggleBtn.textContent = isPlaying ? '⏸ Jeda Video' : '▶ Putar / Jeda Karya';
  };

  const togglePlay = () => {
    if (video.paused || video.ended) {
      video.play().catch(() => {
        showToast('Klik tombol play pada video untuk memutar.');
      });
    } else {
      video.pause();
    }
  };

  overlayBtn.addEventListener('click', togglePlay);
  toggleBtn.addEventListener('click', togglePlay);
  video.addEventListener('play', syncUi);
  video.addEventListener('pause', syncUi);
  video.addEventListener('ended', syncUi);
  syncUi();
}

function initBriefShortcuts(modalController) {
  const briefSelect = document.getElementById('brief-type');
  const briefName = document.getElementById('brief-name');
  const contactSection = document.getElementById('kontak');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-brief]');
    if (!btn) return;
    const optionValue = btn.dataset.selectBrief;
    if (modalController) modalController.close();
    if (briefSelect && optionValue) {
      const hasOption = Array.from(briefSelect.options).some((o) => o.value === optionValue);
      if (hasOption) briefSelect.value = optionValue;
    }
    contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => briefName?.focus({ preventScroll: true }), 450);
    showToast(`Jenis proyek dipilih: ${optionValue}`);
  });
}

function initBriefForm() {
  const form = document.getElementById('brief-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('brief-name').value.trim();
    const type = document.getElementById('brief-type').value;
    const msg = document.getElementById('brief-msg').value.trim();
    if (!name || !msg) {
      showToast('Mohon isi nama dan cerita singkatnya dulu ya!');
      return;
    }

    const briefText = `Halo ${siteConfig.brandName}! Saya ${name}. Tertarik diskusi proyek: ${type}. Detail singkat: ${msg}`;

    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(briefText);
        copied = true;
      }
    } catch {
      copied = false;
    }

    showToast(
      copied
        ? `Brief disalin! Siap kirim via Email atau DM IG ${siteConfig.instagramHandle}.`
        : `Brief siap dikirim ke ${siteConfig.email} atau IG ${siteConfig.instagramHandle}!`
    );

    const subject = encodeURIComponent(`Brief Proyek: ${type} — ${name}`);
    const body = encodeURIComponent(briefText);
    const mailLink = document.createElement('a');
    mailLink.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    mailLink.style.display = 'none';
    document.body.appendChild(mailLink);
    mailLink.click();
    mailLink.remove();

    form.reset();
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (typeof IntersectionObserver === 'undefined') {
    els.forEach((el) => el.classList.add('shown'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('shown');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => io.observe(el));
}

renderApp();
initTheme();
initMobileMenu();
initFilters();
const modalController = initProjectModal();
initShowcaseVideo();
initBriefShortcuts(modalController);
initBriefForm();
initScrollReveal();
