import './style.css';

const HISTORY_KEY = 'notakilat:history';

function formatRp(n) {
  return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
}

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function sampleInvoice() {
  return {
    bizName: 'Titik Koma Studio',
    bizContact: 'fatihbagja123@gmail.com • @fatih_qja',
    invNo: 'NK-2026-001',
    date: todayISO(),
    dueDate: todayISO(),
    clientName: 'Kopi Senja Bandung',
    discountPct: 5,
    taxPct: 0,
    note: 'Pembayaran via transfer bank maksimal 7 hari setelah invoice diterima. Terima kasih!',
    items: [
      { desc: 'Desain & Coding Landing Page UMKM', qty: 1, price: 350000 },
      { desc: 'Fitur Keranjang & Filter Menu', qty: 1, price: 150000 },
      { desc: 'Setup Hosting & Domain Auto-Deploy', qty: 1, price: 75000 },
    ],
  };
}

let invoice = sampleInvoice();
let hppState = {
  productName: 'Es Kopi Susu Senja',
  outputUnits: 20,
  targetMarginPct: 40,
  costs: [
    { name: 'Biji kopi espresso (200g)', amount: 48000 },
    { name: 'Susu segar (2L)', amount: 38000 },
    { name: 'Gula aren cair (400ml)', amount: 22000 },
    { name: 'Cup + tutup + sedotan (20 pcs)', amount: 30000 },
    { name: 'Es batu & listrik operasional', amount: 18000 },
  ],
};

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveHistory(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    // Abaikan error quota
  }
}

function calcInvoiceTotals(inv) {
  const subtotal = inv.items.reduce(
    (sum, it) => sum + (Number(it.qty) || 0) * (Number(it.price) || 0),
    0
  );
  const discAmt = subtotal * (Math.max(0, Math.min(100, Number(inv.discountPct) || 0)) / 100);
  const afterDisc = subtotal - discAmt;
  const taxAmt = afterDisc * (Math.max(0, Math.min(100, Number(inv.taxPct) || 0)) / 100);
  const grandTotal = afterDisc + taxAmt;
  return { subtotal, discAmt, taxAmt, grandTotal };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), 2500);
}

function renderShell() {
  document.getElementById('app').innerHTML = `
    <header class="nk-nav">
      <div class="container nk-nav-inner">
        <div class="nk-left">
          <a href="/" class="back-pill">← Titik Koma ;</a>
          <div class="nk-brand">Nota<span>Kilat</span></div>
        </div>
        <div class="tab-group">
          <button type="button" id="tab-btn-invoice" class="tab-btn active" data-tab="invoice">📄 Generator Invoice</button>
          <button type="button" id="tab-btn-hpp" class="tab-btn" data-tab="hpp">🧮 Kalkulator HPP &amp; Margin</button>
        </div>
      </div>
    </header>

    <main class="container nk-main">
      <!-- TAB 1: INVOICE -->
      <section id="panel-invoice" class="tab-panel active">
        <div class="split-grid">
          <div class="card no-print">
            <div class="card-head">
              <h2>Data Invoice</h2>
              <button type="button" id="load-sample-btn" class="btn btn-light btn-sm">Muat Contoh</button>
            </div>
            <div class="form-grid">
              <div class="field">
                <label for="f-bizName">Nama Usaha / Freelancer</label>
                <input id="f-bizName" type="text" />
              </div>
              <div class="field">
                <label for="f-bizContact">Kontak Usaha</label>
                <input id="f-bizContact" type="text" />
              </div>
              <div class="field">
                <label for="f-invNo">Nomor Invoice</label>
                <input id="f-invNo" type="text" />
              </div>
              <div class="field">
                <label for="f-clientName">Ditagihkan Kepada</label>
                <input id="f-clientName" type="text" />
              </div>
              <div class="field">
                <label for="f-date">Tanggal Invoice</label>
                <input id="f-date" type="date" />
              </div>
              <div class="field">
                <label for="f-dueDate">Jatuh Tempo</label>
                <input id="f-dueDate" type="date" />
              </div>
              <div class="field">
                <label for="f-discountPct">Diskon (%)</label>
                <input id="f-discountPct" type="number" min="0" max="100" step="1" />
              </div>
              <div class="field">
                <label for="f-taxPct">PPN / Pajak (%)</label>
                <input id="f-taxPct" type="number" min="0" max="100" step="1" />
              </div>
            </div>

            <div class="field" style="margin-bottom:8px">
              <label>Daftar Item / Layanan</label>
            </div>
            <div id="inv-items-editor" class="items-list"></div>
            <button type="button" id="add-inv-item-btn" class="btn btn-light btn-sm">+ Tambah Item</button>

            <div class="field" style="margin-top:14px">
              <label for="f-note">Catatan Pembayaran</label>
              <textarea id="f-note" rows="2"></textarea>
            </div>

            <div class="toolbar-row">
              <button type="button" id="print-inv-btn" class="btn btn-indigo">🖨️ Cetak / Simpan PDF</button>
              <button type="button" id="save-inv-btn" class="btn btn-teal">💾 Simpan Riwayat</button>
              <button type="button" id="reset-inv-btn" class="btn btn-light">Reset</button>
            </div>
          </div>

          <article id="invoice-sheet" class="invoice-sheet"></article>
        </div>

        <div class="card history-card no-print">
          <div class="card-head">
            <h2>Riwayat Invoice Tersimpan (LocalStorage)</h2>
          </div>
          <div id="history-list" class="history-list"></div>
        </div>
      </section>

      <!-- TAB 2: KALKULATOR HPP -->
      <section id="panel-hpp" class="tab-panel">
        <div class="split-grid">
          <div class="card">
            <div class="card-head">
              <h2>Biaya Produksi Produk</h2>
            </div>
            <div class="form-grid">
              <div class="field full-col">
                <label for="h-productName">Nama Produk</label>
                <input id="h-productName" type="text" />
              </div>
              <div class="field">
                <label for="h-outputUnits">Jumlah Output (Unit / Porsi)</label>
                <input id="h-outputUnits" type="number" min="1" step="1" />
              </div>
              <div class="field">
                <label for="h-marginInput">Target Margin Laba (%)</label>
                <input id="h-marginInput" type="number" min="0" max="85" step="1" />
              </div>
            </div>

            <div class="range-wrap">
              <input id="h-marginRange" type="range" min="0" max="80" step="1" />
            </div>

            <div class="field" style="margin:14px 0 8px">
              <label>Rincian Bahan &amp; Operasional</label>
            </div>
            <div id="hpp-costs-editor" class="items-list"></div>
            <button type="button" id="add-cost-btn" class="btn btn-teal btn-sm">+ Tambah Biaya</button>
          </div>

          <div class="card">
            <div class="card-head">
              <h2>Ringkasan HPP &amp; Harga Jual</h2>
            </div>
            <div id="hpp-summary"></div>
          </div>
        </div>
      </section>
    </main>

    <footer class="nk-footer">
      <div class="container nk-footer-inner">
        <span>NotaKilat — Data tersimpan lokal di browser tanpa login</span>
        <a href="/"><strong>Dibuat oleh Titik Koma Project (;)</strong> ↗</a>
      </div>
    </footer>

    <div id="toast" role="status" aria-live="polite"></div>
  `;
}

function syncInvoiceInputs() {
  document.getElementById('f-bizName').value = invoice.bizName;
  document.getElementById('f-bizContact').value = invoice.bizContact;
  document.getElementById('f-invNo').value = invoice.invNo;
  document.getElementById('f-clientName').value = invoice.clientName;
  document.getElementById('f-date').value = invoice.date;
  document.getElementById('f-dueDate').value = invoice.dueDate;
  document.getElementById('f-discountPct').value = invoice.discountPct;
  document.getElementById('f-taxPct').value = invoice.taxPct;
  document.getElementById('f-note').value = invoice.note;
}

function renderInvoiceEditorItems() {
  const wrap = document.getElementById('inv-items-editor');
  wrap.innerHTML = invoice.items
    .map(
      (it, idx) => `
      <div class="item-row">
        <input type="text" data-item-desc="${idx}" value="${escapeHtml(it.desc)}" placeholder="Nama item/jasa" />
        <input type="number" data-item-qty="${idx}" value="${it.qty}" min="1" step="1" title="Jumlah" />
        <input type="number" data-item-price="${idx}" value="${it.price}" min="0" step="1000" title="Harga Satuan" />
        <button type="button" class="rm-btn" data-item-rm="${idx}" title="Hapus">✕</button>
      </div>
    `
    )
    .join('');
}

function renderInvoicePreview() {
  const { subtotal, discAmt, taxAmt, grandTotal } = calcInvoiceTotals(invoice);
  const rows = invoice.items
    .map((it) => {
      const lineTotal = (Number(it.qty) || 0) * (Number(it.price) || 0);
      return `
        <tr>
          <td>${escapeHtml(it.desc || 'Item')}</td>
          <td class="r mono">${Number(it.qty) || 0}</td>
          <td class="r mono">${formatRp(it.price)}</td>
          <td class="r mono"><strong>${formatRp(lineTotal)}</strong></td>
        </tr>
      `;
    })
    .join('');

  document.getElementById('invoice-sheet').innerHTML = `
    <div class="inv-top">
      <div>
        <div class="inv-biz">${escapeHtml(invoice.bizName || 'Nama Usaha')}</div>
        <div class="inv-biz-sub">${escapeHtml(invoice.bizContact)}</div>
      </div>
      <div class="inv-meta">
        <span class="inv-badge">INVOICE</span>
        <div class="mono"><strong>${escapeHtml(invoice.invNo)}</strong></div>
        <div>Tanggal: ${escapeHtml(invoice.date)}</div>
        <div>Tempo: ${escapeHtml(invoice.dueDate)}</div>
      </div>
    </div>

    <div class="inv-client">
      <div style="font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase">Ditagihkan Kepada</div>
      <strong style="font-size:15px">${escapeHtml(invoice.clientName || 'Nama Klien')}</strong>
    </div>

    <table class="inv-table">
      <thead>
        <tr>
          <th>Deskripsi</th>
          <th class="r">Qty</th>
          <th class="r">Harga</th>
          <th class="r">Jumlah</th>
        </tr>
      </thead>
      <tbody>${rows || '<tr><td colspan="4" style="text-align:center;color:var(--muted)">Belum ada item</td></tr>'}</tbody>
    </table>

    <div class="inv-totals">
      <div class="inv-total-line"><span>Subtotal</span><span class="mono">${formatRp(subtotal)}</span></div>
      ${discAmt > 0 ? `<div class="inv-total-line"><span>Diskon (${invoice.discountPct}%)</span><span class="mono">− ${formatRp(discAmt)}</span></div>` : ''}
      ${taxAmt > 0 ? `<div class="inv-total-line"><span>PPN (${invoice.taxPct}%)</span><span class="mono">+ ${formatRp(taxAmt)}</span></div>` : ''}
      <div class="inv-grand"><span>TOTAL</span><span class="mono">${formatRp(grandTotal)}</span></div>
    </div>

    ${invoice.note ? `<div class="inv-note"><strong>Catatan:</strong> ${escapeHtml(invoice.note)}</div>` : ''}
  `;
}

function renderHistory() {
  const list = loadHistory();
  const el = document.getElementById('history-list');
  if (list.length === 0) {
    el.innerHTML = '<div style="font-size:13px;color:var(--muted)">Belum ada riwayat. Klik <strong>Simpan Riwayat</strong> di atas untuk menyimpan invoice ini.</div>';
    return;
  }
  el.innerHTML = list
    .map(
      (entry, idx) => `
      <div class="history-row">
        <div>
          <strong class="mono">${escapeHtml(entry.invNo)}</strong> — ${escapeHtml(entry.clientName)}
          <span style="color:var(--muted);margin-left:6px">${formatRp(entry.total)}</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-light btn-sm" data-hist-load="${idx}">Muat</button>
          <button type="button" class="btn btn-danger btn-sm" data-hist-del="${idx}">Hapus</button>
        </div>
      </div>
    `
    )
    .join('');
}

function syncHppInputs() {
  document.getElementById('h-productName').value = hppState.productName;
  document.getElementById('h-outputUnits').value = hppState.outputUnits;
  document.getElementById('h-marginInput').value = hppState.targetMarginPct;
  document.getElementById('h-marginRange').value = hppState.targetMarginPct;
}

function renderHppCosts() {
  const el = document.getElementById('hpp-costs-editor');
  el.innerHTML = hppState.costs
    .map(
      (c, idx) => `
      <div class="cost-row">
        <input type="text" data-cost-name="${idx}" value="${escapeHtml(c.name)}" placeholder="Nama bahan/biaya" />
        <input type="number" data-cost-amt="${idx}" value="${c.amount}" min="0" step="1000" />
        <button type="button" class="rm-btn" data-cost-rm="${idx}" title="Hapus">✕</button>
      </div>
    `
    )
    .join('');
}

function renderHppSummary() {
  const totalCost = hppState.costs.reduce((s, c) => s + (Number(c.amount) || 0), 0);
  const units = Math.max(1, Number(hppState.outputUnits) || 1);
  const hppPerUnit = totalCost / units;
  const margin = Math.max(0, Math.min(85, Number(hppState.targetMarginPct) || 0)) / 100;
  const sellPrice = hppPerUnit / Math.max(0.15, 1 - margin);
  const profitPerUnit = sellPrice - hppPerUnit;
  const totalProfit = profitPerUnit * units;

  document.getElementById('hpp-summary').innerHTML = `
    <p style="font-size:13.5px;color:var(--muted);margin-bottom:14px">
      Produk: <strong style="color:var(--ink)">${escapeHtml(hppState.productName || 'Produk UMKM')}</strong> (${units} unit • margin ${Math.round(margin * 100)}%)
    </p>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Total Biaya Produksi</div>
        <div class="kpi-val mono">${formatRp(totalCost)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">HPP per Unit</div>
        <div class="kpi-val mono">${formatRp(hppPerUnit)}</div>
      </div>
      <div class="kpi-card highlight">
        <div class="kpi-label">Rekomendasi Harga Jual</div>
        <div class="kpi-val mono">${formatRp(sellPrice)}</div>
      </div>
      <div class="kpi-card mint">
        <div class="kpi-label">Laba per Unit</div>
        <div class="kpi-val mono">${formatRp(profitPerUnit)}</div>
      </div>
    </div>
    <div style="padding:14px 16px;border-radius:12px;border:2px solid var(--border);background:#fef3c7;display:flex;justify-content:space-between;align-items:center;font-weight:800">
      <span>Estimasi Total Laba (${units} unit)</span>
      <span class="mono" style="font-size:17px">${formatRp(totalProfit)}</span>
    </div>
  `;
}

function bindEvents() {
  // Switch tab
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('panel-invoice').classList.toggle('active', target === 'invoice');
      document.getElementById('panel-hpp').classList.toggle('active', target === 'hpp');
    });
  });

  // Invoice field bindings
  const mapFields = ['bizName', 'bizContact', 'invNo', 'clientName', 'date', 'dueDate', 'discountPct', 'taxPct', 'note'];
  mapFields.forEach((key) => {
    document.getElementById(`f-${key}`).addEventListener('input', (e) => {
      invoice[key] = e.target.value;
      renderInvoicePreview();
    });
  });

  document.getElementById('inv-items-editor').addEventListener('input', (e) => {
    if (e.target.dataset.itemDesc !== undefined) {
      invoice.items[e.target.dataset.itemDesc].desc = e.target.value;
    } else if (e.target.dataset.itemQty !== undefined) {
      invoice.items[e.target.dataset.itemQty].qty = Number(e.target.value) || 0;
    } else if (e.target.dataset.itemPrice !== undefined) {
      invoice.items[e.target.dataset.itemPrice].price = Number(e.target.value) || 0;
    }
    renderInvoicePreview();
  });

  document.getElementById('inv-items-editor').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-item-rm]');
    if (!rm) return;
    invoice.items.splice(Number(rm.dataset.itemRm), 1);
    renderInvoiceEditorItems();
    renderInvoicePreview();
  });

  document.getElementById('add-inv-item-btn').addEventListener('click', () => {
    invoice.items.push({ desc: 'Layanan Tambahan', qty: 1, price: 50000 });
    renderInvoiceEditorItems();
    renderInvoicePreview();
  });

  document.getElementById('load-sample-btn').addEventListener('click', () => {
    invoice = sampleInvoice();
    syncInvoiceInputs();
    renderInvoiceEditorItems();
    renderInvoicePreview();
    showToast('Contoh invoice dimuat');
  });

  document.getElementById('reset-inv-btn').addEventListener('click', () => {
    invoice = {
      bizName: '',
      bizContact: '',
      invNo: 'NK-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 900) + 100),
      date: todayISO(),
      dueDate: todayISO(),
      clientName: '',
      discountPct: 0,
      taxPct: 0,
      note: '',
      items: [{ desc: '', qty: 1, price: 0 }],
    };
    syncInvoiceInputs();
    renderInvoiceEditorItems();
    renderInvoicePreview();
    showToast('Form invoice direset');
  });

  document.getElementById('print-inv-btn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('save-inv-btn').addEventListener('click', () => {
    const { grandTotal } = calcInvoiceTotals(invoice);
    const list = loadHistory();
    list.unshift({
      invNo: invoice.invNo || 'NK-TANPA-NO',
      clientName: invoice.clientName || 'Klien',
      total: grandTotal,
      data: JSON.parse(JSON.stringify(invoice)),
    });
    saveHistory(list);
    renderHistory();
    showToast(`Invoice ${invoice.invNo} disimpan ke riwayat!`);
  });

  document.getElementById('history-list').addEventListener('click', (e) => {
    const loadBtn = e.target.closest('[data-hist-load]');
    if (loadBtn) {
      const list = loadHistory();
      const entry = list[Number(loadBtn.dataset.histLoad)];
      if (entry?.data) {
        invoice = JSON.parse(JSON.stringify(entry.data));
        syncInvoiceInputs();
        renderInvoiceEditorItems();
        renderInvoicePreview();
        showToast(`Invoice ${entry.invNo} dimuat`);
      }
      return;
    }
    const delBtn = e.target.closest('[data-hist-del]');
    if (delBtn) {
      const list = loadHistory();
      list.splice(Number(delBtn.dataset.histDel), 1);
      saveHistory(list);
      renderHistory();
      showToast('Riwayat dihapus');
    }
  });

  // HPP bindings
  document.getElementById('h-productName').addEventListener('input', (e) => {
    hppState.productName = e.target.value;
    renderHppSummary();
  });
  document.getElementById('h-outputUnits').addEventListener('input', (e) => {
    hppState.outputUnits = Math.max(1, Number(e.target.value) || 1);
    renderHppSummary();
  });
  const syncMargin = (val) => {
    const v = Math.max(0, Math.min(85, Number(val) || 0));
    hppState.targetMarginPct = v;
    document.getElementById('h-marginInput').value = v;
    document.getElementById('h-marginRange').value = Math.min(80, v);
    renderHppSummary();
  };
  document.getElementById('h-marginInput').addEventListener('input', (e) => syncMargin(e.target.value));
  document.getElementById('h-marginRange').addEventListener('input', (e) => syncMargin(e.target.value));

  document.getElementById('hpp-costs-editor').addEventListener('input', (e) => {
    if (e.target.dataset.costName !== undefined) {
      hppState.costs[e.target.dataset.costName].name = e.target.value;
    } else if (e.target.dataset.costAmt !== undefined) {
      hppState.costs[e.target.dataset.costAmt].amount = Number(e.target.value) || 0;
    }
    renderHppSummary();
  });
  document.getElementById('hpp-costs-editor').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-cost-rm]');
    if (!rm) return;
    hppState.costs.splice(Number(rm.dataset.costRm), 1);
    renderHppCosts();
    renderHppSummary();
  });
  document.getElementById('add-cost-btn').addEventListener('click', () => {
    hppState.costs.push({ name: 'Biaya Lain', amount: 15000 });
    renderHppCosts();
    renderHppSummary();
  });
}

renderShell();
syncInvoiceInputs();
renderInvoiceEditorItems();
renderInvoicePreview();
renderHistory();
syncHppInputs();
renderHppCosts();
renderHppSummary();
bindEvents();
