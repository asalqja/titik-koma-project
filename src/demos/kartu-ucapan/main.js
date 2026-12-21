import './style.css';

const DEMO_PIN = '1234';
const START_DATE_ISO = '2025-12-05T00:00:00';

const state = {
  recipient: 'Naya',
  sender: 'Raka',
  pinUnlocked: false,
  giftOpened: false,
  isPlaying: false,
  trackIndex: 0,
  elapsedSec: 0,
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const FLOWER_DATA = [
  { emoji: '🌹', x: 34, y: 28, text: '🌹 "Terima kasih sudah bikin hari-hari sederhana terasa jauh lebih hangat."' },
  { emoji: '🌸', x: 96, y: 8, text: '🌸 "Semoga senyummu selalu punya banyak alasan untuk mekar setiap hari."' },
  { emoji: '🌻', x: 158, y: 28, text: '🌻 "Semoga tahun barumu secerah bunga matahari yang selalu menghadap cahaya."' },
  { emoji: '🌷', x: 64, y: 74, text: '🌷 "Langkah kecil yang kamu ambil hari ini sedang membentuk masa depan terbaikmu."' },
  { emoji: '🪻', x: 130, y: 74, text: '🪻 "Kalau lagi lelah, istirahat sebentar ya — kamu pantas mendapat ketenangan."' },
];

const MEMORIES = [
  {
    id: 'senja-pantai',
    title: 'Senja di Tepi Pantai',
    date: 'Momen Pertama',
    svg: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="55%" stop-color="#fb7185"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient></defs>
      <rect width="320" height="240" fill="url(#g1)"/>
      <circle cx="160" cy="118" r="42" fill="#fef08a" opacity="0.95"/>
      <rect y="140" width="320" height="55" fill="#7c2d12" opacity="0.35"/>
      <path d="M0 155 Q80 145 160 155 T320 155 L320 240 L0 240 Z" fill="#1e1b4b"/>
      <ellipse cx="160" cy="166" rx="54" ry="5" fill="#fde68a" opacity="0.65"/>
      <ellipse cx="160" cy="182" rx="34" ry="4" fill="#fde68a" opacity="0.45"/>
      <path d="M0 202 Q100 184 200 198 T320 190 L320 240 L0 240 Z" fill="#3f271e"/>
    </svg>`,
  },
  {
    id: 'kopi-sore',
    title: 'Ngopi Sore Santai',
    date: 'Obrolan Panjang',
    svg: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" fill="#f3e2cf"/>
      <circle cx="255" cy="54" r="46" fill="#e2b07e" opacity="0.45"/>
      <rect y="168" width="320" height="72" fill="#9c6644"/>
      <ellipse cx="118" cy="168" rx="46" ry="10" fill="#7f5539" opacity="0.4"/>
      <rect x="82" y="106" width="72" height="62" rx="14" fill="#fffaf3" stroke="#3c251d" stroke-width="4"/>
      <path d="M154 120h14a12 12 0 0 1 0 24h-14" fill="none" stroke="#3c251d" stroke-width="4"/>
      <ellipse cx="118" cy="110" rx="32" ry="7" fill="#6f4518"/>
      <path d="M106 94c0-10 8-10 8-20M128 92c0-10 8-10 8-20" stroke="#b08968" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="212" cy="156" r="24" fill="#d97757" stroke="#3c251d" stroke-width="3.5"/>
      <path d="M188 156h48" stroke="#fef3c7" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'malam-bintang',
    title: 'Piknik di Bawah Bintang',
    date: 'Malam Tenang',
    svg: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs>
      <rect width="320" height="240" fill="url(#g3)"/>
      <circle cx="240" cy="58" r="24" fill="#fef3c7"/>
      <circle cx="249" cy="52" r="20" fill="#182046"/>
      <circle cx="52" cy="40" r="2.5" fill="#fff"/><circle cx="110" cy="64" r="2" fill="#fde68a"/><circle cx="180" cy="36" r="2.5" fill="#fff"/><circle cx="84" cy="110" r="1.8" fill="#fff"/><circle cx="290" cy="108" r="2" fill="#fde68a"/><circle cx="145" cy="96" r="2.2" fill="#fff"/>
      <path d="M0 176 Q90 132 180 170 T320 156 L320 240 L0 240 Z" fill="#1e1b2e"/>
      <path d="M126 178 L160 128 L194 178 Z" fill="#e2b07e"/>
      <path d="M160 128 L172 178 L148 178 Z" fill="#f59e0b" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'kue-ulang-tahun',
    title: 'Tiup Lilin Harapan',
    date: 'Hari Spesial',
    svg: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" fill="#3a2326"/>
      <circle cx="160" cy="106" r="76" fill="#f48fb1" opacity="0.16"/>
      <rect x="86" y="138" width="148" height="58" rx="14" fill="#f9e6d8" stroke="#e2b07e" stroke-width="3"/>
      <path d="M86 154 Q110 172 132 154 T184 154 T234 154" fill="none" stroke="#f48fb1" stroke-width="10" stroke-linecap="round"/>
      <rect x="122" y="96" width="12" height="42" rx="4" fill="#fb7185"/>
      <rect x="154" y="88" width="12" height="50" rx="4" fill="#e2b07e"/>
      <rect x="186" y="96" width="12" height="42" rx="4" fill="#93c5fd"/>
      <ellipse cx="128" cy="85" rx="6" ry="10" fill="#fde047"/>
      <ellipse cx="160" cy="77" rx="6" ry="10" fill="#fde047"/>
      <ellipse cx="192" cy="85" rx="6" ry="10" fill="#fde047"/>
      <rect x="64" y="196" width="192" height="12" rx="6" fill="#e2b07e"/>
    </svg>`,
  },
  {
    id: 'jalan-hujan',
    title: 'Sore Setelah Hujan',
    date: 'Langkah Bareng',
    svg: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#64748b"/></linearGradient></defs>
      <rect width="320" height="240" fill="url(#g5)"/>
      <path d="M90 130 A70 62 0 0 1 230 130 Z" fill="#e11d48"/>
      <path d="M160 130 L160 198 Q160 212 146 212" fill="none" stroke="#fef3c7" stroke-width="6" stroke-linecap="round"/>
      <line x1="56" y1="30" x2="48" y2="62" stroke="#cbd5e1" stroke-width="2" opacity="0.6"/>
      <line x1="108" y1="18" x2="100" y2="48" stroke="#cbd5e1" stroke-width="2" opacity="0.6"/>
      <line x1="252" y1="38" x2="244" y2="70" stroke="#cbd5e1" stroke-width="2" opacity="0.6"/>
      <line x1="286" y1="90" x2="278" y2="122" stroke="#cbd5e1" stroke-width="2" opacity="0.6"/>
      <rect y="198" width="320" height="42" fill="#1e293b"/>
      <ellipse cx="160" cy="218" rx="70" ry="6" fill="#fda4af" opacity="0.35"/>
    </svg>`,
  },
  {
    id: 'buket-bunga',
    title: 'Bunga Favorit Kamu',
    date: 'Hadiah Kecil',
    svg: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" fill="#2a1d1b"/>
      <polygon points="104,110 216,110 182,212 138,212" fill="#d4a373"/>
      <circle cx="128" cy="96" r="24" fill="#fb7185"/>
      <circle cx="160" cy="78" r="26" fill="#fef08a"/>
      <circle cx="194" cy="96" r="24" fill="#c084fc"/>
      <circle cx="160" cy="112" r="20" fill="#f9a8d4"/>
      <circle cx="160" cy="78" r="9" fill="#d97706"/>
      <rect x="138" y="162" width="44" height="10" rx="5" fill="#e11d48"/>
    </svg>`,
  },
];

// Gentle original Web Audio music-box loops (100% self-contained, zero CORS/copyright issues)
const TRACKS = [
  {
    title: 'Senja di Beranda',
    mood: 'Music Box • Hangat',
    durationSec: 24,
    stepMs: 500,
    notes: [
      523.25, 659.25, 783.99, 659.25, 440.0, 523.25, 659.25, 523.25,
      349.23, 440.0, 523.25, 440.0, 392.0, 493.88, 587.33, 493.88,
      523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 523.25,
    ],
  },
  {
    title: 'Lilin & Harapan',
    mood: 'Music Box • Lembut',
    durationSec: 24,
    stepMs: 500,
    notes: [
      392.0, 392.0, 440.0, 392.0, 523.25, 493.88, 0, 392.0,
      392.0, 440.0, 392.0, 587.33, 523.25, 0, 392.0, 783.99,
      659.25, 523.25, 493.88, 440.0, 698.46, 659.25, 523.25, 587.33,
    ],
  },
  {
    title: 'Bintang Kecil',
    mood: 'Music Box • Tenang',
    durationSec: 24,
    stepMs: 500,
    notes: [
      523.25, 523.25, 783.99, 783.99, 880.0, 880.0, 783.99, 0,
      698.46, 698.46, 659.25, 659.25, 587.33, 587.33, 523.25, 0,
      783.99, 783.99, 698.46, 698.46, 659.25, 659.25, 587.33, 0,
    ],
  },
];

let audioCtx = null;
let musicTimer = null;

function ensureAudioCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextCls = window.AudioContext || window.webkitAudioContext;
    if (AudioContextCls) audioCtx = new AudioContextCls();
  }
  if (audioCtx?.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playMusicBoxNote(freq) {
  if (!audioCtx || !freq) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.76);
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div id="petals-container" aria-hidden="true"></div>

    <header class="demo-topbar">
      <div class="topbar-inner">
        <div class="topbar-left">
          <a href="/" class="back-pill">← Titik Koma ;</a>
          <span class="brand-word">KadoLoka<span>.</span></span>
        </div>
        <div class="topbar-actions">
          <button type="button" id="open-customizer-btn" class="btn-outline-warm">✏️ Ganti Nama</button>
          <a href="/#kontak" class="btn-solid-warm">Pesan Kartu Custom →</a>
        </div>
      </div>
    </header>

    <button type="button" id="floating-music-btn" class="music-btn" title="Putar / Jeda Musik" aria-label="Putar atau jeda musik">🔇</button>

    <!-- PIN Screen -->
    <div id="pin-screen" class="overlay-screen" role="dialog" aria-modal="true" aria-label="Layar kunci PIN kartu ucapan">
      <div id="pin-box" class="pin-box">
        <div class="pin-avatar" aria-hidden="true">🎁</div>
        <div class="pin-kicker">Demo Kartu Ucapan Digital</div>
        <h2>Ada Kejutan Kecil Buat <span data-recipient>${escapeHtml(state.recipient)}</span></h2>
        <p class="pin-sub">Masukkan PIN untuk membuka amplop &amp; kejutan di dalamnya.</p>
        <div class="pin-hint-pill">PIN Demo: <strong>${DEMO_PIN}</strong></div>
        <input id="pin-input" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••" aria-label="Masukkan PIN" />
        <div id="pin-error" class="pin-error" role="alert"></div>
        <div class="pin-actions">
          <button type="button" id="fill-pin-btn" class="btn-outline-warm">Isi PIN Demo</button>
          <button type="button" id="unlock-pin-btn" class="btn-solid-warm">Buka →</button>
        </div>
      </div>
    </div>

    <!-- Gift Box Overlay -->
    <div id="gift-overlay" class="overlay-screen is-hidden" role="dialog" aria-modal="true" aria-label="Animasi kotak kado">
      <div id="gift-stage" class="gift-stage">
        <div class="gift-hint">Ketuk kotak kado untuk membuka 🎁</div>
        <button type="button" id="gift-box-btn" class="gift-container" aria-label="Buka kotak kado">
          <span class="gift-bow-top">🎀</span>
          <span class="gift-box-lid"></span>
          <span class="gift-box-body"></span>
        </button>

        <div class="letter-paper">
          <h3>🎂 Your Special Day 🎂</h3>
          <h1>HAPPY BIRTHDAY<br /><span data-recipient-upper>${escapeHtml(state.recipient.toUpperCase())}</span></h1>
          <p>"Semoga di usia baru ini hari-harimu selalu dipenuhi kesehatan, tawa hangat, dan doa baik yang satu per satu terwujud ✨"</p>
          <button type="button" id="enter-main-btn" class="btn-letter-continue">Lihat Kejutan Lainnya ✨</button>
        </div>
      </div>
    </div>

    <!-- Main Celebration View -->
    <main id="main-content">
      <section class="hero-banner">
        <p class="title-sub">— A Little Digital Gift —</p>
        <h1>Selamat Ulang Tahun, <span data-recipient>${escapeHtml(state.recipient)}</span> ✨</h1>
        <p>Contoh kartu ucapan digital interaktif karya <strong>Titik Koma Project (;)</strong> — bisa dikustomisasi nama, foto asli, warna tema, dan pesan sesuai momenmu.</p>
      </section>

      <div class="top-duo">
        <!-- Digital Bouquet -->
        <section class="glass-card bouquet-card">
          <h2 class="card-heading">Buket Bunga Digital</h2>
          <p class="card-subtitle">Sentuh tiap bunga untuk membaca pesan kecilnya</p>
          <div class="bouquet-wrapper">
            <div class="wrap-back"></div>
            <div class="wrap-middle"></div>
            <div id="flower-crown-container" class="flower-crown-container"></div>
            <div class="wrap-front-left"></div>
            <div class="wrap-front-right"></div>
            <div class="bouquet-ribbon">🎀</div>
          </div>
          <div id="bouquet-text-display" class="bouquet-text-box">
            Klik salah satu bunga di atas untuk membuka pesannya 💐
          </div>
        </section>

        <!-- Letter + Live Counter -->
        <div class="letter-column">
          <section class="glass-card letter-card">
            <h2 class="card-heading">Sepucuk Surat Untukmu</h2>
            <p class="card-subtitle">Pesan personal yang hangat &amp; mudah dibaca di HP</p>
            <p class="letter-salutation">Untuk <span data-recipient>${escapeHtml(state.recipient)}</span> tersayang,</p>
            <div class="letter-body">
              <p>Selamat bertambah usia! Semoga di lembaran baru ini kamu selalu diberi kesehatan, langkah yang ringan, dan dikelilingi orang-orang yang tulus mendukungmu.</p>
              <p>Terima kasih sudah menjadi pribadi yang hangat dan membawa banyak cerita baik. Kalau suatu hari terasa berat, jangan lupa istirahat sebentar dan hargai sejauh apa kamu sudah melangkah.</p>
              <p>Tetaplah bersinar dengan caramu sendiri — semoga semua mimpi kecil maupun besar yang kamu simpan diam-diam segera menemukan jalannya. 🤍</p>
            </div>
            <div class="letter-sign">Dengan hangat,<br /><strong data-sender>${escapeHtml(state.sender)}</strong></div>
          </section>

          <section class="glass-card counter-card">
            <div class="counter-kicker">TIME TOGETHER 🤎</div>
            <div id="love-timer" class="counter-value">Menghitung hari...</div>
          </section>
        </div>
      </div>

      <!-- Photo Memories -->
      <section class="showcase-section">
        <div class="section-header-center">
          <p class="title-sub">— A Collection of Memories —</p>
          <h2 class="card-heading" style="font-size: 1.55rem">Galeri Kenangan Polaroid 📸</h2>
          <p class="card-subtitle" style="margin-bottom: 0">Klik kartu foto untuk memperbesar (dalam versi klien bisa diisi foto aslimu)</p>
        </div>
        <div id="gallery-grid" class="gallery-grid">
          ${MEMORIES.map(
            (m) => `
            <button type="button" class="polaroid-card" data-memory-id="${escapeHtml(m.id)}">
              <div class="polaroid-art">${m.svg}</div>
              <div class="polaroid-caption">${escapeHtml(m.title)}</div>
              <div class="polaroid-date">${escapeHtml(m.date)}</div>
            </button>
          `
          ).join('')}
        </div>
      </section>

      <!-- Playlist & Final Secret Message -->
      <div class="bottom-duo">
        <section class="glass-card playlist-card">
          <p class="title-sub">— Our Songs —</p>
          <h2 class="card-heading" style="margin-bottom: 2px">Vinyl Music Box 🎵</h2>
          <p class="card-subtitle">Audio kotak musik orisinal (tanpa perlu koneksi eksternal)</p>

          <div id="vinyl-disc" class="vinyl-container">
            <div class="vinyl-center"></div>
          </div>

          <div id="current-title" class="player-title">${escapeHtml(TRACKS[0].title)}</div>
          <div id="current-artist" class="player-artist">${escapeHtml(TRACKS[0].mood)}</div>

          <div class="progress-wrap">
            <input type="range" id="progress-seek" class="progress-seek" min="0" max="100" value="0" aria-label="Posisi lagu" />
            <div class="time-stamps">
              <span id="time-current">0:00</span>
              <span id="time-duration">${formatTime(TRACKS[0].durationSec)}</span>
            </div>
          </div>

          <div class="player-controls">
            <button type="button" id="prev-track-btn" class="control-btn" aria-label="Lagu sebelumnya">⏮</button>
            <button type="button" id="play-pause-btn" class="control-btn play-pause-btn" aria-label="Putar atau jeda">▶</button>
            <button type="button" id="next-track-btn" class="control-btn" aria-label="Lagu berikutnya">⏭</button>
          </div>

          <div id="playlist-list" class="playlist-list">
            ${TRACKS.map(
              (t, idx) => `
              <button type="button" class="playlist-item${idx === 0 ? ' active' : ''}" data-track-idx="${idx}">
                <span class="track-left">
                  <span>🎵</span>
                  <span>
                    <div class="track-title">${escapeHtml(t.title)}</div>
                    <div class="track-mood">${escapeHtml(t.mood)}</div>
                  </span>
                </span>
                <span class="track-dur">${formatTime(t.durationSec)}</span>
              </button>
            `
            ).join('')}
          </div>
        </section>

        <section class="glass-card final-card">
          <p class="title-sub">— One Last Thing —</p>
          <button type="button" id="final-trigger-btn" class="final-trigger-btn">
            <span class="final-trigger-icon">💌</span>
            <span class="final-trigger-title">Buka Pesan Terakhir</span>
            <span class="final-trigger-sub">Ketuk amplop rahasia untuk kejutan penutup</span>
          </button>

          <div class="order-cta-box">
            Mau bikin kartu ucapan seperti ini untuk <strong>ulang tahun, anniversary, wisuda, atau ucapan terima kasih</strong>?
            Nama, foto, warna, PIN &amp; musik bisa disesuaikan 100%!
          </div>
          <a href="/#kontak" class="btn-solid-warm" style="width: 100%">Pesan Versi Custom via Titik Koma →</a>
        </section>
      </div>
    </main>

    <footer class="demo-footer">
      Demo <strong>KadoLoka</strong> — dibuat oleh <a href="/">Titik Koma Project (;)</a> • Nama &amp; ilustrasi hanya contoh demo.
    </footer>

    <!-- Photo Lightbox Modal -->
    <div id="image-modal" class="modal-backdrop" aria-hidden="true">
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-caption">
        <button type="button" id="close-image-modal" class="modal-close-btn" aria-label="Tutup">&times;</button>
        <div id="modal-art-frame" class="modal-art-frame"></div>
        <h3 id="modal-caption" class="card-heading"></h3>
        <p id="modal-date" class="card-subtitle" style="margin-bottom: 0"></p>
      </div>
    </div>

    <!-- Final Secret Message Modal -->
    <div id="final-modal" class="modal-backdrop" aria-hidden="true">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Pesan penutup">
        <button type="button" id="close-final-modal" class="modal-close-btn" aria-label="Tutup">&times;</button>
        <div style="font-size: 40px; margin-bottom: 6px">💖</div>
        <h3 class="card-heading">Pesan Kecil Terakhir</h3>
        <div class="final-msg-body">
          <p><span data-recipient>${escapeHtml(state.recipient)}</span>, ingat ya kalau kamu capek atau butuh tempat bercerita, selalu ada ruang hangat untukmu.</p>
          <p style="margin-top: 10px">Semoga perjalanan baru ke depan dipenuhi keberanian, kesehatan, dan kebahagiaan yang nggak ada habisnya. Selamat merayakan hari spesialmu! 🤍</p>
        </div>
        <div class="final-msg-sign">— <span data-sender>${escapeHtml(state.sender)}</span></div>
      </div>
    </div>

    <!-- Live Name Customizer Modal -->
    <div id="customizer-modal" class="modal-backdrop" aria-hidden="true">
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Ubah nama demo">
        <button type="button" id="close-customizer-modal" class="modal-close-btn" aria-label="Tutup">&times;</button>
        <h3 class="card-heading">Coba Ganti Nama</h3>
        <p class="card-subtitle">Pratinjau langsung bagaimana kartu terlihat dengan nama pilihanmu!</p>
        <form id="customizer-form" class="customizer-form">
          <div>
            <label for="cust-recipient">Nama Penerima</label>
            <input id="cust-recipient" type="text" maxlength="24" value="${escapeHtml(state.recipient)}" required />
          </div>
          <div>
            <label for="cust-sender">Nama Pengirim</label>
            <input id="cust-sender" type="text" maxlength="24" value="${escapeHtml(state.sender)}" required />
          </div>
          <button type="submit" class="btn-solid-warm" style="width: 100%; margin-top: 4px">Terapkan ke Kartu ✨</button>
        </form>
      </div>
    </div>
  `;
}

function updateNamesInDom() {
  document.querySelectorAll('[data-recipient]').forEach((el) => {
    el.textContent = state.recipient;
  });
  document.querySelectorAll('[data-recipient-upper]').forEach((el) => {
    el.textContent = state.recipient.toUpperCase();
  });
  document.querySelectorAll('[data-sender]').forEach((el) => {
    el.textContent = state.sender;
  });
}

function spawnBurst(emoji, originX, originY) {
  for (let i = 0; i < 16; i++) {
    const el = document.createElement('div');
    el.className = 'burst-particle';
    el.textContent = emoji;
    el.style.left = `${originX ?? window.innerWidth / 2}px`;
    el.style.top = `${originY ?? window.innerHeight / 2}px`;
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 190;
    el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }
}

function initPetals() {
  const container = document.getElementById('petals-container');
  const symbols = ['🌸', '🌷', '✨', '🤎'];
  const addPetal = () => {
    if (!container || container.childElementCount > 22) return;
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    const duration = 7 + Math.random() * 5;
    el.style.left = `${Math.random() * 98}vw`;
    el.style.fontSize = `${14 + Math.random() * 12}px`;
    el.style.setProperty('--wind', `${-45 + Math.random() * 90}px`);
    el.style.animationDuration = `${duration}s`;
    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  };
  addPetal();
  setInterval(addPetal, 650);
}

function initLoveTimer() {
  const timerEl = document.getElementById('love-timer');
  const start = new Date(START_DATE_ISO);
  const tick = () => {
    if (!timerEl) return;
    const diff = Date.now() - start.getTime();
    if (diff < 0) {
      timerEl.textContent = 'Menuju hari bahagia ✨';
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff / 3600000) % 24);
    const mins = Math.floor((diff / 60000) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    timerEl.textContent = `${days} Hari ${hours} Jam ${mins} Menit ${secs} Detik 🤎`;
  };
  tick();
  setInterval(tick, 1000);
}

function initBouquet() {
  const crown = document.getElementById('flower-crown-container');
  const display = document.getElementById('bouquet-text-display');
  if (!crown || !display) return;
  crown.innerHTML = '';

  FLOWER_DATA.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'flower-emoji-btn';
    btn.textContent = item.emoji;
    btn.style.left = `${item.x}px`;
    btn.style.top = `${item.y}px`;
    btn.setAttribute('aria-label', `Baca pesan bunga ${item.emoji}`);
    btn.addEventListener('click', (e) => {
      crown.querySelectorAll('.flower-emoji-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      display.textContent = item.text;
      spawnBurst(item.emoji, e.clientX, e.clientY);
    });
    crown.appendChild(btn);
  });
}

function initMusicPlayer() {
  const titleEl = document.getElementById('current-title');
  const artistEl = document.getElementById('current-artist');
  const durEl = document.getElementById('time-duration');
  const curEl = document.getElementById('time-current');
  const seekEl = document.getElementById('progress-seek');
  const vinylEl = document.getElementById('vinyl-disc');
  const playBtn = document.getElementById('play-pause-btn');
  const floatBtn = document.getElementById('floating-music-btn');
  const listEl = document.getElementById('playlist-list');

  const syncUi = () => {
    const track = TRACKS[state.trackIndex];
    titleEl.textContent = track.title;
    artistEl.textContent = track.mood;
    durEl.textContent = formatTime(track.durationSec);
    curEl.textContent = formatTime(state.elapsedSec);
    seekEl.value = String((state.elapsedSec / track.durationSec) * 100);
    vinylEl.classList.toggle('playing', state.isPlaying);
    playBtn.textContent = state.isPlaying ? '⏸' : '▶';
    floatBtn.textContent = state.isPlaying ? '🎵' : '🔇';
    listEl.querySelectorAll('.playlist-item').forEach((item, idx) => {
      item.classList.toggle('active', idx === state.trackIndex);
    });
  };

  const stopLoop = () => {
    clearInterval(musicTimer);
    musicTimer = null;
  };

  const startLoop = () => {
    stopLoop();
    ensureAudioCtx();
    state.isPlaying = true;
    const track = TRACKS[state.trackIndex];
    const step = () => {
      const idx = Math.floor((state.elapsedSec * 1000) / track.stepMs) % track.notes.length;
      playMusicBoxNote(track.notes[idx]);
      state.elapsedSec += track.stepMs / 1000;
      if (state.elapsedSec >= track.durationSec) {
        state.elapsedSec = 0;
        state.trackIndex = (state.trackIndex + 1) % TRACKS.length;
      }
      syncUi();
    };
    step();
    musicTimer = setInterval(step, track.stepMs);
    syncUi();
  };

  const pause = () => {
    stopLoop();
    state.isPlaying = false;
    syncUi();
  };

  const toggle = () => {
    if (state.isPlaying) pause();
    else startLoop();
  };

  const selectTrack = (idx) => {
    state.trackIndex = (idx + TRACKS.length) % TRACKS.length;
    state.elapsedSec = 0;
    startLoop();
  };

  playBtn.addEventListener('click', toggle);
  floatBtn.addEventListener('click', toggle);
  document.getElementById('prev-track-btn').addEventListener('click', () => selectTrack(state.trackIndex - 1));
  document.getElementById('next-track-btn').addEventListener('click', () => selectTrack(state.trackIndex + 1));
  listEl.addEventListener('click', (e) => {
    const item = e.target.closest('[data-track-idx]');
    if (item) selectTrack(Number(item.dataset.trackIdx));
  });
  seekEl.addEventListener('input', () => {
    const track = TRACKS[state.trackIndex];
    state.elapsedSec = (Number(seekEl.value) / 100) * track.durationSec;
    curEl.textContent = formatTime(state.elapsedSec);
  });

  syncUi();
  return { play: startLoop, pause };
}

function initModals() {
  const imageModal = document.getElementById('image-modal');
  const modalArt = document.getElementById('modal-art-frame');
  const modalCaption = document.getElementById('modal-caption');
  const modalDate = document.getElementById('modal-date');
  const finalModal = document.getElementById('final-modal');
  const customModal = document.getElementById('customizer-modal');

  const closeAll = () => {
    [imageModal, finalModal, customModal].forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
  };

  document.getElementById('gallery-grid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-memory-id]');
    if (!card) return;
    const mem = MEMORIES.find((m) => m.id === card.dataset.memoryId);
    if (!mem) return;
    modalArt.innerHTML = mem.svg;
    modalCaption.textContent = mem.title;
    modalDate.textContent = mem.date;
    imageModal.classList.add('open');
    imageModal.setAttribute('aria-hidden', 'false');
  });

  document.getElementById('final-trigger-btn').addEventListener('click', () => {
    finalModal.classList.add('open');
    finalModal.setAttribute('aria-hidden', 'false');
    spawnBurst('💖', window.innerWidth / 2, window.innerHeight / 2);
  });

  document.getElementById('open-customizer-btn').addEventListener('click', () => {
    document.getElementById('cust-recipient').value = state.recipient;
    document.getElementById('cust-sender').value = state.sender;
    customModal.classList.add('open');
    customModal.setAttribute('aria-hidden', 'false');
  });

  document.getElementById('customizer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rec = document.getElementById('cust-recipient').value.trim();
    const sen = document.getElementById('cust-sender').value.trim();
    if (rec) state.recipient = rec;
    if (sen) state.sender = sen;
    updateNamesInDom();
    closeAll();
  });

  document.getElementById('close-image-modal').addEventListener('click', closeAll);
  document.getElementById('close-final-modal').addEventListener('click', closeAll);
  document.getElementById('close-customizer-modal').addEventListener('click', closeAll);

  [imageModal, finalModal, customModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeAll();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function initUnlockFlow(player) {
  const pinScreen = document.getElementById('pin-screen');
  const pinBox = document.getElementById('pin-box');
  const pinInput = document.getElementById('pin-input');
  const pinError = document.getElementById('pin-error');
  const giftOverlay = document.getElementById('gift-overlay');
  const giftStage = document.getElementById('gift-stage');
  const giftBoxBtn = document.getElementById('gift-box-btn');

  const unlock = () => {
    const val = pinInput.value.trim();
    if (val === DEMO_PIN) {
      pinError.textContent = '';
      state.pinUnlocked = true;
      pinScreen.classList.add('is-hidden');
      giftOverlay.classList.remove('is-hidden');
      spawnBurst('✨', window.innerWidth / 2, window.innerHeight / 2);
      player.play();
    } else {
      pinError.textContent = `PIN belum tepat — coba ketik "${DEMO_PIN}" ya.`;
      pinBox.classList.remove('shake');
      void pinBox.offsetWidth;
      pinBox.classList.add('shake');
    }
  };

  document.getElementById('fill-pin-btn').addEventListener('click', () => {
    pinInput.value = DEMO_PIN;
    pinError.textContent = '';
    pinInput.focus();
  });

  document.getElementById('unlock-pin-btn').addEventListener('click', unlock);
  pinInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') unlock();
  });

  giftBoxBtn.addEventListener('click', () => {
    if (state.giftOpened) return;
    state.giftOpened = true;
    giftBoxBtn.classList.add('open');
    giftStage.classList.add('is-opened');
    spawnBurst('🎁', window.innerWidth / 2, window.innerHeight / 2);
  });

  document.getElementById('enter-main-btn').addEventListener('click', () => {
    giftOverlay.classList.add('is-hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

renderApp();
initPetals();
initLoveTimer();
initBouquet();
const player = initMusicPlayer();
initModals();
initUnlockFlow(player);
