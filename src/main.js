import './style.css';
import { siteConfig } from './data/siteConfig.js';
import { PROJECT_CATEGORIES, projects, SERVICES, FAQ_ITEMS } from './data/projects.js';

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
      <div class="project-thumb image-thumb" data-open-project="${escapeHtml(project.id)}" role="button" tabindex="0" aria-label="Lihat detail ${escapeHtml(project.title)}">
        <img class="project-thumb-img" src="${escapeHtml(project.thumbUrl)}" alt="Tampilan ${escapeHtml(project.title)}" loading="lazy" />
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
          <li><a href="#faq">FAQ</a></li>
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
        <a href="#faq">FAQ</a>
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

      <div class="container stats-wrap">
        <div class="stats-strip reveal" aria-label="Ringkasan keunggulan Titik Koma Project">
          <div class="stat-item">
            <span class="stat-value">5+</span>
            <span class="stat-label">Karya Live &amp; Video Asli</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">&lt; 24 Jam</span>
            <span class="stat-label">Respon Cepat</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">2–7 Hari</span>
            <span class="stat-label">Estimasi Pengerjaan</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">100%</span>
            <span class="stat-label">Mobile Friendly</span>
          </div>
        </div>
      </div>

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

          <div id="projects-grid" class="projects-grid" data-active-filter="all">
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
              <span class="section-kicker">Paket &amp; Estimasi</span>
              <h2>Layanan Ramah Freelance &amp; UMKM</h2>
              <p class="section-sub">
                Harga transparan tanpa biaya tersembunyi — cocok untuk website pertama, tool bisnis ringan, maupun video animasi promosi.
              </p>
            </div>
          </div>

          <div class="services-grid">
            ${SERVICES.map(
              (s) => `
              <article class="service-card reveal" style="--card-accent: ${s.accent}">
                <div class="service-top">
                  <div class="service-icon">${s.icon}</div>
                  <div class="price-row">
                    <span class="price-badge">${escapeHtml(s.priceFrom)}</span>
                    ${s.priceSubNote ? `<span class="price-subnote">${escapeHtml(s.priceSubNote)}</span>` : ''}
                    <span class="price-meta">⏱ ${escapeHtml(s.duration)} • ✏️ ${escapeHtml(s.revisions)}</span>
                  </div>
                </div>
                <h3>${escapeHtml(s.title)}</h3>
                <p>${escapeHtml(s.desc)}</p>
                <ul class="service-list">
                  ${s.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                </ul>
                <button type="button" class="btn btn-ghost btn-sm service-cta" data-select-brief="${escapeHtml(s.briefOption)}">${escapeHtml(s.ctaLabel)}</button>
              </article>
            `
            ).join('')}
          </div>

          <div class="pricing-note reveal">
            💡 Harga fleksibel mengikuti kompleksitas &amp; durasi. Konsultasi ide &amp; estimasi <strong>100% gratis</strong> sebelum mulai!
          </div>
        </div>
      </section>

      <section id="tentang" class="section">
        <div class="container">
          <div class="about-grid">
            <div class="about-card reveal">
              <div class="creator-profile">
                <div class="creator-avatar" aria-hidden="true">F<span>;</span></div>
                <div class="creator-info">
                  <div class="creator-name-row">
                    <h3>${escapeHtml(siteConfig.ownerName)}</h3>
                    <span class="creator-role-pill">${escapeHtml(siteConfig.ownerRole)}</span>
                  </div>
                  <div class="creator-badges">
                    <span>📍 ${escapeHtml(siteConfig.location)}</span>
                    <span>⚡ ${escapeHtml(siteConfig.responseTime)}</span>
                  </div>
                </div>
              </div>
              <p>
                Salam kenal! Aku membangun <strong>${escapeHtml(siteConfig.brandName)}</strong> dengan filosofi sederhana:
                tanda <strong>titik koma (;)</strong> berarti kalimat belum berakhir — selalu ada ide baru yang bisa diwujudkan
                jadi karya digital yang <strong>bersih, cepat, menarik, dan ramah untuk proyek awal maupun UMKM</strong>.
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

      <section id="faq" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-kicker">Tanya Jawab</span>
              <h2>Pertanyaan yang Sering Diajukan</h2>
              <p class="section-sub">
                Jawaban singkat seputar harga, revisi, hosting, dan alur pengerjaan supaya kamu bisa pesan dengan tenang.
              </p>
            </div>
          </div>

          <div class="faq-list">
            ${FAQ_ITEMS.map(
              (item, idx) => `
              <details class="faq-item reveal"${idx === 0 ? ' open' : ''}>
                <summary>
                  <span>${escapeHtml(item.q)}</span>
                  <span class="faq-toggle-icon" aria-hidden="true">+</span>
                </summary>
                <div class="faq-answer">
                  <p>${escapeHtml(item.a)}</p>
                </div>
              </details>
            `
            ).join('')}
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
                Isi brief singkat di samping — pesan otomatis dirapikan, tersalin ke clipboard, dan dikirim langsung
                lewat <strong>DM Instagram ${escapeHtml(siteConfig.instagramHandle)}</strong> atau <strong>Email</strong>.
              </p>
              <div class="contact-links">
                ${
                  siteConfig.whatsappNumber
                    ? `<a class="contact-link" href="https://wa.me/${escapeHtml(siteConfig.whatsappNumber.replace(/\D/g, ''))}" target="_blank" rel="noopener noreferrer">
                  <span>💬</span>
                  <span>WhatsApp Bisnis: +${escapeHtml(siteConfig.whatsappNumber.replace(/\D/g, ''))}</span>
                </a>`
                    : ''
                }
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

            <div>
              <form
                id="brief-form"
                class="contact-form"
                name="${escapeHtml(siteConfig.netlifyFormName)}"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
              >
                <input type="hidden" name="form-name" value="${escapeHtml(siteConfig.netlifyFormName)}" />
                <input type="hidden" name="bot-field" />
                <div class="field">
                  <label for="brief-name">Nama / Usaha</label>
                  <input id="brief-name" name="name" type="text" placeholder="Contoh: Budi — Kopi Senja" required />
                </div>
                <div class="field">
                  <label for="brief-contact">Email atau Username IG Kamu</label>
                  <input id="brief-contact" name="contact" type="text" placeholder="Contoh: @kopisenja atau budi@email.com" required />
                </div>
                <div class="field">
                  <label for="brief-type">Jenis Proyek</label>
                  <select id="brief-type" name="project_type">
                    <option value="Landing Page UMKM / Portofolio">Landing Page UMKM / Portofolio</option>
                    <option value="Kartu Ucapan / Hadiah Digital Interaktif">Kartu Ucapan / Hadiah Digital Interaktif</option>
                    <option value="Web App / Tool Bisnis Ringan">Web App / Tool Bisnis Ringan</option>
                    <option value="Game Mini / Web Interaktif 3D">Game Mini / Web Interaktif 3D</option>
                    <option value="Video Animasi / Reels &amp; Shorts">Video Animasi / Reels &amp; Shorts</option>
                    <option value="Lainnya / Tanya Dulu">Lainnya / Tanya Dulu</option>
                  </select>
                </div>
                <div class="field">
                  <label for="brief-msg">Cerita Singkat</label>
                  <textarea id="brief-msg" name="message" placeholder="Ceritakan sedikit kebutuhan, durasi/jumlah halaman, atau referensi gaya yang kamu suka..." required></textarea>
                </div>
                <button type="submit" id="brief-submit-btn" class="btn btn-primary">Kirim &amp; Siapkan Brief →</button>
              </form>

              <div id="brief-success-box" class="brief-success-box" hidden aria-live="polite">
                <p id="brief-success-text" class="brief-success-text">
                  ✅ Brief siap &amp; sudah disalin ke clipboard! Tinggal tempel di DM IG atau kirim lewat Email.
                </p>
                <div class="brief-success-actions">
                  ${
                    siteConfig.whatsappNumber
                      ? `<a
                    id="brief-wa-link"
                    class="btn btn-mint btn-sm"
                    href="https://wa.me/${escapeHtml(siteConfig.whatsappNumber.replace(/\D/g, ''))}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >💬 Kirim via WhatsApp ↗</a>`
                      : ''
                  }
                  <a
                    id="brief-ig-link"
                    class="btn btn-amber btn-sm"
                    href="${escapeHtml(siteConfig.instagramUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >📸 Kirim via DM IG ${escapeHtml(siteConfig.instagramHandle)} ↗</a>
                  <a
                    id="brief-mail-link"
                    class="btn btn-mint btn-sm"
                    href="mailto:${escapeHtml(siteConfig.email)}"
                  >✉️ Kirim via Email</a>
                  <button type="button" id="brief-recopy-btn" class="btn btn-ghost btn-sm">📋 Salin Ulang</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <span>© ${new Date().getFullYear()} <strong>${escapeHtml(siteConfig.brandName)}</strong> — ${escapeHtml(siteConfig.tagline)}</span>
        <nav class="footer-nav" aria-label="Navigasi bawah">
          <a href="#karya">Karya</a>
          <a href="#animasi">Animasi</a>
          <a href="#layanan">Layanan</a>
          <a href="#faq">FAQ</a>
          <a href="#beranda">↑ Atas</a>
        </nav>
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
  const grid = document.getElementById('projects-grid');
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (grid) grid.dataset.activeFilter = filter;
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
      <img class="modal-shot-img" src="${escapeHtml(p.thumbUrl)}" alt="Tampilan ${escapeHtml(p.title)}" />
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
    if (
      (e.key === 'Enter' || e.key === ' ') &&
      e.target.matches?.('.project-thumb[data-open-project]')
    ) {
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
  const submitBtn = document.getElementById('brief-submit-btn');
  const successBox = document.getElementById('brief-success-box');
  const successText = document.getElementById('brief-success-text');
  const mailLink = document.getElementById('brief-mail-link');
  const recopyBtn = document.getElementById('brief-recopy-btn');
  let lastBriefText = '';

  const copyText = async (text) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      return false;
    }
    return false;
  };

  recopyBtn?.addEventListener('click', async () => {
    if (!lastBriefText) return;
    const ok = await copyText(lastBriefText);
    showToast(ok ? 'Brief disalin ulang ke clipboard!' : 'Gagal menyalin otomatis, silakan salin manual.');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('brief-name').value.trim();
    const contact = document.getElementById('brief-contact').value.trim();
    const type = document.getElementById('brief-type').value;
    const msg = document.getElementById('brief-msg').value.trim();

    if (!name || !contact || !msg) {
      showToast('Mohon lengkapi nama, kontak, dan cerita singkatnya dulu ya!');
      return;
    }

    lastBriefText = `Halo ${siteConfig.brandName}! Saya ${name} (${contact}). Tertarik diskusi proyek: ${type}. Detail singkat: ${msg}`;
    const copied = await copyText(lastBriefText);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim...';
    }

    let sentToNetlify = false;
    try {
      const formData = new URLSearchParams({
        'form-name': siteConfig.netlifyFormName,
        'bot-field': '',
        name,
        contact,
        project_type: type,
        message: msg,
      });
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
      sentToNetlify = res.ok && !window.location.hostname.includes('127.0.0.1') && window.location.hostname !== 'localhost';
    } catch {
      sentToNetlify = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Kirim & Siapkan Brief →';
      }
    }

    const subject = encodeURIComponent(`Brief Proyek: ${type} — ${name}`);
    const body = encodeURIComponent(lastBriefText);
    if (mailLink) {
      mailLink.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }
    const waLink = document.getElementById('brief-wa-link');
    if (waLink && siteConfig.whatsappNumber) {
      const waDigits = siteConfig.whatsappNumber.replace(/\D/g, '');
      waLink.href = `https://wa.me/${waDigits}?text=${body}`;
    }

    if (successText) {
      successText.textContent = sentToNetlify
        ? '✅ Brief terkirim ke inbox & sudah disalin ke clipboard! Kamu juga bisa langsung lanjut lewat DM IG atau Email.'
        : copied
          ? '✅ Brief siap & sudah disalin ke clipboard! Tinggal tempel di DM IG atau kirim lewat Email.'
          : '✅ Brief siap! Silakan lanjut kirim lewat tombol DM IG atau Email di bawah.';
    }
    if (successBox) {
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    showToast(
      sentToNetlify
        ? 'Brief terkirim & disalin! Siap follow-up.'
        : copied
          ? `Brief disalin! Siap kirim ke IG ${siteConfig.instagramHandle} atau Email.`
          : `Brief siap dikirim ke IG ${siteConfig.instagramHandle} atau ${siteConfig.email}.`
    );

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
    { threshold: 0.01, rootMargin: '0px 0px 100px 0px' }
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
