import { siteConfig } from './siteConfig.js';

const voxelArtwork = `
<svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi isometrik pulau voxel 3D">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect width="480" height="280" fill="url(#skyGrad)"/>
  <!-- Awan voxel -->
  <rect x="44" y="34" width="66" height="18" rx="4" fill="#ffffff" opacity="0.9"/>
  <rect x="58" y="22" width="38" height="14" rx="4" fill="#ffffff" opacity="0.95"/>
  <rect x="346" y="42" width="84" height="20" rx="4" fill="#ffffff" opacity="0.9"/>
  <rect x="368" y="28" width="44" height="16" rx="4" fill="#ffffff" opacity="0.95"/>
  <!-- Matahari -->
  <rect x="274" y="26" width="38" height="38" rx="8" fill="#ffb703"/>
  <rect x="282" y="34" width="22" height="22" rx="4" fill="#fef08a"/>

  <!-- Pulau isometrik (bawah tanah batu & tanah) -->
  <polygon points="240,248 92,174 92,140 240,214" fill="#7c5234"/>
  <polygon points="240,248 388,174 388,140 240,214" fill="#5e3c24"/>
  <polygon points="240,248 92,174 92,190 240,264" fill="#64748b"/>
  <polygon points="240,248 388,174 388,190 240,264" fill="#475569"/>
  <!-- Rumput permukaan -->
  <polygon points="240,214 92,140 240,66 388,140" fill="#5ea83a"/>
  <polygon points="240,214 92,140 92,152 240,226" fill="#4d8f2e"/>
  <polygon points="240,214 388,140 388,152 240,226" fill="#3f7825"/>

  <!-- Kolam air biru -->
  <polygon points="186,162 140,139 186,116 232,139" fill="#38bdf8"/>
  <polygon points="186,162 140,139 140,145 186,168" fill="#0284c7" opacity="0.6"/>
  <line x1="164" y1="138" x2="192" y2="138" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>

  <!-- Pohon voxel -->
  <polygon points="298,138 282,130 282,98 298,106" fill="#6c4729"/>
  <polygon points="298,138 314,130 314,98 298,106" fill="#4e311a"/>
  <polygon points="298,112 260,93 260,68 298,87" fill="#3d8c2a"/>
  <polygon points="298,112 336,93 336,68 298,87" fill="#2b6b1e"/>
  <polygon points="298,87 260,68 298,49 336,68" fill="#59b83e"/>

  <!-- Portal ungu Obsidian -->
  <polygon points="246,166 206,146 206,96 246,116" fill="#2d1e3e"/>
  <polygon points="240,157 212,143 212,106 240,120" fill="#a855f7"/>
  <polygon points="236,150 216,140 216,114 236,124" fill="#e879f9" opacity="0.78"/>
  <polygon points="246,116 206,96 218,90 258,110" fill="#4a2d6b"/>
  <polygon points="246,166 258,160 258,110 246,116" fill="#1d1428"/>

  <!-- Lentera kecil -->
  <polygon points="342,166 328,159 328,145 342,152" fill="#ffb703"/>
  <polygon points="342,166 356,159 356,145 342,152" fill="#f59e0b"/>
  <polygon points="342,152 328,145 342,138 356,145" fill="#fef08a"/>

  <!-- Badge sudut -->
  <rect x="16" y="232" width="118" height="32" rx="16" fill="#171923"/>
  <text x="75" y="253" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">Three.js • 144 FPS</text>
</svg>`;

const cafeArtwork = `
<svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi landing page kafe kopi modern">
  <rect width="480" height="280" fill="#ffe5e8"/>
  <circle cx="410" cy="60" r="64" fill="#ff5c6c" opacity="0.22"/>
  <circle cx="68" cy="230" r="72" fill="#ffb703" opacity="0.28"/>

  <!-- Mockup browser -->
  <rect x="44" y="28" width="392" height="224" rx="16" fill="#fffaf3" stroke="#171923" stroke-width="3.5"/>
  <rect x="44" y="28" width="392" height="34" rx="12" fill="#ff5c6c" stroke="#171923" stroke-width="3.5"/>
  <circle cx="66" cy="45" r="5" fill="#ffb703"/>
  <circle cx="84" cy="45" r="5" fill="#ffffff"/>
  <circle cx="102" cy="45" r="5" fill="#06b6a4"/>

  <!-- Konten kiri -->
  <rect x="68" y="84" width="136" height="18" rx="6" fill="#171923"/>
  <rect x="68" y="110" width="184" height="10" rx="5" fill="#ff5c6c" opacity="0.55"/>
  <rect x="68" y="128" width="150" height="10" rx="5" fill="#171923" opacity="0.22"/>
  <rect x="68" y="152" width="122" height="34" rx="17" fill="#06b6a4" stroke="#171923" stroke-width="2.5"/>
  <text x="129" y="174" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#ffffff" text-anchor="middle">Pesan via WA</text>

  <!-- Mini kartu menu -->
  <rect x="68" y="200" width="84" height="36" rx="8" fill="#fef3c7" stroke="#171923" stroke-width="2"/>
  <rect x="160" y="200" width="84" height="36" rx="8" fill="#dcfce7" stroke="#171923" stroke-width="2"/>
  <rect x="78" y="212" width="44" height="6" rx="3" fill="#171923"/>
  <rect x="78" y="223" width="28" height="5" rx="2.5" fill="#d97706"/>
  <rect x="170" y="212" width="44" height="6" rx="3" fill="#171923"/>
  <rect x="170" y="223" width="28" height="5" rx="2.5" fill="#059669"/>

  <!-- Ilustrasi cangkir kopi -->
  <rect x="292" y="102" width="112" height="114" rx="18" fill="#ffb703" stroke="#171923" stroke-width="3"/>
  <path d="M320 142h44v34a20 20 0 0 1-20 20h-4a20 20 0 0 1-20-20v-34z" fill="#fffaf3" stroke="#171923" stroke-width="3"/>
  <path d="M364 150h10a10 10 0 0 1 0 20h-10" stroke="#171923" stroke-width="3" fill="none"/>
  <path d="M332 132c0-8 8-8 8-14M348 132c0-8 8-8 8-14" stroke="#171923" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="342" cy="144" rx="19" ry="5" fill="#7c5234"/>
</svg>`;

const invoiceArtwork = `
<svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi aplikasi web generator invoice dan kalkulator HPP">
  <rect width="480" height="280" fill="#dffaf6"/>
  <circle cx="80" cy="52" r="56" fill="#06b6a4" opacity="0.22"/>
  <circle cx="420" cy="236" r="68" fill="#5b4bff" opacity="0.2"/>

  <!-- Kartu dashboard invoice -->
  <rect x="52" y="28" width="268" height="224" rx="16" fill="#ffffff" stroke="#171923" stroke-width="3.5"/>
  <rect x="74" y="50" width="90" height="16" rx="5" fill="#06b6a4"/>
  <rect x="242" y="50" width="56" height="16" rx="8" fill="#ffb703" stroke="#171923" stroke-width="2"/>

  <!-- Baris item -->
  <rect x="74" y="84" width="224" height="28" rx="8" fill="#f1f5f9"/>
  <rect x="86" y="94" width="94" height="8" rx="4" fill="#171923" opacity="0.65"/>
  <rect x="234" y="94" width="52" height="8" rx="4" fill="#06b6a4"/>

  <rect x="74" y="120" width="224" height="28" rx="8" fill="#f1f5f9"/>
  <rect x="86" y="130" width="112" height="8" rx="4" fill="#171923" opacity="0.65"/>
  <rect x="234" y="130" width="52" height="8" rx="4" fill="#5b4bff"/>

  <rect x="74" y="156" width="224" height="28" rx="8" fill="#f1f5f9"/>
  <rect x="86" y="166" width="76" height="8" rx="4" fill="#171923" opacity="0.65"/>
  <rect x="234" y="166" width="52" height="8" rx="4" fill="#ff5c6c"/>

  <!-- Total -->
  <rect x="74" y="198" width="224" height="34" rx="10" fill="#171923"/>
  <text x="90" y="220" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#e2e8f0">TOTAL</text>
  <text x="282" y="220" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#ffb703" text-anchor="end">Rp 450.000</text>

  <!-- Floating stat badge -->
  <rect x="292" y="68" width="142" height="122" rx="16" fill="#5b4bff" stroke="#171923" stroke-width="3.5"/>
  <text x="312" y="98" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#e0e7ff">Margin Untung</text>
  <text x="312" y="130" font-family="Space Grotesk, sans-serif" font-size="28" font-weight="700" fill="#ffb703">+38%</text>
  <rect x="312" y="148" width="102" height="24" rx="12" fill="#06b6a4" stroke="#171923" stroke-width="2"/>
  <text x="363" y="164" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#ffffff" text-anchor="middle">Export PDF</text>
</svg>`;

export const PROJECT_CATEGORIES = [
  { key: 'all', label: 'Semua' },
  { key: 'game', label: 'Game 3D' },
  { key: 'web', label: 'Web & UMKM' },
  { key: 'app', label: 'Web App' },
  { key: 'animasi', label: 'Video Animasi' },
];

export const projects = [
  {
    id: 'mini-voxel-game',
    title: 'Mini Voxel Game — Sandbox 3D',
    category: 'game',
    categoryLabel: 'Game 3D',
    status: 'Selesai • Demo Live',
    statusType: 'live',
    accent: '#5b4bff',
    briefOption: 'Game Mini / Web Interaktif 3D',
    summary:
      'Game voxel 3D mirip Minecraft di browser dengan dunia 64×64×24, Greedy Meshing, crafting 3×3, mode Survival, TNT, portal gua bawah tanah, cuaca dinamis, co-op lokal multi-tab, dan kontrol HP landscape.',
    artwork: voxelArtwork,
    tags: ['Three.js', 'Vite', 'Greedy Meshing', 'Web Audio', 'Mobile Ready'],
    highlights: [
      '21 blok kreatif dengan tekstur pixel-art prosedural Canvas (tanpa gambar eksternal) & Vertex Ambient Occlusion.',
      'Optimasi Greedy Meshing + shader tiling atlas kustom berjalan mulus hingga 140+ FPS.',
      'Meja Crafting 3×3 (12 resep), TNT ledakan berantai + Undo/Redo, Pintu Kayu buka-tutup, dan Obor berpendar.',
      'Siklus siang/malam, hujan/salju, hewan kubus hidup, gua & portal dimensi, minimap 2D, dan save/export JSON.',
      'Mode Kreatif & Survival (5 hati + stok blok) lengkap dengan dukungan HP miring (landscape) & Co-op lokal.',
    ],
    repoUrl: siteConfig.voxelRepoUrl,
    demoUrl: siteConfig.voxelDemoUrl,
  },
  {
    id: 'kopi-senja-umkm',
    title: 'Kopi Senja — Landing Page UMKM',
    category: 'web',
    categoryLabel: 'Web & UMKM',
    status: 'Selesai • Demo Live',
    statusType: 'live',
    accent: '#ff5c6c',
    briefOption: 'Landing Page UMKM / Portofolio',
    summary:
      'Landing page kafe & usaha lokal yang cerah, ringan, dan cepat dibuka di HP — lengkap dengan filter katalog menu, keranjang pesanan interaktif, promo bundling, dan salin format order.',
    artwork: cafeArtwork,
    tags: ['HTML5', 'CSS3', 'Responsif HP', 'Keranjang Interaktif'],
    highlights: [
      'Katalog 8 menu kafe lengkap dengan filter kategori (Semua, Kopi, Non-Kopi, Camilan).',
      'Keranjang pesanan interaktif dengan tombol tambah/kurang jumlah & hitung total Rupiah otomatis.',
      'Tombol Salin Format Pesanan rapi (siap ditempel ke DM Instagram / Email / WhatsApp klien).',
      'Desain hangat & responsif penuh dari desktop hingga layar HP 390px.',
    ],
    repoUrl: '',
    demoUrl: '/demos/kopi-senja/',
  },
  {
    id: 'notakilat-web-app',
    title: 'NotaKilat — Generator Invoice & HPP',
    category: 'app',
    categoryLabel: 'Web App',
    status: 'Selesai • Demo Live',
    statusType: 'live',
    accent: '#06b6a4',
    briefOption: 'Web App / Tool Bisnis Ringan',
    summary:
      'Aplikasi web ringan untuk freelancer dan pelaku UMKM: buat invoice profesional siap cetak PDF, simpan riwayat ke LocalStorage, dan hitung harga pokok produksi (HPP) + margin keuntungan.',
    artwork: invoiceArtwork,
    tags: ['JavaScript', 'Vite', 'Cetak PDF', 'Kalkulator HPP'],
    highlights: [
      'Generator Invoice live preview lengkap dengan item dinamis, diskon %, PPN %, dan cetak PDF rapi.',
      'Simpan & muat ulang riwayat invoice otomatis di browser (LocalStorage).',
      'Kalkulator HPP & Margin UMKM interaktif dengan slider target margin dan rekomendasi harga jual.',
      'Ringan, tanpa login, dan siap dipakai di laptop maupun HP.',
    ],
    repoUrl: '',
    demoUrl: '/demos/notakilat/',
  },
  {
    id: 'bilal-bin-rabah-animasi',
    title: 'Kisah Bilal bin Rabah — Video Animasi Pendek',
    category: 'animasi',
    categoryLabel: 'Video Animasi',
    status: 'Selesai • Tonton Video',
    statusType: 'live',
    accent: '#ffb703',
    mediaType: 'video',
    videoUrl: siteConfig.animationVideoUrl,
    posterUrl: siteConfig.animationPosterUrl,
    durationLabel: '01:52 • 9:16',
    briefOption: 'Video Animasi / Reels & Shorts',
    summary:
      'Video animasi storytelling vertikal bergaya kartun 2.5D/3D yang mengisahkan keteguhan Bilal bin Rabah — lengkap dengan subtitle sorot kata (karaoke) dan audio penuh, siap tayang untuk Reels, Shorts, maupun TikTok.',
    artwork: '',
    tags: ['Animasi Storytelling', 'Reels / Shorts 9:16', 'Full Audio', 'Custom Order'],
    highlights: [
      'Format vertikal HD 9:16 (720×1280 web-optimized) siap langsung tayang di Instagram Reels, YouTube Shorts, dan TikTok.',
      'Alur storytelling 01:52 dengan adegan bervariasi, ekspresi karakter, dan transisi visual yang enak diikuti.',
      'Lengkap dengan audio penuh dan subtitle dinamis beraksen warna kuning agar mudah dibaca tanpa suara.',
      'Bisa dipesan custom untuk kisah tokoh, dakwah, edukasi, sejarah, hingga video promosi produk UMKM.',
    ],
    repoUrl: '',
    demoUrl: '',
  },
];
