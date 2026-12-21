import './style.css';

const WISH_STORAGE_KEY = 'rayain:wishes:v1';

const OCCASIONS = {
  ultah: {
    key: 'ultah',
    label: 'Ulang Tahun',
    emoji: '🎂',
    badge: 'Spesial Ulang Tahun',
    themeClass: 'theme-ultah',
    headline: 'Selamat Ulang Tahun',
    coverTitle: 'Ada Kartu Seru!',
    defaultMsg:
      'Semoga di usia baru ini hari-harimu selalu penuh tawa, kesehatan prima, ide-ide keren, dan semua rencana baik yang lagi kamu perjuangkan lancar tercapai! 🎉',
    cakeTitle: 'Tiup 5 Lilin Virtual',
    cakeHint: 'Klik tiap lilin atau tombol tiup untuk membuka doa spesial!',
    wishUnlocked: 'Yay! Semua lilin padam — semoga semua doa baikmu terkabul ✨',
    artSvg: `<svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="190" fill="#fff1f5"/>
      <circle cx="44" cy="40" r="22" fill="#ffb703" stroke="#171923" stroke-width="3"/>
      <circle cx="218" cy="46" r="18" fill="#38bdf8" stroke="#171923" stroke-width="3"/>
      <rect x="74" y="92" width="112" height="62" rx="14" fill="#ff5c8a" stroke="#171923" stroke-width="3.5"/>
      <rect x="88" y="64" width="84" height="36" rx="10" fill="#ffb703" stroke="#171923" stroke-width="3.5"/>
      <path d="M88 76 Q104 90 120 76 T152 76 T172 76" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <rect x="124" y="34" width="12" height="30" rx="3" fill="#ffffff" stroke="#171923" stroke-width="3"/>
      <ellipse cx="130" cy="24" rx="7" ry="11" fill="#fde047" stroke="#c2410c" stroke-width="2.5"/>
      <rect x="58" y="154" width="144" height="12" rx="6" fill="#ffffff" stroke="#171923" stroke-width="3"/>
    </svg>`,
  },
  wisuda: {
    key: 'wisuda',
    label: 'Wisuda',
    emoji: '🎓',
    badge: 'Selamat Wisuda',
    themeClass: 'theme-wisuda',
    headline: 'Selamat Wisuda',
    coverTitle: 'Babak Baru Dimulai!',
    defaultMsg:
      'Semua begadang, revisi, dan kerja kerasmu akhirnya terbayar lunas! Selamat merayakan gelar baru dan semoga langkah karier berikutnya penuh berkah serta peluang terbaik. 🎓',
    cakeTitle: 'Rayakan 5 Pencapaian',
    cakeHint: 'Padamkan lilin selebrasi untuk membuka ucapan kelulusan!',
    wishUnlocked: 'Keren banget! Semoga karier & masa depanmu melesat tinggi 🚀',
    artSvg: `<svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="190" fill="#eef2ff"/>
      <circle cx="54" cy="48" r="24" fill="#10b981" stroke="#171923" stroke-width="3"/>
      <circle cx="212" cy="140" r="20" fill="#f59e0b" stroke="#171923" stroke-width="3"/>
      <polygon points="130,44 218,80 130,116 42,80" fill="#1e293b" stroke="#171923" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="82" y="102" width="96" height="40" rx="10" fill="#6366f1" stroke="#171923" stroke-width="3.5"/>
      <path d="M218 80 L218 126" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="218" cy="130" r="7" fill="#f59e0b" stroke="#171923" stroke-width="2.5"/>
      <rect x="88" y="148" width="84" height="18" rx="9" fill="#fef3c7" stroke="#171923" stroke-width="3"/>
    </svg>`,
  },
  apresiasi: {
    key: 'apresiasi',
    label: 'Apresiasi',
    emoji: '🌟',
    badge: 'Kartu Terima Kasih',
    themeClass: 'theme-apresiasi',
    headline: 'Terima Kasih Banyak',
    coverTitle: 'Kamu Keren Banget!',
    defaultMsg:
      'Terima kasih sudah selalu hadir, membantu dengan tulus, dan menebarkan energi positif di sekitar. Semoga kebaikan yang kamu beri kembali berlipat ganda! 🌟',
    cakeTitle: '5 Lilin Energi Positif',
    cakeHint: 'Tiup semua lilin apresiasi untuk membuka pesan bonus!',
    wishUnlocked: 'Makasih banyak! Jangan pernah ragu sama hebatnya dirimu ⭐',
    artSvg: `<svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="190" fill="#ecfdf5"/>
      <circle cx="206" cy="48" r="24" fill="#fb923c" stroke="#171923" stroke-width="3"/>
      <circle cx="52" cy="144" r="18" fill="#a855f7" stroke="#171923" stroke-width="3"/>
      <polygon points="130,28 150,76 202,80 162,114 174,164 130,138 86,164 98,114 58,80 110,76" fill="#fb923c" stroke="#171923" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="130" cy="100" r="22" fill="#fef08a" stroke="#171923" stroke-width="3"/>
      <path d="M120 100l7 7 14-14" fill="none" stroke="#171923" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
};

const COUPONS = [
  { id: 'c1', emoji: '☕', title: 'Traktir Kopi / Es Krim', sub: 'Berlaku kapan saja di kafe favoritmu.' },
  { id: 'c2', emoji: '🍜', title: 'Bebas Pilih Makan', sub: '1× makan enak pilihan kamu, no debat.' },
  { id: 'c3', emoji: '🎬', title: 'Movie / Hangout Night', sub: 'Nonton bareng atau jalan santai weekend.' },
  { id: 'c4', emoji: '🎁', title: 'Hadiah Kejutan Spesial', sub: 'Tukar kapan saja saat kita ketemu!' },
];

const DEFAULT_WISHES = [
  { sticker: '🎈', msg: 'Semoga tahun ini penuh cerita seru dan rezeki lancar!', author: 'Rafi' },
  { sticker: '⭐', msg: 'Jangan lupa istirahat di tengah sibuknya aktivitas ya!', author: 'Nisa' },
  { sticker: '🍰', msg: 'Sukses terus buat semua project & impian ke depannya!', author: 'Bima' },
];

const STICKERS = ['🎈', '⭐', '🍰', '🎁', '🌟'];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readQueryDefaults() {
  const params = new URLSearchParams(window.location.search);
  const event = params.get('event');
  const occKey = OCCASIONS[event] ? event : 'ultah';
  const to = (params.get('to') || '').trim().slice(0, 28) || 'Dina';
  const from = (params.get('from') || '').trim().slice(0, 28) || 'Tim Sahabat';
  return { occKey, to, from };
}

function loadWishes() {
  try {
    const raw = localStorage.getItem(WISH_STORAGE_KEY);
    if (!raw) return [...DEFAULT_WISHES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_WISHES];
  } catch {
    return [...DEFAULT_WISHES];
  }
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Abaikan jika storage penuh / diblokir
  }
}

const initParams = readQueryDefaults();
const state = {
  occasion: initParams.occKey,
  recipient: initParams.to,
  sender: initParams.from,
  customMessage: '',
  cardOpen: false,
  candlesOut: [false, false, false, false, false],
  claimedCoupons: new Set(),
  wishes: loadWishes(),
  selectedSticker: STICKERS[0],
  soundEnabled: true,
};

let audioCtx = null;
function ensureAudio() {
  if (!state.soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx?.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playPop(freq = 520) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.45, now + 0.09);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

function playChime() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    const now = ctx.currentTime + i * 0.08;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.075, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  });
}

function playBlow() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * 0.25);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 650;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.14, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start();
}

// Smooth canvas confetti engine
let confettiParticles = [];
let confettiRaf = null;
function launchConfetti(count = 70) {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#ff5c8a', '#ffb703', '#38bdf8', '#10b981', '#a855f7', '#fb923c'];

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.22 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 13,
      vy: -6 - Math.random() * 8,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      color: colors[i % colors.length],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.3,
      life: 1,
    });
  }

  if (confettiRaf) return;
  const frame = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles = confettiParticles.filter((p) => p.y < canvas.height + 24 && p.life > 0.02);
    confettiParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 0.008;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiRaf = null;
    }
  };
  confettiRaf = requestAnimationFrame(frame);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2600);
}

function activeOcc() {
  return OCCASIONS[state.occasion] || OCCASIONS.ultah;
}

function applyTheme() {
  document.body.classList.remove('theme-ultah', 'theme-wisuda', 'theme-apresiasi');
  document.body.classList.add(activeOcc().themeClass);
}

function renderNotes() {
  const grid = document.getElementById('notes-grid');
  if (!grid) return;
  grid.innerHTML = state.wishes
    .map(
      (w) => `
      <article class="sticky-note">
        <span class="note-sticker" aria-hidden="true">${escapeHtml(w.sticker)}</span>
        <p class="note-msg">"${escapeHtml(w.msg)}"</p>
        <div class="note-author">— ${escapeHtml(w.author)}</div>
      </article>
    `
    )
    .join('');
}

function updateDynamicContent() {
  const occ = activeOcc();
  applyTheme();

  document.querySelectorAll('.occ-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.occ === occ.key);
  });

  document.getElementById('hero-badge').textContent = `${occ.emoji} ${occ.badge}`;
  document.getElementById('hero-title').innerHTML = `${escapeHtml(occ.headline)}, <span class="hl">${escapeHtml(state.recipient)}</span>!`;
  document.getElementById('cover-badge').textContent = occ.badge;
  document.getElementById('cover-icon').textContent = occ.emoji;
  document.getElementById('cover-title').textContent = occ.coverTitle;
  document.getElementById('cover-to').textContent = `Untuk: ${state.recipient}`;
  document.getElementById('inside-art').innerHTML = occ.artSvg;
  document.getElementById('inside-salute').textContent = `${occ.headline}, ${state.recipient}! ${occ.emoji}`;
  document.getElementById('inside-msg').textContent = state.customMessage || occ.defaultMsg;
  document.getElementById('inside-from').textContent = `— Dari ${state.sender}`;
  document.getElementById('cake-heading').textContent = occ.cakeTitle;
  document.getElementById('cake-desc').textContent = occ.cakeHint;

  const foldCard = document.getElementById('fold-card');
  foldCard.classList.toggle('is-open', state.cardOpen);
  document.getElementById('toggle-card-btn').textContent = state.cardOpen ? 'Tutup Sampul' : 'Buka Kartu 🎉';

  const candleBtns = document.querySelectorAll('.candle-btn');
  candleBtns.forEach((btn, idx) => {
    btn.classList.toggle('is-out', state.candlesOut[idx]);
  });
  const litCount = state.candlesOut.filter((x) => !x).length;
  const cakeStatus = document.getElementById('cake-status');
  cakeStatus.classList.toggle('all-blown', litCount === 0);
  cakeStatus.textContent = litCount === 0 ? occ.wishUnlocked : `🔥 ${litCount} lilin masih menyala`;

  const claimedCount = state.claimedCoupons.size;
  document.getElementById('coupon-counter').textContent = `${claimedCount} / ${COUPONS.length} kupon diklaim`;
  document.querySelectorAll('.coupon-card').forEach((card) => {
    const claimed = state.claimedCoupons.has(card.dataset.couponId);
    card.classList.toggle('claimed', claimed);
    card.querySelector('.coupon-cta').textContent = claimed ? 'Batalkan klaim' : 'Klik untuk klaim →';
  });

  document.getElementById('sound-toggle').textContent = state.soundEnabled ? '🔊' : '🔇';
}

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <canvas id="confetti-canvas" aria-hidden="true"></canvas>

    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-left">
          <a href="/" class="btn btn-white btn-sm">← Titik Koma ;</a>
          <span class="brand-rayain">Rayain<span>!</span></span>
        </div>

        <div class="occasion-pills" role="tablist" aria-label="Pilih tema acara">
          ${Object.values(OCCASIONS)
            .map(
              (o) =>
                `<button type="button" class="occ-pill" data-occ="${o.key}">${o.emoji} ${escapeHtml(o.label)}</button>`
            )
            .join('')}
        </div>

        <div class="topbar-actions">
          <button type="button" id="sound-toggle" class="icon-btn" title="Aktifkan / Matikan Efek Suara" aria-label="Efek suara">🔊</button>
          <button type="button" id="open-customizer-btn" class="btn btn-amber btn-sm">✏️ Kustomisasi</button>
          <a href="/#kontak" class="btn btn-primary btn-sm">Pesan Custom →</a>
        </div>
      </div>
    </header>

    <main class="container">
      <div class="hero-strip">
        <div>
          <span id="hero-badge" class="kicker-pill"></span>
          <h1 id="hero-title"></h1>
          <p class="hero-sub">
            Demo kartu ucapan interaktif orisinal dari <strong>Titik Koma Project (;)</strong> — buka kartu lipat, tiup lilin virtual, klaim kupon hadiah, dan tempel ucapan!
          </p>
        </div>
        <button type="button" id="hero-confetti-btn" class="btn btn-sky">🎊 Lempar Konfeti</button>
      </div>

      <section class="top-grid">
        <!-- Interactive Folding Card -->
        <div class="panel-card">
          <span class="panel-kicker">Kartu Lipat Interaktif</span>
          <h2>Buka &amp; Rayakan</h2>
          <p class="panel-desc">Satu kartu bisa diganti untuk ulang tahun, wisuda, atau ucapan terima kasih.</p>

          <div id="fold-card" class="fold-card">
            <div class="fold-cover">
              <span id="cover-badge" class="cover-badge"></span>
              <div id="cover-icon" class="cover-icon"></div>
              <div id="cover-title" class="cover-title"></div>
              <div id="cover-to" class="cover-to"></div>
              <button type="button" id="cover-open-btn" class="btn btn-white">Buka Kartu 🎉</button>
            </div>
            <div class="fold-inside">
              <div class="inside-spread">
                <div id="inside-art" class="inside-art"></div>
                <div>
                  <div id="inside-salute" class="inside-salute"></div>
                  <p id="inside-msg" class="inside-msg"></p>
                  <div id="inside-from" class="inside-from"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="card-controls">
            <button type="button" id="toggle-card-btn" class="btn btn-primary btn-sm">Buka Kartu 🎉</button>
            <button type="button" id="card-confetti-btn" class="btn btn-amber btn-sm">🎊 Konfeti!</button>
            <button type="button" id="copy-preview-link-btn" class="btn btn-white btn-sm">🔗 Salin Link Pratinjau</button>
          </div>
        </div>

        <!-- Interactive Candles Cake -->
        <div class="panel-card">
          <span class="panel-kicker">Mini Game Seru</span>
          <h2 id="cake-heading"></h2>
          <p id="cake-desc" class="panel-desc"></p>

          <div class="cake-stage">
            <div id="cake-status" class="cake-status-pill"></div>
            <div class="cake-wrap">
              <div class="candles-row" aria-label="Lima lilin virtual">
                ${[0, 1, 2, 3, 4]
                  .map(
                    (i) => `
                  <button type="button" class="candle-btn" data-candle-idx="${i}" aria-label="Tiup lilin ${i + 1}">
                    <span class="smoke" aria-hidden="true">💨</span>
                    <span class="flame" aria-hidden="true"></span>
                    <span class="candle-stick" aria-hidden="true"></span>
                  </button>
                `
                  )
                  .join('')}
              </div>
              <div class="cake-tier-top"><div class="cake-icing"></div></div>
              <div class="cake-tier-bottom">
                <span class="cake-dot"></span>
                <span class="cake-dot"></span>
                <span class="cake-dot"></span>
                <span class="cake-dot"></span>
                <span class="cake-dot"></span>
              </div>
              <div class="cake-plate"></div>
            </div>
          </div>

          <div class="card-controls">
            <button type="button" id="blow-all-btn" class="btn btn-primary btn-sm">💨 Tiup Semua Lilin!</button>
            <button type="button" id="relight-btn" class="btn btn-white btn-sm">🔥 Nyalakan Ulang</button>
          </div>
        </div>
      </section>

      <!-- Coupons -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <span class="panel-kicker">Bonus Kejutan</span>
            <h2>4 Kupon Hadiah Interaktif</h2>
          </div>
          <span id="coupon-counter" class="counter-pill">0 / 4 kupon diklaim</span>
        </div>
        <div class="coupons-grid">
          ${COUPONS.map(
            (c) => `
            <button type="button" class="coupon-card" data-coupon-id="${c.id}">
              <span class="coupon-stamp">DIKLAIM ✓</span>
              <span class="coupon-emoji" aria-hidden="true">${c.emoji}</span>
              <span class="coupon-title">${escapeHtml(c.title)}</span>
              <span class="coupon-sub">${escapeHtml(c.sub)}</span>
              <span class="coupon-cta">Klik untuk klaim →</span>
            </button>
          `
          ).join('')}
        </div>
      </section>

      <!-- Wish Wall -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <span class="panel-kicker">Papan Ucapan</span>
            <h2>Tempel Doa &amp; Stiker</h2>
          </div>
        </div>

        <div class="wish-layout">
          <div id="notes-grid" class="notes-grid"></div>

          <form id="wish-form" class="panel-card wish-form">
            <h3>Tulis Ucapan Baru</h3>
            <div class="field">
              <label for="wish-author">Namamu</label>
              <input id="wish-author" type="text" maxlength="22" placeholder="Contoh: Sinta" required />
            </div>
            <div class="field">
              <label for="wish-msg">Pesan Singkat</label>
              <textarea id="wish-msg" maxlength="140" placeholder="Tulis doa atau ucapan singkat..." required></textarea>
            </div>
            <div class="field">
              <label>Pilih Stiker</label>
              <div id="sticker-row" class="sticker-row">
                ${STICKERS.map(
                  (st, i) =>
                    `<button type="button" class="sticker-btn${i === 0 ? ' active' : ''}" data-sticker="${st}">${st}</button>`
                ).join('')}
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">📌 Tempel ke Papan</button>
          </form>
        </div>
      </section>
    </main>

    <footer class="demo-footer">
      Demo <strong>Rayain!</strong> — karya orisinal <a href="/">Titik Koma Project (;)</a> • Semua nama &amp; pesan disimpan lokal di browser.
    </footer>

    <!-- Live Customizer Modal -->
    <div id="customizer-modal" class="modal-backdrop" aria-hidden="true">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="cust-title">
        <button type="button" id="close-customizer" class="modal-close" aria-label="Tutup">✕</button>
        <span class="panel-kicker">Mode Pratinjau</span>
        <h2 id="cust-title" style="margin-bottom: 12px">Kustomisasi Kartu</h2>
        <form id="customizer-form" class="wish-form">
          <div class="field">
            <label for="cust-occasion">Tema Acara</label>
            <select id="cust-occasion">
              <option value="ultah">🎂 Ulang Tahun</option>
              <option value="wisuda">🎓 Wisuda</option>
              <option value="apresiasi">🌟 Apresiasi / Terima Kasih</option>
            </select>
          </div>
          <div class="field">
            <label for="cust-recipient">Nama Penerima</label>
            <input id="cust-recipient" type="text" maxlength="28" required />
          </div>
          <div class="field">
            <label for="cust-sender">Nama Pengirim</label>
            <input id="cust-sender" type="text" maxlength="28" required />
          </div>
          <div class="field">
            <label for="cust-msg">Pesan Kustom (opsional)</label>
            <textarea id="cust-msg" maxlength="260" placeholder="Kosongkan untuk pakai pesan bawaan tema..."></textarea>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px">
            <button type="submit" class="btn btn-primary btn-sm" style="flex: 1">Terapkan ✨</button>
            <button type="button" id="modal-copy-link" class="btn btn-amber btn-sm">🔗 Salin Link</button>
          </div>
        </form>
      </div>
    </div>

    <div id="toast" role="status" aria-live="polite"></div>
  `;
}

function buildShareUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set('event', state.occasion);
  url.searchParams.set('to', state.recipient);
  url.searchParams.set('from', state.sender);
  return url.toString();
}

async function copyShareLink() {
  const shareUrl = buildShareUrl();
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Link pratinjau kartu berhasil disalin! 🔗');
      return;
    }
  } catch {
    // Fallback below
  }
  showToast(`Link siap: ?event=${state.occasion}&to=${state.recipient}`);
}

function initInteractions() {
  const openCard = () => {
    state.cardOpen = true;
    updateDynamicContent();
    playChime();
    launchConfetti(80);
  };

  document.getElementById('cover-open-btn').addEventListener('click', openCard);
  document.getElementById('toggle-card-btn').addEventListener('click', () => {
    if (state.cardOpen) {
      state.cardOpen = false;
      updateDynamicContent();
      playPop(380);
    } else {
      openCard();
    }
  });

  document.getElementById('hero-confetti-btn').addEventListener('click', () => {
    launchConfetti(90);
    playChime();
  });
  document.getElementById('card-confetti-btn').addEventListener('click', () => {
    launchConfetti(75);
    playPop(620);
  });

  document.getElementById('sound-toggle').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    updateDynamicContent();
    showToast(state.soundEnabled ? 'Efek suara aktif 🔊' : 'Efek suara dimatikan 🔇');
  });

  document.querySelectorAll('.occ-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.occasion = btn.dataset.occ;
      updateDynamicContent();
      playPop(540);
      showToast(`Tema diganti ke ${activeOcc().label}`);
    });
  });

  const checkAllCandlesOut = () => {
    if (state.candlesOut.every(Boolean)) {
      launchConfetti(110);
      playChime();
      showToast(activeOcc().wishUnlocked);
    }
  };

  document.querySelectorAll('.candle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.candleIdx);
      state.candlesOut[idx] = !state.candlesOut[idx];
      if (state.candlesOut[idx]) playBlow();
      else playPop(660);
      updateDynamicContent();
      checkAllCandlesOut();
    });
  });

  document.getElementById('blow-all-btn').addEventListener('click', () => {
    state.candlesOut = [true, true, true, true, true];
    playBlow();
    updateDynamicContent();
    launchConfetti(120);
    playChime();
    showToast(activeOcc().wishUnlocked);
  });

  document.getElementById('relight-btn').addEventListener('click', () => {
    state.candlesOut = [false, false, false, false, false];
    playPop(600);
    updateDynamicContent();
  });

  document.querySelectorAll('.coupon-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.couponId;
      if (state.claimedCoupons.has(id)) {
        state.claimedCoupons.delete(id);
        playPop(380);
      } else {
        state.claimedCoupons.add(id);
        playPop(700);
        launchConfetti(32);
      }
      updateDynamicContent();
    });
  });

  document.getElementById('sticker-row').addEventListener('click', (e) => {
    const btn = e.target.closest('.sticker-btn');
    if (!btn) return;
    state.selectedSticker = btn.dataset.sticker;
    document.querySelectorAll('.sticker-btn').forEach((b) => b.classList.toggle('active', b === btn));
  });

  document.getElementById('wish-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('wish-author').value.trim();
    const msg = document.getElementById('wish-msg').value.trim();
    if (!author || !msg) return;
    state.wishes.unshift({ sticker: state.selectedSticker, msg, author });
    saveWishes(state.wishes);
    renderNotes();
    e.target.reset();
    playChime();
    launchConfetti(45);
    showToast('Ucapan berhasil ditempel ke papan! 📌');
  });

  document.getElementById('copy-preview-link-btn').addEventListener('click', copyShareLink);
  document.getElementById('modal-copy-link').addEventListener('click', copyShareLink);

  const modal = document.getElementById('customizer-modal');
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.getElementById('open-customizer-btn').addEventListener('click', () => {
    document.getElementById('cust-occasion').value = state.occasion;
    document.getElementById('cust-recipient').value = state.recipient;
    document.getElementById('cust-sender').value = state.sender;
    document.getElementById('cust-msg').value = state.customMessage;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });

  document.getElementById('close-customizer').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  document.getElementById('customizer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.occasion = document.getElementById('cust-occasion').value;
    state.recipient = document.getElementById('cust-recipient').value.trim() || 'Dina';
    state.sender = document.getElementById('cust-sender').value.trim() || 'Tim Sahabat';
    state.customMessage = document.getElementById('cust-msg').value.trim();
    updateDynamicContent();
    closeModal();
    launchConfetti(45);
    playChime();
    showToast('Kartu berhasil dikustomisasi! ✨');
  });
}

renderApp();
renderNotes();
updateDynamicContent();
initInteractions();
