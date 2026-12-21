import './style.css';

function formatRp(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

function cupSvg(primary, accent, label = '') {
  return `
    <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="110" cy="68" r="52" fill="${accent}" opacity="0.22"/>
      <rect x="80" y="28" width="60" height="78" rx="14" fill="${primary}" stroke="#2c1a12" stroke-width="3.5"/>
      <rect x="74" y="20" width="72" height="14" rx="7" fill="#fffaf3" stroke="#2c1a12" stroke-width="3.5"/>
      <rect x="106" y="4" width="8" height="20" rx="3" fill="${accent}" stroke="#2c1a12" stroke-width="2.5" transform="rotate(8 106 4)"/>
      <circle cx="110" cy="66" r="14" fill="#fffaf3" opacity="0.92"/>
      <text x="110" y="70" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#2c1a12" text-anchor="middle">${label}</text>
      <rect x="88" y="88" width="44" height="8" rx="4" fill="#ffffff" opacity="0.45"/>
    </svg>
  `;
}

function pastrySvg(color, dotColor) {
  return `
    <svg viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="110" cy="68" r="52" fill="${color}" opacity="0.2"/>
      <ellipse cx="110" cy="96" rx="64" ry="12" fill="#fffaf3" stroke="#2c1a12" stroke-width="3"/>
      <path d="M58 84c0-26 24-44 52-44s52 18 52 44c0 8-8 14-18 14H76c-10 0-18-6-18-14z" fill="${color}" stroke="#2c1a12" stroke-width="3.5"/>
      <path d="M84 54c4 12 4 22 0 34M110 46c4 14 4 26 0 42M136 54c-4 12-4 22 0 34" stroke="#2c1a12" stroke-width="2.5" opacity="0.45" stroke-linecap="round"/>
      <circle cx="96" cy="64" r="4" fill="${dotColor}"/>
      <circle cx="122" cy="70" r="4.5" fill="${dotColor}"/>
      <circle cx="108" cy="80" r="3.5" fill="${dotColor}"/>
    </svg>
  `;
}

const MENU_ITEMS = [
  {
    id: 'es-kopi-senja',
    name: 'Es Kopi Susu Senja',
    category: 'Kopi',
    price: 22000,
    desc: 'Espresso house blend, susu segar creamy, dan gula aren organik.',
    art: cupSvg('#7c5234', '#e9a83a', 'KS'),
  },
  {
    id: 'americano-citrus',
    name: 'Iced Americano Yuzu',
    category: 'Kopi',
    price: 20000,
    desc: 'Kopi hitam segar dengan sentuhan perasan yuzu dingin.',
    art: cupSvg('#3f2618', '#fbbf24', 'AY'),
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Oat Latte',
    category: 'Kopi',
    price: 28000,
    desc: 'Paduan oat milk gurih, espresso ganda, dan sirup karamel.',
    art: cupSvg('#b07d4f', '#d95d39', 'CO'),
  },
  {
    id: 'matcha-oat',
    name: 'Matcha Cream Latte',
    category: 'Non-Kopi',
    price: 26000,
    desc: 'Matcha Jepang lembut dengan lapisan foam susu manis tipis.',
    art: cupSvg('#3f6a54', '#a7f3d0', 'MT'),
  },
  {
    id: 'coklat-panggang',
    name: 'Dark Choco Hazelnut',
    category: 'Non-Kopi',
    price: 25000,
    desc: 'Cokelat pekat premium dengan aroma kacang hazelnut panggang.',
    art: cupSvg('#523225', '#d95d39', 'CH'),
  },
  {
    id: 'berry-spark',
    name: 'Berry Sunset Fizz',
    category: 'Non-Kopi',
    price: 23000,
    desc: 'Soda stroberi segar, daun mint, dan potongan lemon manis.',
    art: cupSvg('#d95d39', '#fde68a', 'BS'),
  },
  {
    id: 'croissant-butter',
    name: 'Croissant Butter',
    category: 'Camilan',
    price: 24000,
    desc: 'Renya berlapis di luar, lembut wangi mentega di dalam.',
    art: pastrySvg('#e9a83a', '#fff3c4'),
  },
  {
    id: 'banana-bread',
    name: 'Banana Choco Cake',
    category: 'Camilan',
    price: 19000,
    desc: 'Kue pisang panggang hangat dengan taburan choco chips.',
    art: pastrySvg('#b57c4c', '#3b2416'),
  },
];

const CATEGORIES = ['Semua', 'Kopi', 'Non-Kopi', 'Camilan'];

let activeFilter = 'Semua';
const cart = new Map(); // id -> qty

function renderHeroArt() {
  return `
    <svg viewBox="0 0 420 330" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Es Kopi Susu Senja">
      <circle cx="210" cy="175" r="126" fill="#d95d39" opacity="0.16"/>
      <circle cx="290" cy="88" r="38" fill="#e9a83a" opacity="0.72"/>
      <!-- Gelas besar -->
      <path d="M138 112h144l-18 172a20 20 0 0 1-20 18h-68a20 20 0 0 1-20-18l-18-172z" fill="#7c5234" stroke="#2c1a12" stroke-width="5"/>
      <!-- Lapisan susu -->
      <path d="M148 168h124l-12 114a12 12 0 0 1-12 10h-76a12 12 0 0 1-12-10l-12-114z" fill="#f3d5b5"/>
      <path d="M148 168c26 22 52-18 76 12s32-12 48-12" stroke="#5b341c" stroke-width="10" stroke-linecap="round"/>
      <!-- Tutup & sedotan -->
      <rect x="124" y="92" width="172" height="26" rx="13" fill="#fff8f0" stroke="#2c1a12" stroke-width="5"/>
      <rect x="218" y="34" width="16" height="72" rx="6" fill="#3f6a54" stroke="#2c1a12" stroke-width="4" transform="rotate(11 218 34)"/>
      <!-- Es batu -->
      <rect x="166" y="130" width="28" height="24" rx="6" fill="#ffffff" opacity="0.65" transform="rotate(-10 166 130)"/>
      <rect x="216" y="132" width="26" height="22" rx="6" fill="#ffffff" opacity="0.65" transform="rotate(12 216 132)"/>
      <!-- Badge -->
      <rect x="28" y="246" width="142" height="44" rx="14" fill="#ffffff" stroke="#2c1a12" stroke-width="3.5"/>
      <text x="99" y="266" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#d95d39" text-anchor="middle">BEST SELLER</text>
      <text x="99" y="281" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#2c1a12" text-anchor="middle">Kopi Susu Senja</text>
    </svg>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <header class="ks-nav">
      <div class="container ks-nav-inner">
        <div class="ks-left">
          <a href="/" class="back-pill">← Titik Koma ;</a>
          <a href="#top" class="ks-brand serif">Kopi Senja<span class="ks-brand-dot">.</span></a>
        </div>
        <ul class="ks-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#promo">Promo</a></li>
          <li><a href="#lokasi">Lokasi</a></li>
        </ul>
        <button type="button" id="open-cart-btn" class="cart-trigger">
          🛒 Keranjang <span id="cart-count" class="cart-count">0</span>
        </button>
      </div>
    </header>

    <main id="top">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hours-pill">☀️ Buka Setiap Hari • 08.00 – 22.00 WIB</div>
            <h1>Seduhan hangat untuk <span>sore yang santai</span>.</h1>
            <p class="hero-sub">
              Kopi susu gula aren, matcha creamy, dan pastry fresh dari oven. Pesan cepat dari HP, tinggal ambil di bar
              atau salin format pesanan langsung ke admin.
            </p>
            <div class="hero-cta">
              <a href="#menu" class="btn btn-terra">Lihat Menu ↓</a>
              <a href="#promo" class="btn btn-light">Promo Hari Ini</a>
            </div>
            <div class="hero-badges">
              <span>🫘 Biji Kopi Lokal</span>
              <span>🥛 Tersedia Oat Milk</span>
              <span>📶 Wi-Fi Kencang</span>
            </div>
          </div>
          <div class="hero-art-card">${renderHeroArt()}</div>
        </div>
      </section>

      <section id="menu" class="section">
        <div class="container">
          <div class="sec-head">
            <div>
              <span class="sec-kicker">Katalog Pilihan</span>
              <h2>Menu Kopi Senja</h2>
            </div>
            <div id="filter-pills" class="filter-pills">
              ${CATEGORIES.map(
                (c) => `<button type="button" class="pill-btn${c === activeFilter ? ' active' : ''}" data-cat="${c}">${c}</button>`
              ).join('')}
            </div>
          </div>
          <div id="menu-grid" class="menu-grid"></div>
        </div>
      </section>

      <section id="promo" class="section">
        <div class="container">
          <div class="sec-head">
            <div>
              <span class="sec-kicker">Hemat Bareng</span>
              <h2>Promo Bundling Minggu Ini</h2>
            </div>
          </div>
          <div class="promo-grid">
            <div class="promo-card p1">
              <span class="promo-tag">PAGI PRODUKTIF</span>
              <h3>Kopi Susu Senja + Croissant</h3>
              <p>Cocok buat teman kerja atau kuliah pagi sebelum jam 11.00 WIB.</p>
              <div class="promo-price">Rp 39.000 <s>Rp 46.000</s></div>
              <button type="button" class="btn btn-terra btn-sm" data-add-bundle="es-kopi-senja,croissant-butter" style="width:fit-content;margin-top:6px">
                + Tambah Paket
              </button>
            </div>
            <div class="promo-card p2">
              <span class="promo-tag">SORE BERDUA</span>
              <h3>2× Minuman Non-Kopi + Banana Cake</h3>
              <p>Matcha Cream Latte, Dark Choco Hazelnut, dan sepotong kue pisang hangat.</p>
              <div class="promo-price">Rp 59.000 <s>Rp 70.000</s></div>
              <button type="button" class="btn btn-sage btn-sm" data-add-bundle="matcha-oat,coklat-panggang,banana-bread" style="width:fit-content;margin-top:6px">
                + Tambah Paket
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="lokasi" class="section">
        <div class="container info-grid">
          <div class="info-card">
            <span class="sec-kicker">Kata Pelanggan</span>
            <h2>Favorit Warga Lokal</h2>
            <div class="review-list">
              <div class="review-item">
                “Kopi Susu Senjanya pas banget manisnya, nggak enek. Enak juga buat nongkrong sore.”
                <div class="review-author">— Rina, Mahasiswa</div>
              </div>
              <div class="review-item">
                “Order lewat web tinggal klik-klik terus salin format pesanan, super praktis!”
                <div class="review-author">— Dimas, Desainer Freelance</div>
              </div>
            </div>
          </div>
          <div class="info-card">
            <span class="sec-kicker">Kunjungi Kami</span>
            <h2>Alamat &amp; Jam Buka</h2>
            <p style="margin-top:12px;color:var(--muted);font-size:14px">
              <strong>Jl. Melati No. 27, Bandung</strong><br />
              Senin – Minggu: 08.00 – 22.00 WIB<br />
              Instagram: <strong>@kopisenja.demo</strong>
            </p>
            <p style="margin-top:14px;font-size:12.5px;padding:10px 12px;border-radius:10px;background:var(--cream);border:2px dashed var(--border)">
              💡 <strong>Catatan Demo:</strong> Ini adalah proyek demo portofolio dari <strong>Titik Koma Project (;)</strong>. Nama, menu, alamat, dan tombol order dapat dikustomisasi sesuai usahamu.
            </p>
          </div>
        </div>
      </section>
    </main>

    <footer class="ks-footer">
      <div class="container ks-footer-inner">
        <span>© ${new Date().getFullYear()} Kopi Senja (Demo)</span>
        <a href="/"><strong>Dibuat oleh Titik Koma Project (;)</strong> ↗</a>
      </div>
    </footer>

    <div id="cart-backdrop" class="drawer-backdrop" aria-hidden="true">
      <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Keranjang Pesanan">
        <div class="drawer-head">
          <h3 class="serif">Keranjang Pesanan</h3>
          <button type="button" id="close-cart-btn" class="drawer-close" aria-label="Tutup">✕</button>
        </div>
        <div id="cart-items" class="cart-items"></div>
        <div class="cart-footer">
          <input id="cust-name" class="cart-note" type="text" placeholder="Nama pemesan (opsional)" />
          <input id="cust-note" class="cart-note" type="text" placeholder="Catatan: less sugar / es sedikit..." />
          <div class="cart-total-row">
            <span>Total</span>
            <span id="cart-total">Rp 0</span>
          </div>
          <button type="button" id="copy-order-btn" class="btn btn-terra">Salin Format Pesanan</button>
          <button type="button" id="clear-cart-btn" class="btn btn-light btn-sm">Kosongkan Keranjang</button>
        </div>
      </aside>
    </div>

    <div id="toast" role="status" aria-live="polite"></div>
  `;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2500);
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const filtered =
    activeFilter === 'Semua'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeFilter);

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div class="menu-art">${item.art}</div>
        <div class="menu-body">
          <span class="menu-cat">${item.category}</span>
          <h3>${item.name}</h3>
          <p class="menu-desc">${item.desc}</p>
          <div class="menu-foot">
            <span class="menu-price">${formatRp(item.price)}</span>
            <button type="button" class="btn btn-terra btn-sm" data-add="${item.id}">+ Tambah</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderCart() {
  let totalQty = 0;
  let totalPrice = 0;
  const rows = [];

  for (const [id, qty] of cart.entries()) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item || qty <= 0) continue;
    totalQty += qty;
    totalPrice += item.price * qty;
    rows.push(`
      <div class="cart-row">
        <div>
          <div class="cart-row-name">${item.name}</div>
          <div class="cart-row-sub">${formatRp(item.price)} × ${qty} = ${formatRp(item.price * qty)}</div>
        </div>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" data-qty-dec="${id}">−</button>
          <strong>${qty}</strong>
          <button type="button" class="qty-btn" data-qty-inc="${id}">+</button>
        </div>
      </div>
    `);
  }

  document.getElementById('cart-count').textContent = String(totalQty);
  document.getElementById('cart-total').textContent = formatRp(totalPrice);
  document.getElementById('cart-items').innerHTML =
    rows.length > 0
      ? rows.join('')
      : '<div class="cart-empty">Keranjang masih kosong.<br/>Yuk pilih kopi atau camilan favoritmu!</div>';
}

function addItem(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (item) showToast(`+ ${item.name} masuk keranjang!`);
}

function bindEvents() {
  const backdrop = document.getElementById('cart-backdrop');

  document.getElementById('open-cart-btn').addEventListener('click', () => {
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  });

  document.getElementById('close-cart-btn').addEventListener('click', () => {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
  });

  document.getElementById('filter-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeFilter = btn.dataset.cat;
    document.querySelectorAll('#filter-pills .pill-btn').forEach((p) => {
      p.classList.toggle('active', p === btn);
    });
    renderMenu();
  });

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      addItem(addBtn.dataset.add);
      return;
    }
    const bundleBtn = e.target.closest('[data-add-bundle]');
    if (bundleBtn) {
      const ids = bundleBtn.dataset.addBundle.split(',');
      ids.forEach((id) => cart.set(id, (cart.get(id) || 0) + 1));
      renderCart();
      showToast('Paket promo ditambahkan ke keranjang!');
      return;
    }
    const incBtn = e.target.closest('[data-qty-inc]');
    if (incBtn) {
      const id = incBtn.dataset.qtyInc;
      cart.set(id, (cart.get(id) || 0) + 1);
      renderCart();
      return;
    }
    const decBtn = e.target.closest('[data-qty-dec]');
    if (decBtn) {
      const id = decBtn.dataset.qtyDec;
      const next = (cart.get(id) || 0) - 1;
      if (next <= 0) cart.delete(id);
      else cart.set(id, next);
      renderCart();
    }
  });

  document.getElementById('clear-cart-btn').addEventListener('click', () => {
    cart.clear();
    renderCart();
    showToast('Keranjang dikosongkan');
  });

  document.getElementById('copy-order-btn').addEventListener('click', async () => {
    if (cart.size === 0) {
      showToast('Pilih minimal 1 menu dulu ya!');
      return;
    }
    const name = document.getElementById('cust-name').value.trim() || 'Pelanggan';
    const note = document.getElementById('cust-note').value.trim();
    let total = 0;
    const lines = [`Halo Kopi Senja! Pesanan atas nama ${name}:`];
    for (const [id, qty] of cart.entries()) {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) continue;
      total += item.price * qty;
      lines.push(`- ${item.name} ×${qty} (${formatRp(item.price * qty)})`);
    }
    lines.push(`Total: ${formatRp(total)}`);
    if (note) lines.push(`Catatan: ${note}`);

    try {
      await navigator.clipboard?.writeText(lines.join('\n'));
      showToast('Format pesanan disalin! Siap dikirim ke admin.');
    } catch {
      showToast('Pesanan siap! (Izin clipboard diblokir browser)');
    }
  });
}

renderApp();
renderMenu();
renderCart();
bindEvents();
