import { siteConfig } from './siteConfig.js';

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
    thumbUrl: '/media/thumb-voxel.jpg',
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
    thumbUrl: '/media/thumb-kopi-senja.jpg',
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
    thumbUrl: '/media/thumb-notakilat.jpg',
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

export const SERVICES = [
  {
    icon: '🎨',
    accent: 'var(--coral)',
    title: 'Landing Page & Portofolio',
    priceFrom: 'Mulai Rp 250rb',
    duration: '2–4 hari',
    revisions: '2× revisi',
    desc: 'Halaman profil usaha, kafe, produk digital, atau personal brand yang menarik dan nyaman di HP.',
    features: [
      'Desain modern & berwarna sesuai brand',
      'Tombol order langsung ke WA / IG usahamu',
      'Deploy siap pakai ke Netlify / Vercel',
    ],
    ctaLabel: 'Pesan Landing Page →',
    briefOption: 'Landing Page UMKM / Portofolio',
  },
  {
    icon: '🛠️',
    accent: 'var(--mint)',
    title: 'Web App & Tool Bisnis',
    priceFrom: 'Mulai Rp 450rb',
    duration: '4–7 hari',
    revisions: '2× revisi',
    desc: 'Aplikasi browser ringan seperti generator invoice, kalkulator HPP, katalog produk, atau form rekap.',
    features: [
      'Cepat & bisa dipakai tanpa install',
      'Simpan data otomatis di browser',
      'Siap ekspor / cetak rapi ke PDF',
    ],
    ctaLabel: 'Pesan Web App →',
    briefOption: 'Web App / Tool Bisnis Ringan',
  },
  {
    icon: '🎮',
    accent: 'var(--indigo)',
    title: 'Web Interaktif & Game 3D',
    priceFrom: 'Mulai Rp 600rb',
    duration: '5–10 hari',
    revisions: '2× revisi',
    desc: 'Pengalaman visual Three.js, mini game edukasi/promosi HTML5, dan eksperimen web unik.',
    features: [
      'Ringan di laptop maupun HP',
      'Efek audio & animasi prosedural',
      'Kontrol keyboard & sentuh responsif',
    ],
    ctaLabel: 'Pesan Web 3D →',
    briefOption: 'Game Mini / Web Interaktif 3D',
  },
  {
    icon: '🎬',
    accent: 'var(--amber)',
    title: 'Video Animasi & Shorts',
    priceFrom: 'Mulai Rp 150rb / video',
    duration: '2–4 hari',
    revisions: '2× revisi',
    desc: 'Video animasi storytelling untuk Reels, YouTube Shorts, TikTok, dakwah, edukasi, dan iklan UMKM.',
    features: [
      'Format vertikal 9:16 atau 16:9',
      'Subtitle dinamis & audio penuh',
      'Revisi naskah & alur cerita fleksibel',
    ],
    ctaLabel: 'Pesan Video Animasi →',
    briefOption: 'Video Animasi / Reels & Shorts',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Bagaimana sistem pembayaran & DP-nya?',
    a: 'Setelah brief dan harga disepakati, cukup DP 50% untuk mulai pengerjaan. Sisa 50% dibayarkan setelah preview selesai kamu cek dan setujui.',
  },
  {
    q: 'Apakah sudah termasuk revisi kalau ada yang kurang pas?',
    a: 'Iya! Setiap paket sudah termasuk 2× revisi minor (teks, warna, urutan section, atau penyesuaian alur/durasi ringan) agar hasil akhirnya sesuai keinginanmu.',
  },
  {
    q: 'Untuk website, apakah sudah termasuk hosting dan domain?',
    a: 'Sudah termasuk setup hosting gratis & permanen (Netlify/Vercel) lengkap dengan link siap sebar. Kalau mau domain custom (.com / .id), aku bantu pasang — tinggal biaya domainnya saja.',
  },
  {
    q: 'Untuk video animasi, apakah skrip & suara sudah dibantu?',
    a: 'Bisa banget! Kamu boleh kirim skrip/suara sendiri, atau cukup ceritakan topik dan pesan utamanya — nanti aku bantu rapikan naskah, audio latar, hingga subtitle beraksen warna.',
  },
  {
    q: 'Cara pesannya gimana dan berapa lama dibalas?',
    a: 'Tinggal isi form brief di bawah, lalu kirim lewat DM Instagram @fatih_qja atau Email fatihbagja123@gmail.com. Biasanya aku balas maksimal dalam 24 jam!',
  },
];
