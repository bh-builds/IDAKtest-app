const API_URL = 'https://script.google.com/macros/s/AKfycbxL6ZLMWtxt6q0nU4ORkclPKIAP2G1oDe9ipV-d7DF_z4umE7Z113r4XZXI2C7xSkSJ/exec';

// ============================================================================
// MAP CONFIGURATION FROM index_dashTB (38 Provinces GeoJSON + geoBoundaries + Relation Sheet)
// ============================================================================
const RELATION_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/1OdGIng8-62Nm8NwNUm3wOT_GVBsMjad03e23Vftuc7M/gviz/tq?tqx=out:csv&gid=0';
const MAPPIVOT_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/1wzvKNeXv5fnHmTCCEFa5oBZUHP3B5SxBaYyjlHKlr4M/gviz/tq?tqx=out:csv&gid=213814933';

const ADM1_URLS = [
  'https://raw.githubusercontent.com/denyherianto/indonesia-geojson-topojson-maps-with-38-provinces/main/GeoJSON/indonesia-38-provinces.geojson',
  'https://cdn.jsdelivr.net/gh/denyherianto/indonesia-geojson-topojson-maps-with-38-provinces@main/GeoJSON/indonesia-38-provinces.geojson'
];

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
    mapHeading: 'Distribusi',
    nationalBadge: 'NASIONAL',
    resetMapBtn: 'Reset',
    resetMapTitle: 'Reset pilihan peta',
    loadingMap: 'Memuat peta...',
    loadingBoundaries: 'Memuat batas wilayah...',
    mapNoteInitial: 'Klik wilayah pada peta untuk menyoroti ringkasan indikator.',
    mapNoteClickProv: 'Klik provinsi pada peta untuk melihat angka ringkasan. ',
    mapNoteClickDist: 'Klik kabupaten/kota pada peta untuk melihat angka ringkasan. ',
    mapMatchedText: (m, v) => `${m} dari ${v} wilayah data cocok dengan batas peta.`,
    mapUnmatchedPrefix: ' Belum cocok: ',
    mapLegendSuffix: '- Abu-abu: data tidak tersedia / nama tidak cocok',
    mapUnavailable: msg => `Peta tidak tersedia: ${msg}. Gunakan tabel rincian wilayah.`,
    leafletUnavailable: 'Leaflet tidak tersedia. Periksa koneksi internet.',
    mapTooltipMetric: 'Total IDAK',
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
    mapHeading: 'Distribution',
    nationalBadge: 'NATIONAL',
    resetMapBtn: 'Reset',
    resetMapTitle: 'Reset map selection',
    loadingMap: 'Loading map...',
    loadingBoundaries: 'Loading administrative boundaries...',
    mapNoteInitial: 'Click an area on the map to highlight indicator summary.',
    mapNoteClickProv: 'Click a province on the map to view summary figures. ',
    mapNoteClickDist: 'Click a district/city on the map to view summary figures. ',
    mapMatchedText: (m, v) => `${m} of ${v} data regions matched map boundaries.`,
    mapUnmatchedPrefix: ' Unmatched: ',
    mapLegendSuffix: '- Gray: data unavailable / unmatched name',
    mapUnavailable: msg => `Map unavailable: ${msg}. Use the regional breakdown table.`,
    leafletUnavailable: 'Leaflet is unavailable. Please check your internet connection.',
    mapTooltipMetric: 'Total IDAK',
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
  allFilteredRows: [],
  dashboardData: null,
  crudMode: 'create',
  editingId: null,
  charts: {}
};

// Map State (exact index_dashTB structure)
let relationRows = [];
let mapPivotRows = [];
let clickedProvince = null;
let clickedDistrict = null;
let leafletMap = null;
let layer = null;
let currentMatchFn = null;
let currentColorFn = null;
let currentValsMap = null;
let currentFitBounds = null;
let mapResizeObserver = null;
let boundaryCache = {};
let pending = {};
let mapRun = 0;
let lastExtent = '';

const fmtNum = x => x == null ? '-' : new Intl.NumberFormat(state.lang === 'en' ? 'en-US' : 'id-ID', { maximumFractionDigits: 2 }).format(x);
const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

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
  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    renderLangFlag();
    applyLanguage();
    if (state.dashboardData) renderCharts(state.dashboardData);
    if (state.activeTab === 'dashboard') drawMap(false);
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

  document.getElementById('btnRefresh').addEventListener('click', () => refreshAll(true));
  document.getElementById('mobReload').addEventListener('click', () => {
    mobilePopup.classList.add('hidden');
    refreshAll(true);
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

  document.getElementById('filterProvinsi').addEventListener('change', () => {
    clickedProvince = null;
    clickedDistrict = null;
    lastExtent = '';
    state.page = 1;
    refreshActiveView();
  });

  ['filterPermodalan', 'filterJenis', 'filterKategori', 'filterExp'].forEach(id => {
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
    clickedProvince = null;
    clickedDistrict = null;
    lastExtent = '';
    state.page = 1;
    refreshActiveView();
  });

  // Reset Map Selection Button (from index_dashTB)
  document.getElementById('resetMap').addEventListener('click', () => {
    if (!clickedProvince && !clickedDistrict) return;
    clickedProvince = null;
    clickedDistrict = null;
    updateMapBadge();
    renderScopedKpis();
    updateMapHighlight();
    if (currentFitBounds) fitMapTightly(currentFitBounds);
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
  document.getElementById('resetMap').title = dict.resetMapTitle;
  updateMapBadge();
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

  if (tabName === 'dashboard' && leafletMap && currentFitBounds && currentFitBounds.isValid()) {
    setTimeout(() => fitMapTightly(currentFitBounds), 100);
  }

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

async function refreshActiveView(forceReloadRelations = false) {
  if (state.activeTab === 'dashboard') {
    await loadDashboardData(false, forceReloadRelations);
  } else {
    await loadTableData();
  }
}

async function refreshAll(forceReloadRelations = false) {
  setLoading(true);
  try {
    await Promise.all([loadDashboardData(true, forceReloadRelations), loadTableData(true)]);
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
  const defaultOption = select.options[0];
  select.innerHTML = '';
  select.appendChild(defaultOption);
  (items || []).forEach(val => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = val;
    select.appendChild(opt);
  });
}

async function loadDashboardData(silent = false, forceReloadRelations = false) {
  if (!silent) setLoading(true);
  try {
    const dashParams = getFilterParams();
    dashParams.set('action', 'dashboard');

    const listParams = getFilterParams();
    listParams.set('action', 'list');
    listParams.set('page', '1');
    listParams.set('limit', '5000');

    const [dashRes, listRes, freshRelations, freshMapPivot] = await Promise.all([
      fetch(`${API_URL}?${dashParams.toString()}`),
      fetch(`${API_URL}?${listParams.toString()}`),
      loadRelationTable(forceReloadRelations),
      loadMapPivotTable(forceReloadRelations)
    ]);

    const dashJson = await dashRes.json();
    const listJson = await listRes.json();
    if (dashJson.error) throw new Error(dashJson.error);
    if (listJson.error) throw new Error(listJson.error);

    relationRows = freshRelations;
    mapPivotRows = freshMapPivot;
    state.dashboardData = dashJson.dashboard;
    state.allFilteredRows = listJson.data || [];

    renderDashboard(dashJson.dashboard);
    await drawMap(true);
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
// MAP ENGINE (EXACT index_dashTB CONFIGURATION FOR ADM1 COL G & ADM2 COL H)
// ============================================================================
const keyNorm = s => String(s || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toUpperCase()
  .replace(/[^A-Z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const provKey = s => {
  const n = keyNorm(s)
    .replace(/ DAERAH ISTIMEWA /g, 'DI')
    .replace(/ PROVINSI /g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (n === 'DIY' || n === 'DI YOGYAKARTA' || n === 'YOGYAKARTA') return 'DI YOGYAKARTA';
  if (n === 'JAKARTA' || n === 'DKI JAKARTA') return 'DKI JAKARTA';
  if (n === 'BANGKA BELITUNG' || n === 'KEPULAUAN BANGKA BELITUNG' || n === 'KEP BANGKA BELITUNG') return 'KEPULAUAN BANGKA BELITUNG';
  if (n === 'MALUT' || n === 'MALUKU UTARA') return 'MALUKU UTARA';
  return n;
};

const adm2Core = s => keyNorm(s)
  .replace(/ (KABUPATEN|KAB|KOTA|CITY|REGENCY|ADMINISTRASI|ADMINISTRATIF|ADM) /g, ' ')
  .replace(/ KEP /g, 'KEPULAUAN')
  .replace(/\s+/g, '')
  .trim();

function parseCsvRows(csvText) {
  const rows = [];
  let row = [], cell = '', inQuotes = false;
  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    if (inQuotes) {
      if (ch === '"' && csvText[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\r') {
        continue;
      } else if (ch === '\n') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

async function loadRelationTable(forceFetch = false) {
  if (!forceFetch && relationRows.length) return relationRows;
  const res = await fetch(RELATION_SHEET_CSV_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error('Tabel relasi peta HTTP ' + res.status);
  const parsed = parseCsvRows(await res.text());
  return parsed.slice(1)
    .map(cols => ({
      mp1: String(cols[0] || '').trim(),
      mp2: String(cols[1] || '').trim(),
      adm1: String(cols[2] || '').trim(),
      adm2: String(cols[3] || '').trim()
    }))
    .filter(r => r.mp1 && r.mp2);
}

async function loadMapPivotTable(forceFetch = false) {
  if (!forceFetch && mapPivotRows.length) return mapPivotRows;
  const res = await fetch(MAPPIVOT_SHEET_CSV_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error('Sheet mappivot HTTP ' + res.status);
  const parsed = parseCsvRows(await res.text());
  if (!parsed.length) return [];

  const headerRow = parsed[0].map(h => String(h || '').trim().toLowerCase());
  const provIdx = headerRow.findIndex(h => h === 'provinsi');
  const distIdx = headerRow.findIndex(h => h === 'kab./kota' || h === 'kab/kota');
  const valIdx = headerRow.findIndex(h => h === 'jumlahsertifikat' || h === 'jumlah sertifikat' || h.includes('sertifikat'));

  const cProv = provIdx >= 0 ? provIdx : 0;
  const cDist = distIdx >= 0 ? distIdx : 1;
  const cVal = valIdx >= 0 ? valIdx : 2;

  let lastProv = '';
  return parsed.slice(1)
    .map(cols => {
      const rawProv = String(cols[cProv] || '').trim();
      if (rawProv && rawProv !== '-' && !/^grand total$/i.test(rawProv)) {
        lastProv = rawProv;
      }
      const p = rawProv || lastProv;
      const d = String(cols[cDist] || '').trim();
      const count = parseFloat(String(cols[cVal] || '0').replace(/[^0-9.-]+/g, '')) || 0;
      return { p, d, count };
    })
    .filter(r => r.p && r.p !== '-' && !/^grand total$/i.test(r.p) && !/^total$/i.test(r.d) && r.count > 0);
}

const shape = f => {
  const p = f?.properties || {};
  return p.PROVINSI || p.provinsi || p.shapeName || p.name || p.WADMPR || '';
};

const districtShape = f => {
  const p = f?.properties || {};
  return p.shapeName || p.WADMKK || p.KAB_KOTA || p.NAME_2 || p.name || shape(f);
};

async function fetchJson(url, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error('GeoJSON HTTP ' + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function boundaries(level) {
  if (boundaryCache[level]) return boundaryCache[level];
  if (!pending[level]) {
    pending[level] = (async () => {
      if (level === 'ADM1') {
        for (const url of ADM1_URLS) {
          try {
            const data = await fetchJson(url);
            if (Array.isArray(data?.features) && data.features.length) {
              return boundaryCache.ADM1 = data.features;
            }
          } catch (err) {
            console.warn('ADM1 mirror failed:', url, err);
          }
        }
      }

      const meta = await fetchJson('https://www.geoboundaries.org/api/current/gbOpen/IDN/' + level + '/');
      const geoUrl = meta.simplifiedGeometryGeoJSON || meta.gjDownloadURL;
      if (!geoUrl) throw new Error('URL GeoJSON ' + level + ' tidak ditemukan');
      const data = await fetchJson(geoUrl, 30000);
      if (!Array.isArray(data?.features) || !data.features.length) {
        throw new Error('Format GeoJSON ' + level + ' tidak valid');
      }
      return boundaryCache[level] = data.features;
    })().finally(() => delete pending[level]);
  }
  return pending[level];
}

function fitMapTightly(bounds) {
  if (!leafletMap || !bounds || !bounds.isValid()) return;
  currentFitBounds = bounds;
  requestAnimationFrame(() => {
    if (!leafletMap || !currentFitBounds || !currentFitBounds.isValid()) return;
    leafletMap.invalidateSize({ animate: false });
    leafletMap.fitBounds(currentFitBounds, { padding: [0, 0], animate: false });
  });
}

function updateMapBadge() {
  const selectedProv = document.getElementById('filterProvinsi').value;
  const isNational = !selectedProv;
  const hasMapClick = Boolean(clickedProvince || clickedDistrict);

  const resetBtn = document.getElementById('resetMap');
  const badge = document.getElementById('mapBadge');
  if (resetBtn) resetBtn.disabled = !hasMapClick;

  if (badge) {
    if (clickedDistrict) {
      badge.textContent = clickedDistrict;
    } else if (clickedProvince) {
      badge.textContent = clickedProvince;
    } else {
      badge.textContent = isNational ? I18N[state.lang].nationalBadge : selectedProv;
    }
  }
}

function isFeatureSelected(name, selectedProv) {
  if (!name) return false;
  return !selectedProv ? name === clickedProvince : name === clickedDistrict;
}

function updateMapHighlight() {
  if (!layer || !currentMatchFn) return;
  const selectedProv = document.getElementById('filterProvinsi').value;
  const borderDefault = cssVar('--map-border') || '#cbd5e1';
  layer.setStyle(feat => {
    const k = currentMatchFn(feat);
    const selected = isFeatureSelected(k, selectedProv);
    const style = { color: selected ? '#E4872D' : borderDefault, weight: selected ? 3 : 1 };
    if (currentColorFn && currentValsMap) {
      style.fillColor = currentColorFn(currentValsMap.get(k));
    }
    return style;
  });
}

// Updates KPI cards when a province or Kab./Kota is clicked on the map
function renderScopedKpis() {
  if (!clickedProvince && !clickedDistrict && state.dashboardData) {
    const kpis = state.dashboardData.kpis || {};
    document.getElementById('kpiTotal').textContent = (kpis.totalRecords || 0).toLocaleString('id-ID');
    document.getElementById('kpiActive').textContent = (kpis.activeCertificates || 0).toLocaleString('id-ID');
    document.getElementById('kpiExpiring').textContent = (kpis.expiringWithin90Days || 0).toLocaleString('id-ID');
    document.getElementById('kpiExpired').textContent = (kpis.expiredCertificates || 0).toLocaleString('id-ID');
    document.getElementById('kpiNominal').textContent = `PNBP: Rp ${(kpis.totalNominalPNBP || 0).toLocaleString('id-ID')}`;
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const in90 = new Date(today);
  in90.setDate(today.getDate() + 90);

  const hasDetailFilter = Boolean(
    document.getElementById('filterSearch').value.trim() ||
    document.getElementById('filterPermodalan').value ||
    document.getElementById('filterJenis').value ||
    document.getElementById('filterKategori').value ||
    document.getElementById('filterExp').value
  );

  const scoped = state.allFilteredRows.filter(r => {
    const p = String(r['Provinsi'] ?? r[6] ?? '').trim();
    const d = String(r['Kab./Kota'] ?? r[7] ?? '').trim();
    if (clickedProvince && p !== clickedProvince && provKey(p) !== provKey(clickedProvince)) return false;
    if (clickedDistrict && d !== clickedDistrict && keyNorm(d) !== keyNorm(clickedDistrict)) return false;
    return true;
  });

  const pivotScopedTotal = (!hasDetailFilter && mapPivotRows.length)
    ? mapPivotRows
        .filter(r => {
          if (clickedProvince && r.p !== clickedProvince && provKey(r.p) !== provKey(clickedProvince)) return false;
          if (clickedDistrict && r.d !== clickedDistrict && keyNorm(r.d) !== keyNorm(clickedDistrict)) return false;
          return true;
        })
        .reduce((sum, r) => sum + r.count, 0)
    : null;

  let active = 0, soon = 0, expired = 0, nominal = 0;
  scoped.forEach(r => {
    const nom = Number(String(r['Nominal'] || 0).replace(/[^\d.-]/g, ''));
    if (Number.isFinite(nom)) nominal += nom;

    const expStr = r['Tgl Exp'];
    if (expStr && expStr !== '-') {
      const expDate = new Date(expStr);
      if (!isNaN(expDate)) {
        if (expDate < today) expired++;
        else if (expDate <= in90) soon++;
        else active++;
      }
    }
  });

  const displayTotal = pivotScopedTotal !== null ? pivotScopedTotal : scoped.length;
  document.getElementById('kpiTotal').textContent = displayTotal.toLocaleString('id-ID');
  document.getElementById('kpiActive').textContent = active.toLocaleString('id-ID');
  document.getElementById('kpiExpiring').textContent = soon.toLocaleString('id-ID');
  document.getElementById('kpiExpired').textContent = expired.toLocaleString('id-ID');
  document.getElementById('kpiNominal').textContent = `PNBP: Rp ${nominal.toLocaleString('id-ID')}`;
}

async function drawMap(force = false) {
  const tr = I18N[state.lang];
  const run = ++mapRun;
  const selectedProv = document.getElementById('filterProvinsi').value;
  const isNational = !selectedProv;

  updateMapBadge();

  if (!window.L) {
    document.getElementById('mapNote').textContent = tr.leafletUnavailable;
    return;
  }

  if (!leafletMap) {
    const mapEl = document.getElementById('map');
    mapEl.textContent = '';
    leafletMap = L.map(mapEl, {
      attributionControl: true,
      zoomControl: false,
      dragging: false,
      tap: false,
      zoomSnap: 0,
      zoomDelta: 0.25,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      keyboard: false,
      bounceAtZoomLimits: false
    }).setView([-2.5, 118], 4.5);
    leafletMap.attributionControl.addAttribution('Batas: 38 Provinsi GeoJSON / geoBoundaries');

    if (window.ResizeObserver && !mapResizeObserver) {
      mapResizeObserver = new ResizeObserver(() => {
        if (leafletMap && currentFitBounds && currentFitBounds.isValid()) {
          leafletMap.invalidateSize({ animate: false });
          leafletMap.fitBounds(currentFitBounds, { padding: [0, 0], animate: false });
        }
      });
      mapResizeObserver.observe(mapEl);
    }
  }

  document.getElementById('mapNote').textContent = tr.loadingBoundaries;

  try {
    [relationRows, mapPivotRows] = await Promise.all([
      loadRelationTable(false),
      loadMapPivotTable(false)
    ]);
    if (run !== mapRun) return;

    const provinces = await boundaries('ADM1');
    if (run !== mapRun) return;

    const hasDetailFilter = Boolean(
      document.getElementById('filterSearch').value.trim() ||
      document.getElementById('filterPermodalan').value ||
      document.getElementById('filterJenis').value ||
      document.getElementById('filterKategori').value ||
      document.getElementById('filterExp').value
    );

    // Primary source: 'mappivot' sheet (Provinsi, Kab./Kota, JumlahSertifikat)
    // Falls back to filtered detail records only when attribute filters (search/permodalan/kategori/exp) are active
    const dataRecords = (!hasDetailFilter && mapPivotRows.length)
      ? mapPivotRows
      : state.allFilteredRows
          .map(r => ({
            p: String(r['Provinsi'] ?? r[6] ?? '').trim(),
            d: String(r['Kab./Kota'] ?? r[7] ?? '').trim(),
            count: 1
          }))
          .filter(r => r.p && r.p !== '-');

    const adm1ToMp1 = new Map();
    const mp1ToAdm1 = new Map();
    const dbProvByKey = new Map();
    dataRecords.forEach(r => {
      dbProvByKey.set(keyNorm(r.p), r.p);
      dbProvByKey.set(provKey(r.p), r.p);
    });

    relationRows.forEach(r => {
      if (!r.mp1) return;
      const actualDbProv = dbProvByKey.get(keyNorm(r.mp1)) || dbProvByKey.get(provKey(r.mp1)) || r.mp1;
      adm1ToMp1.set(keyNorm(r.mp1), actualDbProv);
      adm1ToMp1.set(provKey(r.mp1), actualDbProv);
      if (r.adm1) {
        adm1ToMp1.set(keyNorm(r.adm1), actualDbProv);
        adm1ToMp1.set(provKey(r.adm1), actualDbProv);
        mp1ToAdm1.set(keyNorm(r.mp1), r.adm1);
        mp1ToAdm1.set(provKey(r.mp1), r.adm1);
      }
    });

    let features, scope, match, provinceExtent;

    if (isNational) {
      features = provinces;
      scope = dataRecords;
      match = f => {
        const raw = shape(f);
        return adm1ToMp1.get(keyNorm(raw)) || adm1ToMp1.get(provKey(raw)) || dbProvByKey.get(provKey(raw)) || null;
      };
    } else {
      const selNorm = keyNorm(selectedProv);
      const selCanon = provKey(selectedProv);
      const targetAdm1 = mp1ToAdm1.get(selNorm) || mp1ToAdm1.get(selCanon) || selectedProv;
      const targetAdm1Norm = keyNorm(targetAdm1);
      const targetAdm1Canon = provKey(targetAdm1);

      const pf = provinces.find(f => {
        const raw = shape(f);
        const gNorm = keyNorm(raw);
        const gCanon = provKey(raw);
        return gNorm === targetAdm1Norm ||
               gCanon === targetAdm1Canon ||
               gCanon === selCanon ||
               adm1ToMp1.get(gNorm) === selectedProv ||
               adm1ToMp1.get(gCanon) === selectedProv;
      });
      if (!pf) throw Error('Batas provinsi belum tersedia untuk ' + selectedProv);

      const districtsGeo = await boundaries('ADM2');
      if (run !== mapRun) return;

      scope = dataRecords.filter(r => r.p === selectedProv || provKey(r.p) === selCanon);
      const provRelations = relationRows.filter(r => keyNorm(r.mp1) === selNorm || provKey(r.mp1) === selCanon);

      const dbDistByExact = new Map();
      const dbDistByCore = new Map();
      scope.forEach(r => {
        if (!r.d || r.d === '-') return;
        dbDistByExact.set(keyNorm(r.d), r.d);
        const c = adm2Core(r.d);
        if (!dbDistByCore.has(c)) dbDistByCore.set(c, []);
        if (!dbDistByCore.get(c).includes(r.d)) dbDistByCore.get(c).push(r.d);
      });

      const resolveDbDistrict = mp2 => {
        const exact = dbDistByExact.get(keyNorm(mp2));
        if (exact) return exact;
        const coreMatches = dbDistByCore.get(adm2Core(mp2)) || [];
        if (coreMatches.length === 1) return coreMatches[0];
        if (coreMatches.length > 1) {
          const isKota = /^KOTA /i.test(mp2);
          return coreMatches.find(d => isKota ? /^KOTA /i.test(d) : !/^KOTA /i.test(d)) || coreMatches[0];
        }
        return mp2;
      };

      const adm2ProvinceSets = new Map();
      relationRows.forEach(r => {
        const pCanon = provKey(r.mp1);
        const keys = new Set([keyNorm(r.adm2), keyNorm(r.mp2), adm2Core(r.adm2), adm2Core(r.mp2)].filter(Boolean));
        keys.forEach(k => {
          if (!adm2ProvinceSets.has(k)) adm2ProvinceSets.set(k, new Set());
          adm2ProvinceSets.get(k).add(pCanon);
        });
      });

      const adm2ToMp2List = new Map();
      provRelations.forEach(r => {
        const resolvedDistrict = resolveDbDistrict(r.mp2);
        const keys = new Set([keyNorm(r.adm2), keyNorm(r.mp2), adm2Core(r.adm2), adm2Core(r.mp2)].filter(Boolean));
        keys.forEach(k => {
          if (!adm2ToMp2List.has(k)) adm2ToMp2List.set(k, []);
          if (!adm2ToMp2List.get(k).includes(resolvedDistrict)) adm2ToMp2List.get(k).push(resolvedDistrict);
        });
      });

      const featureToMp2 = new WeakMap();
      features = districtsGeo.filter(f => {
        const rawGeo = districtShape(f);
        const gExact = keyNorm(rawGeo);
        const gCore = adm2Core(rawGeo);
        const candidates = adm2ToMp2List.get(gExact) || adm2ToMp2List.get(gCore);
        if (!candidates || !candidates.length) return false;

        const lookupKey = adm2ToMp2List.has(gExact) ? gExact : gCore;
        const sharedAcrossProvinces = (adm2ProvinceSets.get(lookupKey)?.size || 0) > 1;
        if (sharedAcrossProvinces && window.turf) {
          try {
            if (!turf.booleanPointInPolygon(turf.pointOnFeature(f), pf)) return false;
          } catch {
            return false;
          }
        }

        if (candidates.length === 1) {
          featureToMp2.set(f, candidates[0]);
          return true;
        }

        const geoHasKota = / KOTA /.test(gExact);
        const geoHasKab = / (KAB|KABUPATEN) /.test(gExact);
        if (geoHasKota || geoHasKab) {
          const explicit = candidates.find(c => geoHasKota ? /^KOTA /i.test(c) : !/^KOTA /i.test(c));
          if (explicit) {
            featureToMp2.set(f, explicit);
            return true;
          }
        }

        if (window.turf) {
          const sameNameFeatures = districtsGeo.filter(feat => {
            const fg = districtShape(feat);
            if (keyNorm(fg) !== gExact && adm2Core(fg) !== gCore) return false;
            if (!sharedAcrossProvinces) return true;
            try { return turf.booleanPointInPolygon(turf.pointOnFeature(feat), pf); }
            catch { return false; }
          });
          if (sameNameFeatures.length === 2) {
            const sortedByArea = sameNameFeatures
              .map(feat => ({ feat, area: turf.area(feat) }))
              .sort((a, b) => a.area - b.area);
            const kotaName = candidates.find(c => /^KOTA /i.test(c));
            const kabName = candidates.find(c => !/^KOTA /i.test(c));
            if (kotaName && kabName) {
              featureToMp2.set(sortedByArea[0].feat, kotaName);
              featureToMp2.set(sortedByArea[1].feat, kabName);
              return featureToMp2.has(f);
            }
          }
        }

        featureToMp2.set(f, candidates[0]);
        return true;
      });

      match = f => featureToMp2.get(f) || null;
      if (!features.length) throw Error('Batas kabupaten/kota tidak ditemukan untuk ' + selectedProv);
      provinceExtent = L.geoJSON(pf).getBounds().extend(L.geoJSON(features).getBounds());
    }

    currentMatchFn = match;

    // Aggregate JumlahSertifikat by Provinsi (National) or Kab./Kota (Province selected)
    const vals = new Map();
    scope.forEach(r => {
      const k = isNational ? r.p : r.d;
      if (!k || k === '-' || /^total$/i.test(k)) return;
      vals.set(k, (vals.get(k) || 0) + (Number.isFinite(r.count) ? r.count : 1));
    });

    const nums = [...vals.values()].filter(Number.isFinite);
    const max = Math.max(0, ...nums) || 1;
    const color = v => v == null ? (cssVar('--map-empty') || '#e2e8f0') : v / max > 0.66 ? '#007376' : v / max > 0.33 ? '#16AF97' : (cssVar('--map-low') || '#cceae8');

    currentValsMap = vals;
    currentColorFn = color;

    const matched = new Set();
    if (layer) layer.remove();

    const borderDefault = cssVar('--map-border') || '#cbd5e1';
    layer = L.geoJSON(features, {
      style: feature => {
        const n = match(feature);
        if (n) matched.add(n);
        const selected = isFeatureSelected(n, selectedProv);
        return {
          fillColor: color(vals.get(n)),
          fillOpacity: 0.88,
          color: selected ? '#E4872D' : borderDefault,
          weight: selected ? 3 : 1
        };
      },
      onEachFeature: (feature, l) => {
        const n = match(feature);
        const v = vals.get(n);
        const displayLabel = n || (isNational ? shape(feature) : districtShape(feature));
        l.bindTooltip(
          escapeHtml(displayLabel) + '<br>' +
          escapeHtml(tr.mapTooltipMetric) + ': ' + escapeHtml(fmtNum(v))
        );
        l.on('click', () => {
          if (!n) return;
          if (isNational) {
            clickedProvince = clickedProvince === n ? null : n;
            clickedDistrict = null;
          } else {
            clickedProvince = selectedProv;
            clickedDistrict = clickedDistrict === n ? null : n;
          }
          renderScopedKpis();
          updateMapBadge();
          updateMapHighlight();
        });
      }
    }).addTo(leafletMap);

    const extent = isNational ? 'NASIONAL' : 'PROV:' + selectedProv;
    const bounds = provinceExtent || layer.getBounds();
    if (force || extent !== lastExtent || !currentFitBounds) {
      fitMapTightly(bounds);
      lastExtent = extent;
    }

    const missing = [...vals.keys()].filter(n => !matched.has(n));
    document.getElementById('mapLegend').innerHTML = '<span>0</span><i></i><span>' + escapeHtml(fmtNum(max)) + '</span><span>' + escapeHtml(tr.mapLegendSuffix) + '</span>';
    document.getElementById('mapNote').textContent =
      (isNational ? tr.mapNoteClickProv : tr.mapNoteClickDist) +
      tr.mapMatchedText(matched.size, vals.size) +
      (missing.length ? tr.mapUnmatchedPrefix + missing.join(', ') + '.' : '');
  } catch (e) {
    if (run !== mapRun) return;
    if (layer) { layer.remove(); layer = null; }
    lastExtent = '';
    currentFitBounds = null;
    document.getElementById('mapLegend').textContent = '';
    document.getElementById('mapNote').textContent = tr.mapUnavailable(e.message);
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
    await refreshAll(true);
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
    await refreshAll(true);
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
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 3500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
