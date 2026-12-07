const API_URL = 'https://script.google.com/macros/s/AKfycbxL6ZLMWtxt6q0nU4ORkclPKIAP2G1oDe9ipV-d7DF_z4umE7Z113r4XZXI2C7xSkSJ/exec';

// ============================================================================
// BILINGUAL DICTIONARY (ID / EN)
// ============================================================================
const I18N = {
  id: {
    appTitle: 'IDAK Monitor',
    appSubtitle: 'Sistem Pemantauan Izin Distribusi Alat Kesehatan',
    tabDashboard: 'Dashboard',
    tabData: 'Data & CRUD',
    btnReload: 'Muat Ulang Data',
    btnExport: 'Download XLSX',
    btnAdd: 'Tambah Data',
    searchPlaceholder: 'Cari perusahaan, no. permohonan, NIB, produk...',
    allProvinsi: 'Semua Provinsi',
    allPermodalan: 'Semua Permodalan',
    allJenis: 'Semua Jenis Permohonan',
    allKategori: 'Semua Kategori Alkes',
    allExp: 'Semua Masa Berlaku',
    expActive: 'Aktif',
    expSoon: 'Akan Kadaluarsa (≤ 90 Hari)',
    expExpired: 'Kadaluarsa',
    btnReset: 'Reset',
    loadingText: 'Memuat data dari server...',
    kpiTotal: 'Total Sertifikat / Permohonan',
    kpiActive: 'Sertifikat Aktif',
    kpiActiveSub: 'Masa berlaku masih aktif',
    kpiExpiring: 'Akan Kadaluarsa (≤ 90 Hari)',
    kpiExpiringSub: 'Perlu pemantauan perpanjangan',
    kpiExpired: 'Kadaluarsa',
    kpiExpiredSub: 'Melewati tanggal berakhir',
    chartProvinsi: 'Top 10 Provinsi Persebaran IDAK',
    chartKategori: 'Distribusi Kategori Alat Kesehatan',
    chartPermohonan: 'Berdasarkan Jenis Permohonan & Permodalan',
    chartTahun: 'Tren Penerbitan per Tahun',
    rowsPerPage: 'Baris per halaman:',
    thPerusahaan: 'Nama Perusahaan',
    thNoPermohonan: 'No. Permohonan',
    thNib: 'NIB',
    thProvinsi: 'Provinsi',
    thKabKota: 'Kab./Kota',
    thJenis: 'Jenis Permohonan',
    thPermodalan: 'Permodalan',
    thKategori: 'Kategori',
    thTglTerbit: 'Tgl Terbit',
    thTglExp: 'Tgl Exp',
    thStatus: 'Status',
    thAksi: 'Aksi',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    btnClose: 'Tutup',
    modalCreateTitle: 'Tambah Data IDAK',
    modalEditTitle: 'Edit Data IDAK',
    secCompany: '1. Identitas & Legalitas',
    secLocation: '2. Kantor, Gudang & Bengkel',
    secLicense: '3. Perizinan & Produk',
    secAdmin: '4. Administrasi & PNBP',
    lblNoPermohonan: 'Nomor Permohonan *',
    lblNamaPerusahaan: 'Nama Perusahaan *',
    lblDirektur: 'Direktur',
    lblPermodalan: 'Status Permodalan',
    btnCancel: 'Batal',
    btnSave: 'Simpan Data',
    showingMeta: (start, end, total) => `Menampilkan ${start}–${end} dari ${total.toLocaleString('id-ID')} data`,
    noData: 'Tidak ada data yang cocok dengan filter.',
    confirmDelete: (id, name) => `Hapus permanen data "${name}" (${id})?`,
    toastSaved: 'Data berhasil disimpan.',
    toastUpdated: 'Data berhasil diperbarui.',
    toastDeleted: 'Data berhasil dihapus.',
    toastExported: 'File XLSX berhasil diunduh.'
  },
  en: {
    appTitle: 'IDAK Monitor',
    appSubtitle: 'Medical Device Distribution License Monitoring System',
    tabDashboard: 'Dashboard',
    tabData: 'Data & CRUD',
    btnReload: 'Reload Data',
    btnExport: 'Download XLSX',
    btnAdd: 'Add Record',
    searchPlaceholder: 'Search company, application no., NIB, product...',
    allProvinsi: 'All Provinces',
    allPermodalan: 'All Capital Types',
    allJenis: 'All Application Types',
    allKategori: 'All Device Categories',
    allExp: 'All Validity Statuses',
    expActive: 'Active',
    expSoon: 'Expiring Soon (≤ 90 Days)',
    expExpired: 'Expired',
    btnReset: 'Reset',
    loadingText: 'Fetching data from server...',
    kpiTotal: 'Total Certificates / Applications',
    kpiActive: 'Active Certificates',
    kpiActiveSub: 'Currently valid licenses',
    kpiExpiring: 'Expiring Soon (≤ 90 Days)',
    kpiExpiringSub: 'Requires renewal follow-up',
    kpiExpired: 'Expired',
    kpiExpiredSub: 'Past expiration date',
    chartProvinsi: 'Top 10 Provinces by IDAK Distribution',
    chartKategori: 'Medical Device Category Distribution',
    chartPermohonan: 'By Application Type & Capital Status',
    chartTahun: 'Annual Issuance Trend',
    rowsPerPage: 'Rows per page:',
    thPerusahaan: 'Company Name',
    thNoPermohonan: 'Application No.',
    thNib: 'NIB',
    thProvinsi: 'Province',
    thKabKota: 'Regency/City',
    thJenis: 'Application Type',
    thPermodalan: 'Capital',
    thKategori: 'Category',
    thTglTerbit: 'Issue Date',
    thTglExp: 'Expiry Date',
    thStatus: 'Validity',
    thAksi: 'Actions',
    prev: 'Previous',
    next: 'Next',
    btnClose: 'Close',
    modalCreateTitle: 'Add IDAK Record',
    modalEditTitle: 'Edit IDAK Record',
    secCompany: '1. Company & Legal',
    secLocation: '2. Office, Warehouse & Workshop',
    secLicense: '3. License & Products',
    secAdmin: '4. Administration & PNBP',
    lblNoPermohonan: 'Application Number *',
    lblNamaPerusahaan: 'Company Name *',
    lblDirektur: 'Director',
    lblPermodalan: 'Capital Status',
    btnCancel: 'Cancel',
    btnSave: 'Save Record',
    showingMeta: (start, end, total) => `Showing ${start}–${end} of ${total.toLocaleString('en-US')} records`,
    noData: 'No records match the active filters.',
    confirmDelete: (id, name) => `Permanently delete "${name}" (${id})?`,
    toastSaved: 'Record created successfully.',
    toastUpdated: 'Record updated successfully.',
    toastDeleted: 'Record deleted successfully.',
    toastExported: 'XLSX file downloaded.'
  }
};

// ============================================================================
// APPLICATION STATE
// ============================================================================
const state = {
  lang: 'id',
  activeTab: 'dashboard',
  page: 1,
  limit: 50,
  total: 0,
  totalPages: 1,
  currentRows: [],
  dashboardData: null,
  crudMode: 'create',
  editingId: null,
  charts: {}
};

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderLangFlag();
  applyLanguage();
  bindEvents();
  initLoad();
});

async function initLoad() {
  setLoading(true);
  try {
    await loadFilterOptions();
    await refreshActiveView();
  } catch (err) {
    showToast(`Error: ${err.message}`);
  } finally {
    setLoading(false);
  }
}

// ============================================================================
// EVENT BINDINGS
// ============================================================================
function bindEvents() {
  const toggleLangHandler = () => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    renderLangFlag();
    applyLanguage();
    if (state.dashboardData) renderCharts(state.dashboardData);
    renderTable();
  };
  document.getElementById('langToggle').addEventListener('click', toggleLangHandler);
  const mobLangBtn = document.getElementById('mobLang');
  if (mobLangBtn) {
    mobLangBtn.addEventListener('click', () => {
      mobilePopup.classList.add('hidden');
      toggleLangHandler();
    });
  }
  if (false) {
    (() => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    renderLangFlag();
    applyLanguage();
    if (state.dashboardData) renderCharts(state.dashboardData);
    renderTable();
  });

  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
      document.getElementById('mobileMenuPopup').classList.add('hidden');
    });
  });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobilePopup = document.getElementById('mobileMenuPopup');
  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobilePopup.classList.toggle('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!mobilePopup.contains(e.target) && !mobileBtn.contains(e.target)) {
      mobilePopup.classList.add('hidden');
    }
  });

  document.getElementById('btnRefresh').addEventListener('click', () => refreshAll());
  document.getElementById('mobReload').addEventListener('click', () => {
    mobilePopup.classList.add('hidden');
    refreshAll();
  });

  document.getElementById('btnExportXlsx').addEventListener('click', () => exportCurrentXlsx());
  document.getElementById('mobExport').addEventListener('click', () => {
    mobilePopup.classList.add('hidden');
    exportCurrentXlsx();
  });

  document.getElementById('btnOpenCreate').addEventListener('click', () => openCreateModal());
  document.getElementById('mobCreate').addEventListener('click', () => {
    mobilePopup.classList.add('hidden');
    openCreateModal();
  });

  let searchTimer;
  document.getElementById('filterSearch').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.page = 1;
      refreshActiveView();
    }, 400);
  });

  ['filterProvinsi', 'filterPermodalan', 'filterJenis', 'filterKategori', 'filterExp'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => {
      state.page = 1;
      refreshActiveView();
    });
  });

  document.getElementById('btnResetFilters').addEventListener('click', () => {
    document.getElementById('filterSearch').value = '';
    document.getElementById('filterProvinsi').value = '';
    document.getElementById('filterPermodalan').value = '';
    document.getElementById('filterJenis').value = '';
    document.getElementById('filterKategori').value = '';
    document.getElementById('filterExp').value = '';
    state.page = 1;
    refreshActiveView();
  });

  document.getElementById('pageSizeSelect').addEventListener('change', (e) => {
    state.limit = parseInt(e.target.value, 10) || 50;
    state.page = 1;
    loadTableData();
  });

  document.getElementById('btnPrevPage').addEventListener('click', () => {
    if (state.page > 1) {
      state.page--;
      loadTableData();
    }
  });

  document.getElementById('btnNextPage').addEventListener('click', () => {
    if (state.page < state.totalPages) {
      state.page++;
      loadTableData();
    }
  });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });

  document.querySelectorAll('.form-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.form-section').forEach(s => s.classList.add('hidden'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.section).classList.remove('hidden');
    });
  });

  document.getElementById('crudForm').addEventListener('submit', handleCrudSubmit);
}

// ============================================================================
// LANGUAGE & FLAG RENDERING
// ============================================================================
function renderLangFlag() {
  const flagEl = document.getElementById('langFlag');
  const codeEl = document.getElementById('langCode');
  if (state.lang === 'id') {
    codeEl.textContent = 'ID';
    flagEl.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24"><rect width="24" height="12" fill="#CE1126"/><rect y="12" width="24" height="12" fill="#FFFFFF"/></svg>`;
  } else {
    codeEl.textContent = 'EN';
    flagEl.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#FFFFFF" stroke-width="4"/><path d="M12,0 V24 M0,12 H24" stroke="#FFFFFF" stroke-width="6"/><path d="M12,0 V24 M0,12 H24" stroke="#C8102E" stroke-width="3.5"/></svg>`;
  }
}

function applyLanguage() {
  const dict = I18N[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });
}

// ============================================================================
// TAB SWITCHING & DATA FETCHING
// ============================================================================
function switchTab(tabName) {
  state.activeTab = tabName;

  document.querySelectorAll('[data-tab]').forEach(btn => {
    const isMatch = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isMatch);
    if (btn.hasAttribute('aria-selected')) {
      btn.setAttribute('aria-selected', String(isMatch));
    }
  });

  document.getElementById('view-dashboard').classList.toggle('hidden', tabName !== 'dashboard');
  document.getElementById('view-data').classList.toggle('hidden', tabName !== 'data');

  refreshActiveView();
}

function getFilterParams() {
  const params = new URLSearchParams();
  const q = document.getElementById('filterSearch').value.trim();
  const provinsi = document.getElementById('filterProvinsi').value;
  const statusPermodalan = document.getElementById('filterPermodalan').value;
  const jenisPermohonan = document.getElementById('filterJenis').value;
  const kategori = document.getElementById('filterKategori').value;
  const expStatus = document.getElementById('filterExp').value;

  if (q) params.set('q', q);
  if (provinsi) params.set('provinsi', provinsi);
  if (statusPermodalan) params.set('statusPermodalan', statusPermodalan);
  if (jenisPermohonan) params.set('jenisPermohonan', jenisPermohonan);
  if (kategori) params.set('kategori', kategori);
  if (expStatus) params.set('expStatus', expStatus);

  return params;
}

async function refreshActiveView() {
  if (state.activeTab === 'dashboard') {
    await loadDashboardData(false);
  } else {
    await loadTableData(false);
  }
}

async function refreshAll() {
  setLoading(true);
  try {
    await Promise.all([loadFilterOptions(), loadDashboardData(true), loadTableData(true)]);
  } finally {
    setLoading(false);
  }
}

async function loadFilterOptions() {
  const res = await fetch(`${API_URL}?action=filters`);
  const json = await res.json();
  if (!json.filters) return;

  populateSelect('filterProvinsi', json.filters.provinsi);
  populateSelect('filterPermodalan', json.filters.statusPermodalan);
  populateSelect('filterJenis', json.filters.jenisPermohonan);
  populateSelect('filterKategori', json.filters.kategori);
}

function populateSelect(selectId, items) {
  const select = document.getElementById(selectId);
  const currentValue = select.value;
  const defaultOption = select.options[0];
  select.innerHTML = '';
  select.appendChild(defaultOption);
  (items || []).forEach(val => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = val;
    select.appendChild(opt);
  });
  if (currentValue && [...select.options].some(o => o.value === currentValue)) {
    select.value = currentValue;
  }
}

async function loadDashboardData(silent = false) {
  if (!silent) setLoading(true);
  try {
    const dashParams = getFilterParams();
    dashParams.set('action', 'dashboard');

    const dashRes = await fetch(`${API_URL}?${dashParams.toString()}`);
    const dashJson = await dashRes.json();
    if (dashJson.error) throw new Error(dashJson.error);

    state.dashboardData = dashJson.dashboard;
    renderDashboard(dashJson.dashboard);
  } catch (err) {
    showToast(`Dashboard Error: ${err.message}`);
  } finally {
    if (!silent) setLoading(false);
  }
}

async function loadTableData(silent = false) {
  if (!silent) setLoading(true);
  try {
    const params = getFilterParams();
    params.set('action', 'list');
    params.set('page', String(state.page));
    params.set('limit', String(state.limit));

    const res = await fetch(`${API_URL}?${params.toString()}`);
    const json = await res.json();
    if (json.error) throw new Error(json.error);

    state.currentRows = json.data || [];
    state.total = json.meta?.total || 0;
    state.totalPages = Math.max(1, json.meta?.totalPages || 1);
    renderTable();
  } catch (err) {
    showToast(`Table Error: ${err.message}`);
  } finally {
    if (!silent) setLoading(false);
  }
}

// ============================================================================
// DASHBOARD & CHARTS RENDERING
// ============================================================================
function renderDashboard(dash) {
  const kpis = dash.kpis || {};
  document.getElementById('kpiTotal').textContent = (kpis.totalRecords || 0).toLocaleString('id-ID');
  document.getElementById('kpiActive').textContent = (kpis.activeCertificates || 0).toLocaleString('id-ID');
  document.getElementById('kpiExpiring').textContent = (kpis.expiringWithin90Days || 0).toLocaleString('id-ID');
  document.getElementById('kpiExpired').textContent = (kpis.expiredCertificates || 0).toLocaleString('id-ID');
  document.getElementById('kpiNominal').textContent = `PNBP: Rp ${(kpis.totalNominalPNBP || 0).toLocaleString('id-ID')}`;

  renderCharts(dash);
}

function renderCharts(dash) {
  const charts = dash.charts || {};
  Object.values(state.charts).forEach(c => c.destroy());

  const topProv = charts.topProvinsi || [];
  state.charts.prov = new Chart(document.getElementById('chartProvinsi'), {
    type: 'bar',
    data: {
      labels: topProv.map(p => p.name),
      datasets: [{
        label: 'IDAK',
        data: topProv.map(p => p.count),
        backgroundColor: '#007376',
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });

  const katObj = charts.byKategori || {};
  state.charts.kat = new Chart(document.getElementById('chartKategori'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(katObj),
      datasets: [{
        data: Object.values(katObj),
        backgroundColor: ['#007376', '#16AF97', '#0284c7', '#E4872D', '#6366f1']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right' } }
    }
  });

  const jpObj = charts.byJenisPermohonan || {};
  const spObj = charts.byStatusPermodalan || {};
  const combinedLabels = [...Object.keys(jpObj), ...Object.keys(spObj)];
  const combinedValues = [...Object.values(jpObj), ...Object.values(spObj)];
  state.charts.perm = new Chart(document.getElementById('chartPermohonan'), {
    type: 'bar',
    data: {
      labels: combinedLabels,
      datasets: [{
        label: 'Jumlah',
        data: combinedValues,
        backgroundColor: combinedLabels.map((_, idx) => idx < Object.keys(jpObj).length ? '#007376' : '#16AF97'),
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });

  const yrObj = charts.byYearTerbit || {};
  const sortedYears = Object.keys(yrObj).sort();
  state.charts.yr = new Chart(document.getElementById('chartTahun'), {
    type: 'line',
    data: {
      labels: sortedYears,
      datasets: [{
        label: 'Terbit',
        data: sortedYears.map(y => yrObj[y]),
        borderColor: '#007376',
        backgroundColor: 'rgba(0, 115, 118, 0.12)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });
}

// ============================================================================
// DATA TABLE & CRUD ACTIONS
// ============================================================================
function getValidityBadge(tglExp) {
  const dict = I18N[state.lang];
  if (!tglExp || tglExp === '-') return `<span class="badge badge-neutral">-</span>`;
  const exp = new Date(tglExp);
  if (isNaN(exp)) return `<span class="badge badge-neutral">${escapeHtml(tglExp)}</span>`;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const in90 = new Date(today);
  in90.setDate(today.getDate() + 90);

  if (exp < today) return `<span class="badge badge-expired">${dict.expExpired}</span>`;
  if (exp <= in90) return `<span class="badge badge-soon">${dict.expSoon}</span>`;
  return `<span class="badge badge-active">${dict.expActive}</span>`;
}

function renderTable() {
  const tbody = document.getElementById('idakTableBody');
  const dict = I18N[state.lang];

  if (!state.currentRows.length) {
    tbody.innerHTML = `<tr><td colspan="13" class="empty-cell">${dict.noData}</td></tr>`;
    document.getElementById('tableMetaText').textContent = dict.showingMeta(0, 0, 0);
    document.getElementById('pageIndicator').textContent = '1 / 1';
    document.getElementById('btnPrevPage').disabled = true;
    document.getElementById('btnNextPage').disabled = true;
    return;
  }

  tbody.innerHTML = state.currentRows.map((row, idx) => {
    const id = String(row['Nomor Permohonan'] || '');
    return `
      <tr>
        <td class="sticky-col col-no">${escapeHtml(row['No'] ?? '')}</td>
        <td class="sticky-col col-name" title="${escapeHtml(row['Nama Perusahaan'])}">${escapeHtml(row['Nama Perusahaan'] || '-')}</td>
        <td>${escapeHtml(id)}</td>
        <td>${escapeHtml(row['NIB'] || '-')}</td>
        <td>${escapeHtml(row['Provinsi'] || '-')}</td>
        <td>${escapeHtml(row['Kab./Kota'] || '-')}</td>
        <td>${escapeHtml(row['Jenis Permohonan'] || '-')}</td>
        <td>${escapeHtml(row['Status Permodalan'] || '-')}</td>
        <td title="${escapeHtml(row['Kategori'])}">${escapeHtml(row['Kategori'] || '-')}</td>
        <td>${escapeHtml(row['Tgl Terbit'] || '-')}</td>
        <td>${escapeHtml(row['Tgl Exp'] || '-')}</td>
        <td>${getValidityBadge(row['Tgl Exp'])}</td>
        <td>
          <div class="action-group">
            <button class="icon-btn" title="Detail" onclick="openDetailModal(${idx})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <button class="icon-btn" title="Edit" onclick="openEditModal(${idx})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="icon-btn danger" title="Delete" onclick="confirmDeleteRecord(${idx})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  const start = (state.page - 1) * state.limit + 1;
  const end = Math.min(state.total, state.page * state.limit);
  document.getElementById('tableMetaText').textContent = dict.showingMeta(start, end, state.total);
  document.getElementById('pageIndicator').textContent = `${state.page} / ${state.totalPages}`;
  document.getElementById('btnPrevPage').disabled = state.page <= 1;
  document.getElementById('btnNextPage').disabled = state.page >= state.totalPages;
}

// ============================================================================
// DETAIL DRAWER / MODAL
// ============================================================================
window.openDetailModal = function(rowIndex) {
  const row = state.currentRows[rowIndex];
  if (!row) return;

  document.getElementById('detailTitle').textContent = row['Nama Perusahaan'] || '-';
  document.getElementById('detailSubtitle').textContent = `${row['Nomor Permohonan'] || ''} • NIB: ${row['NIB'] || '-'}`;

  const groups = [
    {
      title: 'Identitas & Legalitas',
      fields: ['No', 'Nomor Permohonan', 'Nama Perusahaan', 'NIB', 'NPWP', 'Status Permodalan', 'Direktur', 'PJT', 'Email Kantor', 'Telp Kantor', 'Nama User', 'Email User', 'Telp User', 'Trader ID']
    },
    {
      title: 'Lokasi Kantor, Gudang & Bengkel',
      fields: ['Alamat Perusahaan', 'Provinsi', 'Kab./Kota', 'Alamat Gudang', 'Provinsi Gudang', 'Kab./Kota Gudang', 'Alamat Bengkel', 'Provinsi Bengkel', 'Kab./Kota Bengkel']
    },
    {
      title: 'Perizinan & Produk',
      fields: ['Jenis Permohonan', 'Status Permohonan', 'Nomor Sertifikat', 'ID Izin', 'Tgl Terbit', 'Tgl Exp', 'No CDAKB', 'Jenis Perubahan', 'Kategori', 'Jenis Produk']
    },
    {
      title: 'Administrasi & Pembayaran',
      fields: ['Kode Billing', 'Nominal', 'Nomor NTB', 'Nomor NTPN', 'Tgl Bayar', 'Tgl Pengajuan', 'Kirim TD 1', 'Kirim TD 2', 'Tgl SPB']
    }
  ];

  document.getElementById('detailBody').innerHTML = groups.map(g => `
    <div class="detail-group-title">${g.title}</div>
    ${g.fields.map(f => `
      <div class="drawer-row">
        <div class="drawer-label">${f}</div>
        <div class="drawer-val">${escapeHtml(row[f] ?? '-')}</div>
      </div>
    `).join('')}
  `).join('');

  document.getElementById('detailModal').classList.remove('hidden');
};

// ============================================================================
// CREATE / EDIT / DELETE HANDLERS
// ============================================================================
function openCreateModal() {
  state.crudMode = 'create';
  state.editingId = null;

  const form = document.getElementById('crudForm');
  form.reset();

  const pkInput = form.elements['Nomor Permohonan'];
  pkInput.readOnly = false;

  document.getElementById('crudModalTitle').textContent = I18N[state.lang].modalCreateTitle;
  resetFormTabs();
  document.getElementById('crudModal').classList.remove('hidden');
}

window.openEditModal = function(rowIndex) {
  const row = state.currentRows[rowIndex];
  if (!row) return;

  state.crudMode = 'edit';
  state.editingId = String(row['Nomor Permohonan'] || '').trim();

  const form = document.getElementById('crudForm');
  form.reset();

  Object.keys(row).forEach(key => {
    if (form.elements[key]) {
      form.elements[key].value = row[key] === '-' ? '' : (row[key] ?? '');
    }
  });

  form.elements['Nomor Permohonan'].readOnly = true;
  document.getElementById('crudModalTitle').textContent = I18N[state.lang].modalEditTitle;
  resetFormTabs();
  document.getElementById('crudModal').classList.remove('hidden');
};

function resetFormTabs() {
  document.querySelectorAll('.form-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  document.querySelectorAll('.form-section').forEach((s, i) => s.classList.toggle('hidden', i !== 0));
}

async function handleCrudSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const payload = {};
  formData.forEach((value, key) => {
    payload[key] = value.trim();
  });

  const body = state.crudMode === 'create'
    ? { action: 'create', data: payload }
    : { action: 'update', id: state.editingId, data: payload };

  const saveBtn = document.getElementById('btnSaveCrud');
  saveBtn.disabled = true;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    const json = await res.json();
    if (json.error) throw new Error(json.error);

    document.getElementById('crudModal').classList.add('hidden');
    showToast(state.crudMode === 'create' ? I18N[state.lang].toastSaved : I18N[state.lang].toastUpdated);
    await refreshAll();
  } catch (err) {
    showToast(`Error: ${err.message}`);
  } finally {
    saveBtn.disabled = false;
  }
}

window.confirmDeleteRecord = async function(rowIndex) {
  const row = state.currentRows[rowIndex];
  if (!row) return;

  const id = String(row['Nomor Permohonan'] || '').trim();
  const name = row['Nama Perusahaan'] || id;
  if (!window.confirm(I18N[state.lang].confirmDelete(id, name))) return;

  setLoading(true);
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'delete', id })
    });
    const json = await res.json();
    if (json.error) throw new Error(json.error);

    showToast(I18N[state.lang].toastDeleted);
    await refreshAll();
  } catch (err) {
    showToast(`Delete Error: ${err.message}`);
  } finally {
    setLoading(false);
  }
};

// ============================================================================
// XLSX EXPORT & UTILITIES
// ============================================================================
async function exportCurrentXlsx() {
  setLoading(true);
  try {
    const params = getFilterParams();
    params.set('action', 'list');
    params.set('page', '1');
    params.set('limit', '500');

    const res = await fetch(`${API_URL}?${params.toString()}`);
    const json = await res.json();
    const rows = (json.data || []).map(({ _rowIndex, ...rest }) => rest);

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'IDAK');
    XLSX.writeFile(workbook, `IDAK_Export_${new Date().toISOString().slice(0, 10)}.xlsx`);

    showToast(I18N[state.lang].toastExported);
  } catch (err) {
    showToast(`Export Error: ${err.message}`);
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  document.getElementById('loadingOverlay').classList.toggle('hidden', !isLoading);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
