const API_URL = 'https://script.google.com/macros/s/AKfycbxL6ZLMWtxt6q0nU4ORkclPKIAP2G1oDe9ipV-d7DF_z4umE7Z113r4XZXI2C7xSkSJ/exec';
const INDONESIA_GEOJSON_URL = 'https://raw.githubusercontent.com/superpikar/indonesia-geojson/master/indonesia-province-simple.json';

async function fetchJsonWithRetry(url, options = {}, retries = 2, delayMs = 700) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, options);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText || ''}`.trim());
      }
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch (_) {
        throw new Error(I18N[state.lang]?.errNetworkApi || 'Invalid JSON response from server.');
      }
    } catch (err) {
      lastErr = err;
      const isNetworkOrTransient =
        err instanceof TypeError ||
        /Failed to fetch|NetworkError|Load failed|HTTP (429|500|502|503|504)/i.test(err?.message || '');
      if (attempt < retries && isNetworkOrTransient) {
        await new Promise(r => setTimeout(r, delayMs * (attempt + 1)));
        continue;
      }
      if (err instanceof TypeError || /Failed to fetch|NetworkError|Load failed/i.test(err?.message || '')) {
        throw new Error(I18N[state.lang]?.errNetworkApi || err.message);
      }
      throw err;
    }
  }
  throw lastErr;
}

// ============================================================================
// SWATCH IMAGE GLOBAL COLOR PALETTE
// ============================================================================
const PALETTE = {
  teal: '#007376',
  mint: '#16AF97',
  emerald: '#43B178',
  cyan: '#06B3BC',
  amber: '#E4872D',
  olive: '#C3B82B',
  lime: '#D2DB2F',
  cream: '#F4F7C2',
  dark: '#111612'
};

// ============================================================================
// BILINGUAL DICTIONARY (ID / EN)
// ============================================================================
const I18N = {
  id: {
    appTitle: 'Monitor',
    appSubtitle: 'Sistem Pemantauan Izin Distribusi Alat Kesehatan',
    tabDashboard: 'Dashboard',
    tabMap: 'Peta',
    tabEdit: 'Daftar',
    btnUpdateData: 'Update Data',
    btnReload: 'Muat Ulang Data',
    btnReloadShort: 'Muat Ulang',
    langSwitchLabel: 'Bahasa: ID / EN',
    btnExport: 'Download',
    btnAdd: 'Tambah Data',
    updateModalTitle: 'Update Data IDAK (Upload Excel)',
    updateModalSub: 'Unggah file Excel Regalkes (.xlsx / .xls) untuk mengganti seluruh isi sheet data (baris 1 judul dilewati, header baris 2).',
    dropzoneLabel: 'Klik untuk memilih file Excel atau seret ke sini',
    dropzoneHint: 'Mendukung format .xlsx dan .xls',
    btnUploadUpsert: 'Upload & Ganti Seluruh Data',
    uploadingSpinner: 'Membaca & Mengganti Data...',
    uploadFileReadError: 'Gagal membaca file dari perangkat.',
    uploadInvalidFormat: 'Format file tidak didukung. Pilih file .xlsx atau .xls.',
    uploadNoLib: 'Library parser Excel gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.',
    uploadNoRows: 'File Excel tidak memiliki header pada baris 2 atau baris data mulai baris 3.',
    uploadSuccessHeadline: 'Penggantian data berhasil! Seluruh data lama telah diganti dengan file Excel (baris 1 judul dilewati, header baris 2).',
    uploadStatUpdated: 'Data Lama Dihapus',
    uploadStatInserted: 'Data Baru Dimuat',
    uploadStatTotal: 'Total Baris',
    uploadTimeLabel: 'Waktu',
    uploadFailedPrefix: 'Gagal',
    searchPlaceholder: 'Cari perusahaan, no. sertifikat, PJT, CDAKB, wilayah...',
    allProvinsi: 'Semua Provinsi',
    allStatusPie: 'Semua Status PIE',
    allCdakb: 'Semua Status CDAKB',
    hasCdakb: 'Memiliki CDAKB',
    noCdakb: 'Belum CDAKB',
    allExp: 'Semua Masa Berlaku',
    expActive: 'Aktif',
    expSoon: 'Akan Kadaluarsa (≤ 90 Hari)',
    expExpired: 'Kadaluarsa',
    btnReset: 'Reset',
    loadingText: 'Memuat data dari server...',
    kpiTotal: 'Total Sertifikat IDAK',
    kpiTotalSub: (pie, cdakb) => `Pemilik Izin Edar: <span class="num">${pie.toLocaleString('id-ID')}</span> • CDAKB: <span class="num">${cdakb.toLocaleString('id-ID')}</span>`,
    kpiActive: 'Sertifikat Aktif',
    kpiActiveSub: 'Masa berlaku masih aktif',
    kpiExpiring: 'Akan Kadaluarsa (≤ 90 Hari)',
    kpiExpiringSub: 'Perlu pemantauan perpanjangan',
    kpiExpired: 'Kadaluarsa',
    kpiExpiredSub: 'Melewati tanggal berakhir',
    chartProvinsi: 'Top 10 Provinsi Persebaran IDAK',
    chartStatusPie: 'Distribusi Status Pemilik Izin Edar (PIE)',
    chartCdakb: 'Kepemilikan Sertifikat CDAKB',
    chartTahun: 'Tren Penerbitan per Tahun',
    chartLabelCount: 'Jumlah',
    chartLabelIssued: 'Terbit',
    cdakbHasLabel: 'Memiliki CDAKB',
    cdakbNoLabel: 'Belum CDAKB',
    pieUnknownLabel: 'Tidak Diketahui',
    mapKpiProv: 'Provinsi Terdata (mapsource)',
    mapKpiProvSub: 'Sebaran tingkat provinsi',
    mapKpiCert: 'Total Jumlah Sertifikat',
    mapKpiCertSub: 'Akumulasi sheet mapsource',
    mapKpiSelected: 'Provinsi Dipilih',
    mapSelectHint: 'Klik Provinsi pada Peta',
    mapSelectSubHint: 'Untuk melihat rincian Kab./Kota',
    mapTooltipCerts: 'Jumlah Sertifikat',
    mapSelectedSub: (count) => `<span class="num">${count.toLocaleString('id-ID')}</span> Sertifikat (mapsource)`,
    mapCardTitle: 'Peta Sebaran Sertifikat IDAK per Provinsi',
    btnResetZoom: 'Reset Peta',
    legendTitle: 'Jumlah Sertifikat',
    drilldownDefaultTitle: 'Ringkasan Provinsi',
    drilldownDefaultSub: 'Klik provinsi di peta atau daftar untuk rincian Kab./Kota',
    drilldownKabSub: 'Rincian Kab./Kota',
    drilldownKabBadge: (kabCount, certTotal) => `<span class="num">${kabCount}</span> Kab/Kota • <span class="num">${certTotal.toLocaleString('id-ID')}</span>`,
    drilldownProvBadge: (provCount) => `<span class="num">${provCount}</span> Provinsi`,
    kabSearchPlaceholder: 'Filter Kab./Kota atau Provinsi...',
    thProvOrKab: 'Provinsi / Kab./Kota',
    thJumlahSertifikat: 'Jumlah',
    rowsPerPage: 'Baris per halaman:',
    thPerusahaan: 'Nama Perusahaan',
    thNoSertifikat: 'Nomor Sertifikat',
    thProvinsi: 'Propinsi Perusahaan',
    thKabKota: 'Kab./Kota Perusahaan',
    thProvGudang: 'Propinsi Gudang',
    thKabGudang: 'Kab./Kota Gudang',
    thPjt: 'PJT',
    thCdakb: 'CDAKB',
    thStatusPie: 'Status PIE',
    thTglTerbit: 'Tgl Terbit',
    thTglExp: 'Tgl Exp',
    thStatus: 'Status',
    thAksi: 'Aksi',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    btnClose: 'Tutup',
    detailSecIdentity: 'Identitas & Perizinan',
    detailSecAddress: 'Alamat Kantor & Gudang',
    detailSubtitlePrefix: 'Nomor Sertifikat',
    modalCreateTitle: 'Tambah Data IDAK',
    modalEditTitle: 'Edit Data IDAK',
    secCompany: '1. Perusahaan & Izin',
    secLocation: '2. Kantor & Gudang',
    lblNoSertifikat: 'Nomor Sertifikat *',
    lblNamaPerusahaan: 'Nama Perusahaan *',
    lblPjtFull: 'PJT (Penanggung Jawab Teknis)',
    lblAlamatPerusahaan: 'Alamat Perusahaan',
    lblAlamatGudang: 'Alamat Gudang',
    btnCancel: 'Batal',
    btnSave: 'Simpan Data',
    footerOrg: 'Direktorat Produksi dan Distribusi Alat Kesehatan — Kementerian Kesehatan Republik Indonesia',
    showingMeta: (start, end, total) => `Menampilkan <span class="num">${start}–${end}</span> dari <span class="num">${total.toLocaleString('id-ID')}</span> data`,
    noData: 'Tidak ada data yang cocok dengan filter.',
    noKabData: 'Tidak ada rincian Kab./Kota untuk provinsi ini.',
    confirmDelete: (id, name) => `Hapus permanen data "${name}" (${id})?`,
    toastSaved: 'Data berhasil disimpan.',
    toastUpdated: 'Data berhasil diperbarui.',
    toastDeleted: 'Data berhasil dihapus.',
    toastExported: 'File XLSX berhasil diunduh.',
    toastNoEditPermission: 'Tidak bisa edit untuk user ini',
    toastUpdateDisabled: 'Fitur Update Data sementara dinonaktifkan',
    loginModalTitle: 'Login Admin',
    loginModalSub: 'Masuk untuk mengakses fitur Update Data (Replace All).',
    lblUsername: 'Username',
    lblPassword: 'Password',
    loginPlaceholderUser: 'Masukkan username',
    loginPlaceholderPass: 'Masukkan password',
    btnLogin: 'Masuk',
    loginVerifying: 'Memverifikasi...',
    loginSuccess: 'Login berhasil.',
    loginFailed: 'Username atau password salah.',
    loginRequired: 'Silakan login terlebih dahulu untuk melakukan Update Data.',
    btnLogout: 'Logout',
    toastLoggedOut: 'Berhasil logout.',
    errNetworkApi: 'Gagal terhubung ke server Apps Script (periksa koneksi internet atau izin akses deployment Web App).',
    errGeoJsonLayer: 'Layer batas peta gagal dimuat; ringkasan & rincian wilayah tetap ditampilkan.'
  },
  en: {
    appTitle: 'Monitor',
    appSubtitle: 'Medical Device Distribution License Monitoring System',
    tabDashboard: 'Dashboard',
    tabMap: 'Distribution Map',
    tabEdit: 'Records',
    btnUpdateData: 'Update Data',
    btnReload: 'Reload Data',
    btnReloadShort: 'Reload',
    langSwitchLabel: 'Language: ID / EN',
    btnExport: 'Download',
    btnAdd: 'Add Record',
    updateModalTitle: 'Update IDAK Data (Excel Upload)',
    updateModalSub: 'Upload Regalkes Excel export (.xlsx / .xls) to fully replace the data sheet (row 1 title skipped, row 2 headers).',
    dropzoneLabel: 'Click to select an Excel file or drag and drop here',
    dropzoneHint: 'Supports .xlsx and .xls formats',
    btnUploadUpsert: 'Upload & Replace All Data',
    uploadingSpinner: 'Reading & Replacing Data...',
    uploadFileReadError: 'Failed to read file from device.',
    uploadInvalidFormat: 'Unsupported file format. Please select a .xlsx or .xls file.',
    uploadNoLib: 'Excel parser library failed to load. Check your internet connection and reload the page.',
    uploadNoRows: 'Excel file does not contain headers on row 2 or data rows starting on row 3.',
    uploadSuccessHeadline: 'Data replaced successfully! All previous rows were replaced with the uploaded Excel file (row 1 title skipped, row 2 headers).',
    uploadStatUpdated: 'Previous Rows Cleared',
    uploadStatInserted: 'New Rows Loaded',
    uploadStatTotal: 'Total Rows',
    uploadTimeLabel: 'Time',
    uploadFailedPrefix: 'Failed',
    searchPlaceholder: 'Search company, certificate no., PJT, CDAKB, region...',
    allProvinsi: 'All Provinces',
    allStatusPie: 'All PIE Statuses',
    allCdakb: 'All CDAKB Statuses',
    hasCdakb: 'Has CDAKB',
    noCdakb: 'No CDAKB',
    allExp: 'All Validity Statuses',
    expActive: 'Active',
    expSoon: 'Expiring Soon (≤ 90 Days)',
    expExpired: 'Expired',
    btnReset: 'Reset',
    loadingText: 'Fetching data from server...',
    kpiTotal: 'Total IDAK Certificates',
    kpiTotalSub: (pie, cdakb) => `Marketing Auth. Holder (PIE): <span class="num">${pie.toLocaleString('en-US')}</span> • CDAKB: <span class="num">${cdakb.toLocaleString('en-US')}</span>`,
    kpiActive: 'Active Certificates',
    kpiActiveSub: 'Currently valid licenses',
    kpiExpiring: 'Expiring Soon (≤ 90 Days)',
    kpiExpiringSub: 'Requires renewal follow-up',
    kpiExpired: 'Expired',
    kpiExpiredSub: 'Past expiration date',
    chartProvinsi: 'Top 10 Provinces by IDAK Distribution',
    chartStatusPie: 'Marketing Authorization Holder (PIE) Status',
    chartCdakb: 'CDAKB Certificate Ownership',
    chartTahun: 'Annual Issuance Trend',
    chartLabelCount: 'Count',
    chartLabelIssued: 'Issued',
    cdakbHasLabel: 'Has CDAKB',
    cdakbNoLabel: 'No CDAKB',
    pieUnknownLabel: 'Unknown',
    mapKpiProv: 'Mapped Provinces (mapsource)',
    mapKpiProvSub: 'Province-level coverage',
    mapKpiCert: 'Total Certificates',
    mapKpiCertSub: 'Summed from mapsource sheet',
    mapKpiSelected: 'Selected Province',
    mapSelectHint: 'Click a Province on Map',
    mapSelectSubHint: 'To view Regency/City breakdown',
    mapTooltipCerts: 'Certificates',
    mapSelectedSub: (count) => `<span class="num">${count.toLocaleString('en-US')}</span> Certificates (mapsource)`,
    mapCardTitle: 'IDAK Certificate Distribution Map by Province',
    btnResetZoom: 'Reset Map',
    legendTitle: 'Certificate Count',
    drilldownDefaultTitle: 'Province Summary',
    drilldownDefaultSub: 'Click a province on the map or list for Regency/City details',
    drilldownKabSub: 'Regency/City breakdown',
    drilldownKabBadge: (kabCount, certTotal) => `<span class="num">${kabCount}</span> Regencies/Cities • <span class="num">${certTotal.toLocaleString('en-US')}</span>`,
    drilldownProvBadge: (provCount) => `<span class="num">${provCount}</span> Provinces`,
    kabSearchPlaceholder: 'Filter Regency/City or Province...',
    thProvOrKab: 'Province / Regency-City',
    thJumlahSertifikat: 'Count',
    rowsPerPage: 'Rows per page:',
    thPerusahaan: 'Company Name',
    thNoSertifikat: 'Certificate No.',
    thProvinsi: 'Company Province',
    thKabKota: 'Company Regency/City',
    thProvGudang: 'Warehouse Province',
    thKabGudang: 'Warehouse Regency/City',
    thPjt: 'PJT',
    thCdakb: 'CDAKB',
    thStatusPie: 'PIE Status',
    thTglTerbit: 'Issue Date',
    thTglExp: 'Expiry Date',
    thStatus: 'Validity',
    thAksi: 'Actions',
    prev: 'Previous',
    next: 'Next',
    btnClose: 'Close',
    detailSecIdentity: 'Identity & Licensing',
    detailSecAddress: 'Office & Warehouse Address',
    detailSubtitlePrefix: 'Certificate No.',
    modalCreateTitle: 'Add IDAK Record',
    modalEditTitle: 'Edit IDAK Record',
    secCompany: '1. Company & License',
    secLocation: '2. Office & Warehouse',
    lblNoSertifikat: 'Certificate Number *',
    lblNamaPerusahaan: 'Company Name *',
    lblPjtFull: 'PJT (Technical Person in Charge)',
    lblAlamatPerusahaan: 'Company Address',
    lblAlamatGudang: 'Warehouse Address',
    btnCancel: 'Cancel',
    btnSave: 'Save Record',
    footerOrg: 'Directorate of Medical Device Production and Distribution — Ministry of Health of the Republic of Indonesia',
    showingMeta: (start, end, total) => `Showing <span class="num">${start}–${end}</span> of <span class="num">${total.toLocaleString('en-US')}</span> records`,
    noData: 'No records match the active filters.',
    noKabData: 'No Regency/City records found for this province.',
    confirmDelete: (id, name) => `Permanently delete "${name}" (${id})?`,
    toastSaved: 'Record created successfully.',
    toastUpdated: 'Record updated successfully.',
    toastDeleted: 'Record deleted successfully.',
    toastExported: 'XLSX file downloaded.',
    toastNoEditPermission: 'Editing is disabled for this user',
    toastUpdateDisabled: 'Update Data feature is temporarily disabled',
    loginModalTitle: 'Admin Login',
    loginModalSub: 'Sign in to access Update Data (Replace All).',
    lblUsername: 'Username',
    lblPassword: 'Password',
    loginPlaceholderUser: 'Enter username',
    loginPlaceholderPass: 'Enter password',
    btnLogin: 'Sign In',
    loginVerifying: 'Verifying...',
    loginSuccess: 'Signed in successfully.',
    loginFailed: 'Invalid username or password.',
    loginRequired: 'Please sign in first to update data.',
    btnLogout: 'Logout',
    toastLoggedOut: 'Signed out successfully.',
    errNetworkApi: 'Failed to connect to Apps Script server (check internet connection or Web App deployment access).',
    errGeoJsonLayer: 'Map boundary layer failed to load; province summary and breakdown remain available.'
  }
};

// ============================================================================
// APPLICATION STATE
// ============================================================================
const UPDATE_DATA_ENABLED = true;

const state = {
  lang: 'id',
  activeTab: 'dashboard',
  page: 1,
  limit: 50,
  total: 0,
  totalPages: 1,
  currentRows: [],
  dashboardData: null,
  mapData: null,
  selectedProvinceKey: null,
  selectedProvinceLabel: null,
  leafletMap: null,
  geoJsonLayer: null,
  geoJsonCache: null,
  crudMode: 'create',
  editingId: null,
  charts: {},
  auth: {
    token: sessionStorage.getItem('monidak_auth_token') || null,
    username: sessionStorage.getItem('monidak_auth_user') || null
  }
};

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderLangFlag();
  applyLanguage();
  updateAuthUI();
  bindEvents();
  initLoad();
});

async function initLoad() {
  setLoading(true);
  try {
    await refreshActiveView();
    await loadFilterOptions();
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
    if (state.dashboardData) renderDashboard(state.dashboardData);
    if (state.mapData) {
      renderDrilldownPanel();
      if (state.geoJsonLayer) initOrUpdateLeafletMap();
    }
    renderTable();
  };

  document.getElementById('langToggle').addEventListener('click', toggleLangHandler);

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobilePopup = document.getElementById('mobileMenuPopup');

  const mobLangBtn = document.getElementById('mobLang');
  if (mobLangBtn) {
    mobLangBtn.addEventListener('click', () => {
      mobilePopup.classList.add('hidden');
      toggleLangHandler();
    });
  }

  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
      mobilePopup.classList.add('hidden');
    });
  });

  mobileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobilePopup.classList.toggle('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!mobilePopup.contains(e.target) && !mobileBtn.contains(e.target)) {
      mobilePopup.classList.add('hidden');
    }
  });

  // Update Data Popup triggers (Desktop & Mobile) — temporarily disabled when UPDATE_DATA_ENABLED is false
  const btnOpenUpdate = document.getElementById('btnOpenUpdatePopup');
  const mobOpenUpdate = document.getElementById('mobUpdateData');
  if (btnOpenUpdate) {
    btnOpenUpdate.addEventListener('click', () => {
      if (!UPDATE_DATA_ENABLED) {
        showToast(I18N[state.lang].toastUpdateDisabled, 'amber');
        return;
      }
      requestUpdateDataAccess();
    });
  }
  if (mobOpenUpdate) {
    mobOpenUpdate.addEventListener('click', () => {
      mobilePopup.classList.add('hidden');
      if (!UPDATE_DATA_ENABLED) {
        showToast(I18N[state.lang].toastUpdateDisabled, 'amber');
        return;
      }
      requestUpdateDataAccess();
    });
  }

  document.getElementById('btnCloseUpdateModalX').addEventListener('click', () => closeUpdateDataModal());
  document.getElementById('btnCloseUpdateModalFooter').addEventListener('click', () => closeUpdateDataModal());
  initExcelUploadHandlers();
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);

  const btnLogout = document.getElementById('btnLogout');
  if (btnLogout) btnLogout.addEventListener('click', handleLogout);

  const mobLogout = document.getElementById('mobLogout');
  if (mobLogout) {
    mobLogout.addEventListener('click', () => {
      mobilePopup.classList.add('hidden');
      handleLogout();
    });
  }

  const btnTogglePwd = document.getElementById('btnToggleLoginPassword');
  if (btnTogglePwd) {
    btnTogglePwd.addEventListener('click', () => {
      const pwdInput = document.getElementById('loginPassword');
      if (!pwdInput) return;
      const isPassword = pwdInput.type === 'password';
      pwdInput.type = isPassword ? 'text' : 'password';
      btnTogglePwd.innerHTML = isPassword
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
    });
  }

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

  document.getElementById('btnOpenCreate').addEventListener('click', () => {
    showToast(I18N[state.lang].toastNoEditPermission, 'amber');
  });

  let searchTimer;
  document.getElementById('filterSearch').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.page = 1;
      refreshActiveView();
    }, 400);
  });

  ['filterProvinsi', 'filterStatusPie', 'filterCdakb', 'filterExp'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => {
      state.page = 1;
      refreshActiveView();
    });
  });

  document.getElementById('btnResetFilters').addEventListener('click', () => {
    document.getElementById('filterSearch').value = '';
    document.getElementById('filterProvinsi').value = '';
    document.getElementById('filterStatusPie').value = '';
    document.getElementById('filterCdakb').value = '';
    document.getElementById('filterExp').value = '';
    state.page = 1;
    refreshActiveView();
  });

  document.getElementById('btnResetMapZoom').addEventListener('click', () => {
    state.selectedProvinceKey = null;
    state.selectedProvinceLabel = null;
    document.getElementById('kabSearchInput').value = '';
    updateMapSelectionUI();
    if (state.geoJsonLayer) {
      state.geoJsonLayer.eachLayer(layer => state.geoJsonLayer.resetStyle(layer));
    }
    if (state.leafletMap) {
      state.leafletMap.invalidateSize();
      const bounds = state.geoJsonLayer && state.geoJsonLayer.getBounds();
      if (bounds && bounds.isValid()) {
        state.leafletMap.fitBounds(bounds, { padding: [18, 18], animate: true });
      } else {
        state.leafletMap.fitBounds([[-11.2, 94.8], [6.2, 141.2]], { padding: [18, 18], animate: true });
      }
    }
    renderDrilldownPanel();
  });

  document.getElementById('kabSearchInput').addEventListener('input', () => {
    renderDrilldownPanel();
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
// UPDATE DATA MODAL (SELF-CONTAINED EXCEL PARSER & UPSERT POST)
// ============================================================================
let selectedExcelFile = null;
let uploadDidMutateData = false;

function requestUpdateDataAccess() {
  if (state.auth && state.auth.token) {
    openUpdateDataModal();
    return;
  }
  openLoginModal();
}

function openLoginModal() {
  const form = document.getElementById('loginForm');
  const errBox = document.getElementById('loginErrorBox');
  const btn = document.getElementById('btnLoginSubmit');
  const btnText = document.getElementById('btnLoginSubmitText');
  if (form) form.reset();
  const pwdInput = document.getElementById('loginPassword');
  if (pwdInput) pwdInput.type = 'password';
  if (errBox) {
    errBox.classList.add('hidden');
    errBox.textContent = '';
  }
  if (btn) btn.disabled = false;
  if (btnText) btnText.textContent = I18N[state.lang].btnLogin;
  document.getElementById('loginModal').classList.remove('hidden');
  setTimeout(() => {
    const userEl = document.getElementById('loginUsername');
    if (userEl) userEl.focus();
  }, 60);
}

function updateAuthUI() {
  const isLoggedIn = Boolean(state.auth && state.auth.token);
  const btnLogout = document.getElementById('btnLogout');
  const mobLogout = document.getElementById('mobLogout');
  if (btnLogout) btnLogout.classList.toggle('hidden', !isLoggedIn);
  if (mobLogout) mobLogout.classList.toggle('hidden', !isLoggedIn);
}

function clearAuthSession() {
  state.auth.token = null;
  state.auth.username = null;
  sessionStorage.removeItem('monidak_auth_token');
  sessionStorage.removeItem('monidak_auth_user');
  updateAuthUI();
}

function handleLogout() {
  clearAuthSession();
  const updateModal = document.getElementById('updateDataModal');
  if (updateModal) updateModal.classList.add('hidden');
  showToast(I18N[state.lang].toastLoggedOut);
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errBox = document.getElementById('loginErrorBox');
  const btn = document.getElementById('btnLoginSubmit');
  const btnText = document.getElementById('btnLoginSubmitText');

  errBox.classList.add('hidden');
  btn.disabled = true;
  btnText.textContent = I18N[state.lang].loginVerifying;

  try {
    const json = await fetchJsonWithRetry(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'login',
        username,
        password
      })
    }, 1);

    if (json.error || !json.token) {
      throw new Error(json.error || I18N[state.lang].loginFailed);
    }

    state.auth.token = json.token;
    state.auth.username = json.username || username;
    sessionStorage.setItem('monidak_auth_token', state.auth.token);
    sessionStorage.setItem('monidak_auth_user', state.auth.username);
    updateAuthUI();

    document.getElementById('loginModal').classList.add('hidden');
    showToast(I18N[state.lang].loginSuccess);
    openUpdateDataModal();
  } catch (err) {
    errBox.textContent = err && err.message ? err.message : I18N[state.lang].loginFailed;
    errBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btnText.textContent = I18N[state.lang].btnLogin;
  }
}

function openUpdateDataModal() {
  uploadDidMutateData = false;
  resetExcelUploadUI();
  document.getElementById('updateDataModal').classList.remove('hidden');
}

function closeUpdateDataModal() {
  document.getElementById('updateDataModal').classList.add('hidden');
  if (uploadDidMutateData) {
    uploadDidMutateData = false;
    refreshAll();
  }
}

function resetExcelUploadUI() {
  selectedExcelFile = null;
  const fileInput = document.getElementById('excelFileInput');
  const filePill = document.getElementById('excelFilePill');
  const resultBox = document.getElementById('excelUploadResultBox');
  const btnUpload = document.getElementById('btnExcelUploadSubmit');
  const btnText = document.getElementById('btnExcelUploadText');

  if (fileInput) fileInput.value = '';
  if (filePill) filePill.classList.add('hidden');
  if (resultBox) {
    resultBox.className = 'upload-result-box hidden';
    resultBox.innerHTML = '';
  }
  if (btnUpload) btnUpload.disabled = true;
  if (btnText) btnText.textContent = I18N[state.lang].btnUploadUpsert;
}

function initExcelUploadHandlers() {
  const fileInput = document.getElementById('excelFileInput');
  const dropzone = document.getElementById('excelDropzone');
  const btnUpload = document.getElementById('btnExcelUploadSubmit');

  if (!fileInput || !dropzone || !btnUpload) return;

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleExcelFileSelection(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleExcelFileSelection(e.target.files[0]);
    }
  });

  btnUpload.addEventListener('click', processAndPostExcelFile);
}

function handleExcelFileSelection(file) {
  const filePill = document.getElementById('excelFilePill');
  const fileNameEl = document.getElementById('excelSelectedFileName');
  const fileSizeEl = document.getElementById('excelSelectedFileSize');
  const resultBox = document.getElementById('excelUploadResultBox');
  const btnUpload = document.getElementById('btnExcelUploadSubmit');

  if (!/\.(xlsx|xls)$/i.test(file.name)) {
    showExcelUploadError(I18N[state.lang].uploadInvalidFormat);
    return;
  }

  selectedExcelFile = file;
  fileNameEl.textContent = file.name;
  fileSizeEl.textContent = `${(file.size / 1024).toFixed(1)} KB`;
  filePill.classList.remove('hidden');
  resultBox.classList.add('hidden');
  btnUpload.disabled = false;
}

function isHtmlDisguisedXls_(uint8Array) {
  const sampleLen = Math.min(uint8Array.length, 1024);
  let head = '';
  for (let i = 0; i < sampleLen; i++) {
    head += String.fromCharCode(uint8Array[i]);
  }
  const lower = head.trimStart().toLowerCase();
  return lower.startsWith('<html') || lower.startsWith('<!doctype html') || lower.includes('<table');
}

function cleanExcelCellText_(val) {
  if (val === undefined || val === null) return '';
  let s = String(val);
  // Normalize literal or decoded <br> tags left by legacy HTML-.xls exports
  s = s.replace(/<br\s*\/?>/gi, ' ');
  s = s.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  // Strip Excel text-forcing leading apostrophe (e.g. CDAKB "'812010386351600090009")
  if (s.length > 1 && s.charAt(0) === "'" && /^\d+$/.test(s.slice(1))) {
    s = s.slice(1);
  }
  return s;
}

function parseHtmlXlsToRows2D_(uint8Array) {
  const decoder = new TextDecoder('iso-8859-1');
  const htmlText = decoder.decode(uint8Array);
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, 'text/html');
  const tables = Array.from(doc.querySelectorAll('table'));

  if (tables.length === 0) {
    throw new Error('File .xls berbasis HTML tidak memiliki tabel data.');
  }

  // Pick the table whose rows contain the "Nomor Sertifikat" header (fallback to largest table)
  let targetTable = null;
  let headerRowIdx = -1;

  for (const tbl of tables) {
    const trs = Array.from(tbl.querySelectorAll('tr'));
    for (let i = 0; i < Math.min(trs.length, 10); i++) {
      const cells = Array.from(trs[i].querySelectorAll('th, td')).map(c => cleanExcelCellText_(c.textContent));
      if (cells.some(c => c.toLowerCase() === 'nomor sertifikat')) {
        targetTable = tbl;
        headerRowIdx = i;
        break;
      }
    }
    if (targetTable) break;
  }

  if (!targetTable) {
    targetTable = tables.reduce((best, tbl) =>
      tbl.querySelectorAll('tr').length > best.querySelectorAll('tr').length ? tbl : best
    , tables[0]);
    headerRowIdx = 0;
  }

  const trs = Array.from(targetTable.querySelectorAll('tr')).slice(headerRowIdx);
  const rows2D = [];
  for (const tr of trs) {
    const cells = Array.from(tr.querySelectorAll('th, td')).map(c => cleanExcelCellText_(c.textContent));
    if (cells.some(c => c !== '')) {
      rows2D.push(cells);
    }
  }
  return rows2D;
}

function normalizeSpreadsheetRows2D_(rawRows2D) {
  if (!Array.isArray(rawRows2D) || rawRows2D.length < 2) return [];
  // Dynamically find header row containing "Nomor Sertifikat" (fallback to index 1 for legacy title row)
  let headerIdx = -1;
  for (let i = 0; i < Math.min(rawRows2D.length, 10); i++) {
    const row = rawRows2D[i];
    if (Array.isArray(row) && row.some(c => cleanExcelCellText_(c).toLowerCase() === 'nomor sertifikat')) {
      headerIdx = i;
      break;
    }
  }
  if (headerIdx === -1) headerIdx = 1;

  return rawRows2D.slice(headerIdx).map(row =>
    Array.isArray(row) ? row.map(cleanExcelCellText_) : []
  ).filter(row => row.some(c => c !== ''));
}

function processAndPostExcelFile() {
  if (!selectedExcelFile) return;

  const btnUpload = document.getElementById('btnExcelUploadSubmit');
  const btnText = document.getElementById('btnExcelUploadText');
  const resultBox = document.getElementById('excelUploadResultBox');

  btnUpload.disabled = true;
  btnText.innerHTML = `<span class="upload-spinner"></span> ${escapeHtml(I18N[state.lang].uploadingSpinner)}`;
  resultBox.classList.add('hidden');

  const fileName = selectedExcelFile.name;
  const reader = new FileReader();

  reader.onload = async function(evt) {
    try {
      const data = new Uint8Array(evt.target.result);
      let rows2D = [];

      if (isHtmlDisguisedXls_(data)) {
        // Direct parse for legacy HTML-based .xls exports (e.g. Rekapitulasi IDAK) — no conversion/repair needed
        rows2D = parseHtmlXlsToRows2D_(data);
      } else {
        if (typeof XLSX === 'undefined') {
          throw new Error(I18N[state.lang].uploadNoLib);
        }
        const workbook = XLSX.read(data, { type: 'array', cellDates: false });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const rawRows2D = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          defval: '',
          raw: false
        });
        rows2D = normalizeSpreadsheetRows2D_(rawRows2D);
      }

      if (!rows2D || rows2D.length < 2) {
        btnUpload.disabled = false;
        btnText.textContent = I18N[state.lang].btnUploadUpsert;
        showExcelUploadError(I18N[state.lang].uploadNoRows);
        return;
      }

      const json = await fetchJsonWithRetry(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'upsert_excel',
          mode: 'replace',
          authToken: state.auth.token || '',
          fileName,
          rows: rows2D,
          row1Skipped: true
        })
      }, 1);
      if (json.error) {
        if (/unauthorized|login|token/i.test(json.error)) {
          clearAuthSession();
          closeUpdateDataModal();
          openLoginModal();
        }
        throw new Error(json.error);
      }

      btnText.textContent = I18N[state.lang].btnUploadUpsert;
      showExcelUploadSuccess(json);
      selectedExcelFile = null;
      document.getElementById('excelFileInput').value = '';
      document.getElementById('excelFilePill').classList.add('hidden');
      uploadDidMutateData = true;
    } catch (err) {
      btnUpload.disabled = false;
      btnText.textContent = I18N[state.lang].btnUploadUpsert;
      showExcelUploadError(err && err.message ? err.message : String(err));
    }
  };

  reader.onerror = function() {
    btnUpload.disabled = false;
    btnText.textContent = I18N[state.lang].btnUploadUpsert;
    showExcelUploadError(I18N[state.lang].uploadFileReadError);
  };

  reader.readAsArrayBuffer(selectedExcelFile);
}

function showExcelUploadSuccess(res) {
  const dict = I18N[state.lang];
  const locale = state.lang === 'en' ? 'en-US' : 'id-ID';
  const resultBox = document.getElementById('excelUploadResultBox');
  resultBox.className = 'upload-result-box success';
  resultBox.innerHTML = `
    <div><strong>${escapeHtml(dict.uploadSuccessHeadline)}</strong></div>
    <div class="upload-stats-grid">
      <div class="upload-stat-card">
        <div class="upload-stat-val">${Number(res.previousRows !== undefined ? res.previousRows : (res.updated || 0)).toLocaleString(locale)}</div>
        <div class="upload-stat-lbl">${escapeHtml(dict.uploadStatUpdated)}</div>
      </div>
      <div class="upload-stat-card">
        <div class="upload-stat-val">${Number(res.replaced !== undefined ? res.replaced : (res.inserted || 0)).toLocaleString(locale)}</div>
        <div class="upload-stat-lbl">${escapeHtml(dict.uploadStatInserted)}</div>
      </div>
      <div class="upload-stat-card">
        <div class="upload-stat-val">${Number(res.total || 0).toLocaleString(locale)}</div>
        <div class="upload-stat-lbl">${escapeHtml(dict.uploadStatTotal)}</div>
      </div>
    </div>
    <div class="upload-meta-note">
      Key: <span class="num">${escapeHtml(res.keyColumn || '-')}</span> &bull; ${escapeHtml(dict.uploadTimeLabel)}: <span class="num">${escapeHtml(res.timestamp || '-')}</span>
    </div>
  `;
}

function showExcelUploadError(msg) {
  const resultBox = document.getElementById('excelUploadResultBox');
  resultBox.className = 'upload-result-box error';
  resultBox.textContent = `${I18N[state.lang].uploadFailedPrefix}: ${msg}`;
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
  updateMapSelectionUI();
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
  document.getElementById('view-map').classList.toggle('hidden', tabName !== 'map');
  document.getElementById('view-data').classList.toggle('hidden', tabName !== 'data');

  // Show global record filters exclusively on the Daftar tab
  document.getElementById('globalFilterSection').classList.toggle('hidden', tabName !== 'data');

  if (tabName === 'map') {
    loadMapView();
  } else {
    refreshActiveView();
  }
}

function getFilterParams() {
  const params = new URLSearchParams();
  const q = document.getElementById('filterSearch').value.trim();
  const provinsi = document.getElementById('filterProvinsi').value;
  const statusPie = document.getElementById('filterStatusPie').value;
  const cdakbStatus = document.getElementById('filterCdakb').value;
  const expStatus = document.getElementById('filterExp').value;

  if (q) params.set('q', q);
  if (provinsi) params.set('provinsi', provinsi);
  if (statusPie) params.set('statusPie', statusPie);
  if (cdakbStatus) params.set('cdakbStatus', cdakbStatus);
  if (expStatus) params.set('expStatus', expStatus);

  return params;
}

async function refreshActiveView() {
  if (state.activeTab === 'dashboard') {
    await loadDashboardData(false);
  } else if (state.activeTab === 'map') {
    await loadMapView(false);
  } else {
    await loadTableData(false);
  }
}

async function refreshAll() {
  const refreshBtns = [document.getElementById('btnRefresh'), document.getElementById('mobReload')];
  refreshBtns.forEach(b => b && b.classList.add('is-spinning'));
  setLoading(true);
  try {
    state.mapData = null;
    await refreshActiveView();
    await loadFilterOptions();
    if (state.activeTab !== 'dashboard') await loadDashboardData(true);
    if (state.activeTab !== 'data') await loadTableData(true);
  } finally {
    setLoading(false);
    refreshBtns.forEach(b => b && b.classList.remove('is-spinning'));
  }
}

async function loadFilterOptions() {
  try {
    const json = await fetchJsonWithRetry(`${API_URL}?action=filters`);
    if (!json.filters) return;

    populateSelect('filterProvinsi', json.filters.provinsi);
    populateSelect('filterStatusPie', json.filters.statusPie);
  } catch (err) {
    console.warn('Filter options fetch warning:', err);
  }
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
    const dashJson = await fetchJsonWithRetry(`${API_URL}?action=dashboard`);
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

    const json = await fetchJsonWithRetry(`${API_URL}?${params.toString()}`);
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
// DASHBOARD & CHARTS RENDERING (SOURCE: 'data')
// ============================================================================
function renderDashboard(dash) {
  const kpis = dash.kpis || {};
  document.getElementById('kpiTotal').textContent = (kpis.totalRecords || 0).toLocaleString('id-ID');
  document.getElementById('kpiActive').textContent = (kpis.activeCertificates || 0).toLocaleString('id-ID');
  document.getElementById('kpiExpiring').textContent = (kpis.expiringWithin90Days || 0).toLocaleString('id-ID');
  document.getElementById('kpiExpired').textContent = (kpis.expiredCertificates || 0).toLocaleString('id-ID');
  document.getElementById('kpiSubMeta').innerHTML =
    `Pemilik Izin Edar: <span class="num">${(kpis.pemilikIzinEdarCount || 0).toLocaleString('id-ID')}</span> • CDAKB: <span class="num">${(kpis.cdakbCount || 0).toLocaleString('id-ID')}</span>`;

  renderCharts(dash);
}

function renderCharts(dash) {
  const charts = dash.charts || {};
  Object.values(state.charts).forEach(c => c.destroy());

  const sansFont = "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
  const monoFont = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

  if (typeof Chart !== 'undefined' && Chart.defaults) {
    Chart.defaults.font.family = sansFont;
    Chart.defaults.color = '#475569';
  }

  const baseTooltip = {
    titleFont: { family: sansFont, size: 12, weight: '700' },
    bodyFont: { family: monoFont, size: 12, weight: '600' },
    callbacks: {
      label: (ctx) => {
        const label = ctx.dataset.label ? `${ctx.dataset.label}: ` : '';
        const val = typeof ctx.parsed === 'object'
          ? (ctx.parsed.x !== undefined && ctx.chart.options.indexAxis === 'y' ? ctx.parsed.x : ctx.parsed.y)
          : ctx.parsed;
        return `${label}${Number(val || 0).toLocaleString('id-ID')}`;
      }
    }
  };

  // 1. Top 10 Provinsi Persebaran IDAK
  const topProv = charts.topProvinsi || [];
  state.charts.prov = new Chart(document.getElementById('chartProvinsi'), {
    type: 'bar',
    data: {
      labels: topProv.map(p => p.name),
      datasets: [{
        label: 'IDAK',
        data: topProv.map(p => p.count),
        backgroundColor: PALETTE.teal,
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: {
            font: { family: monoFont, size: 11, weight: '600' },
            callback: (v) => Number(v).toLocaleString('id-ID')
          }
        },
        y: {
          ticks: {
            font: { family: sansFont, size: 11, weight: '600' }
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: baseTooltip
      }
    }
  });

  // 2. Distribusi STATUS PIE
  const pieObj = charts.byStatusPie || {};
  state.charts.pie = new Chart(document.getElementById('chartStatusPie'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(pieObj),
      datasets: [{
        data: Object.values(pieObj),
        backgroundColor: [
          PALETTE.teal,
          PALETTE.amber,
          PALETTE.mint,
          PALETTE.cyan
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            font: { family: sansFont, size: 11, weight: '600' }
          }
        },
        tooltip: baseTooltip
      }
    }
  });

  // 3. Kepemilikan Sertifikat CDAKB
  const cdakbObj = charts.byCdakbStatus || {};
  const cdakbLabels = Object.keys(cdakbObj).map(k => {
    if (k === 'Memiliki CDAKB') return I18N[state.lang].cdakbHasLabel;
    if (k === 'Belum CDAKB') return I18N[state.lang].cdakbNoLabel;
    return k;
  });
  const cdakbValues = Object.values(cdakbObj);
  state.charts.cdakb = new Chart(document.getElementById('chartCdakb'), {
    type: 'bar',
    data: {
      labels: cdakbLabels,
      datasets: [{
        label: I18N[state.lang].chartLabelCount,
        data: cdakbValues,
        backgroundColor: cdakbLabels.map((_, idx) => idx === 0 ? PALETTE.mint : PALETTE.olive),
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: {
            font: { family: sansFont, size: 11, weight: '600' }
          }
        },
        y: {
          ticks: {
            font: { family: monoFont, size: 11, weight: '600' },
            callback: (v) => Number(v).toLocaleString('id-ID')
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: baseTooltip
      }
    }
  });

  // 4. Tren Penerbitan per Tahun
  const yrObj = charts.byYearTerbit || {};
  const sortedYears = Object.keys(yrObj).sort();
  state.charts.yr = new Chart(document.getElementById('chartTahun'), {
    type: 'line',
    data: {
      labels: sortedYears,
      datasets: [{
        label: I18N[state.lang].chartLabelIssued,
        data: sortedYears.map(y => yrObj[y]),
        borderColor: PALETTE.teal,
        backgroundColor: 'rgba(22, 175, 151, 0.16)',
        pointBackgroundColor: PALETTE.cyan,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: {
            font: { family: monoFont, size: 11, weight: '600' }
          }
        },
        y: {
          ticks: {
            font: { family: monoFont, size: 11, weight: '600' },
            callback: (v) => Number(v).toLocaleString('id-ID')
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...baseTooltip,
          titleFont: { family: monoFont, size: 12, weight: '700' }
        }
      }
    }
  });
}

// ============================================================================
// PETA SEBARAN (PROVINCE CHOROPLETH & KAB/KOTA FROM 'mapsource')
// ============================================================================
function normalizeProvinceName(raw) {
  if (!raw) return '';
  let s = String(raw)
    .replace(/\u00A0/g, ' ')
    .toUpperCase()
    .trim()
    .replace(/\./g, '')
    .replace(/^PROVINSI\s+/, '')
    .replace(/^PROPINSI\s+/, '')
    .replace(/^PROV\s+/, '')
    .replace(/\s+/g, ' ');

  const aliases = {
    'PROBANTEN': 'BANTEN',
    'BANTEN': 'BANTEN',
    'DKI JAKARTA': 'DKI JAKARTA',
    'DAERAH KHUSUS IBUKOTA JAKARTA': 'DKI JAKARTA',
    'JAKARTA RAYA': 'DKI JAKARTA',
    'DI YOGYAKARTA': 'DI YOGYAKARTA',
    'DAERAH ISTIMEWA YOGYAKARTA': 'DI YOGYAKARTA',
    'YOGYAKARTA': 'DI YOGYAKARTA',
    'KEPULAUAN BANGKA BELITUNG': 'KEPULAUAN BANGKA BELITUNG',
    'KEP BANGKA BELITUNG': 'KEPULAUAN BANGKA BELITUNG',
    'BANGKA BELITUNG': 'KEPULAUAN BANGKA BELITUNG',
    'KEPULAUAN RIAU': 'KEPULAUAN RIAU',
    'KEP RIAU': 'KEPULAUAN RIAU',
    'NUSA TENGGARA BARAT': 'NUSA TENGGARA BARAT',
    'NUSATENGGARA BARAT': 'NUSA TENGGARA BARAT',
    'NTB': 'NUSA TENGGARA BARAT',
    'NUSA TENGGARA TIMUR': 'NUSA TENGGARA TIMUR',
    'NUSATENGGARA TIMUR': 'NUSA TENGGARA TIMUR',
    'NTT': 'NUSA TENGGARA TIMUR',
    'NANGGROE ACEH DARUSSALAM': 'ACEH',
    'DI ACEH': 'ACEH',
    'ACEH': 'ACEH',
    'IRIAN JAYA BARAT': 'PAPUA BARAT',
    'PAPUA BARAT': 'PAPUA BARAT',
    'IRIAN JAYA TENGAH': 'PAPUA',
    'IRIAN JAYA TIMUR': 'PAPUA',
    'PAPUA': 'PAPUA'
  };
  return aliases[s] || s;
}

function getChoroplethColor(count) {
  if (count >= 500) return PALETTE.teal;
  if (count >= 200) return PALETTE.mint;
  if (count >= 100) return PALETTE.emerald;
  if (count >= 50) return PALETTE.cyan;
  if (count >= 20) return PALETTE.olive;
  if (count >= 1) return PALETTE.lime;
  return PALETTE.cream;
}

async function loadMapView(silent = false) {
  if (!silent) setLoading(true);
  try {
    if (!state.mapData) {
      const json = await fetchJsonWithRetry(`${API_URL}?action=map`);
      if (json.error) throw new Error(json.error);

      if (!state.geoJsonCache) {
        try {
          state.geoJsonCache = await fetchJsonWithRetry(INDONESIA_GEOJSON_URL, {}, 1);
        } catch (geoErr) {
          console.warn('GeoJSON layer unavailable:', geoErr);
          showToast(I18N[state.lang].errGeoJsonLayer, 'amber');
        }
      }

      const provinceMap = {};
      (json.provinces || []).forEach(item => {
        const label = String(item.provinsi || '').trim();
        const key = normalizeProvinceName(label);
        const count = Number(item.jumlahSertifikat) || 0;
        if (key) {
          provinceMap[key] = {
            key,
            label: provinceMap[key]?.label || label,
            count: (provinceMap[key]?.count || 0) + count
          };
        }
      });

      const normalizedKabKota = {};
      const rawKab = json.kabKotaByProvinsi || {};
      Object.keys(rawKab).forEach(rawProv => {
        const k = normalizeProvinceName(rawProv);
        if (!normalizedKabKota[k]) normalizedKabKota[k] = {};
        Object.entries(rawKab[rawProv] || {}).forEach(([kabName, cnt]) => {
          normalizedKabKota[k][kabName] = (normalizedKabKota[k][kabName] || 0) + (Number(cnt) || 0);
        });
      });

      state.mapData = {
        provinceMap,
        provinceList: Object.values(provinceMap).sort((a, b) => b.count - a.count),
        kabKotaByProvinsi: normalizedKabKota
      };
    }

    const totalProvs = state.mapData.provinceList.filter(p => p.count > 0).length;
    const totalCerts = state.mapData.provinceList.reduce((acc, p) => acc + p.count, 0);
    document.getElementById('mapTotalProv').textContent = totalProvs.toLocaleString('id-ID');
    document.getElementById('mapTotalCert').textContent = totalCerts.toLocaleString('id-ID');
    updateMapSelectionUI();

    await initOrUpdateLeafletMap();
    renderDrilldownPanel();
  } catch (err) {
    showToast(`Map Error: ${err.message}`);
  } finally {
    if (!silent) setLoading(false);
  }
}

async function initOrUpdateLeafletMap() {
  const indonesiaBounds = L.latLngBounds([[-11.2, 94.8], [6.2, 141.2]]);
  const isFirstMapInit = !state.leafletMap;

  if (isFirstMapInit) {
    state.leafletMap = L.map('indonesiaMap', {
      center: [-2.4, 118.0],
      zoom: 5,
      minZoom: 4,
      maxZoom: 10,
      maxBounds: indonesiaBounds.pad(0.08),
      maxBoundsViscosity: 0.85,
      zoomControl: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(state.leafletMap);
  }

  setTimeout(() => {
    if (state.leafletMap) state.leafletMap.invalidateSize();
  }, 80);

  if (!state.geoJsonCache) {
    try {
      state.geoJsonCache = await fetchJsonWithRetry(INDONESIA_GEOJSON_URL, {}, 1);
    } catch (geoErr) {
      console.warn('GeoJSON boundary unavailable:', geoErr);
      return;
    }
  }

  if (state.geoJsonLayer) {
    state.geoJsonLayer.remove();
  }

  const pMap = state.mapData?.provinceMap || {};

  state.geoJsonLayer = L.geoJSON(state.geoJsonCache, {
    style: (feature) => {
      const rawName = feature.properties?.Propinsi || feature.properties?.PROVINSI || feature.properties?.name || '';
      const key = normalizeProvinceName(rawName);
      const count = pMap[key]?.count || 0;
      const isSelected = state.selectedProvinceKey && state.selectedProvinceKey === key;

      return {
        fillColor: getChoroplethColor(count),
        weight: isSelected ? 2.8 : 1,
        opacity: 1,
        color: isSelected ? PALETTE.amber : '#475569',
        fillOpacity: isSelected ? 0.94 : 0.88
      };
    },
    onEachFeature: (feature, layer) => {
      const rawName = feature.properties?.Propinsi || feature.properties?.PROVINSI || feature.properties?.name || 'Unknown';
      const key = normalizeProvinceName(rawName);
      const entry = pMap[key];
      const displayName = entry?.label || key || rawName;
      const count = entry?.count || 0;

      const locale = state.lang === 'en' ? 'en-US' : 'id-ID';
      layer.bindTooltip(
        `<strong>${escapeHtml(displayName)}</strong><br/>${escapeHtml(I18N[state.lang].mapTooltipCerts)}: <strong class="num">${count.toLocaleString(locale)}</strong>`,
        { sticky: true, className: 'idak-map-tooltip' }
      );

      layer.on({
        mouseover: (e) => {
          const target = e.target;
          target.setStyle({
            weight: 2.8,
            color: PALETTE.amber,
            fillOpacity: 0.96
          });
          target.bringToFront();
        },
        mouseout: (e) => {
          if (state.geoJsonLayer) {
            state.geoJsonLayer.resetStyle(e.target);
            state.geoJsonLayer.eachLayer(l => {
              const lName = l.feature?.properties?.Propinsi || l.feature?.properties?.PROVINSI || l.feature?.properties?.name || '';
              if (state.selectedProvinceKey && normalizeProvinceName(lName) === state.selectedProvinceKey) {
                l.bringToFront();
              }
            });
          }
        },
        click: (e) => {
          if (e.originalEvent?.target?.blur) {
            e.originalEvent.target.blur();
          }
          selectProvinceForDrilldown(key, displayName);
          if (state.leafletMap) {
            state.leafletMap.invalidateSize();
            const provBounds = e.target.getBounds();
            if (provBounds && provBounds.isValid()) {
              state.leafletMap.fitBounds(provBounds, { padding: [32, 32], maxZoom: 8, animate: true });
            }
          }
        }
      });
    }
  }).addTo(state.leafletMap);

  const geoBounds = state.geoJsonLayer.getBounds();
  if (geoBounds && geoBounds.isValid()) {
    state.leafletMap.setMaxBounds(geoBounds.pad(0.1));
    if (isFirstMapInit && !state.selectedProvinceKey) {
      setTimeout(() => {
        if (state.leafletMap && geoBounds.isValid()) {
          state.leafletMap.invalidateSize();
          state.leafletMap.fitBounds(geoBounds, { padding: [18, 18], animate: false });
        }
      }, 110);
    }
  }
}

function selectProvinceForDrilldown(provKey, provLabel) {
  state.selectedProvinceKey = provKey;
  state.selectedProvinceLabel = provLabel;
  document.getElementById('kabSearchInput').value = '';
  updateMapSelectionUI();
  if (state.geoJsonLayer) {
    state.geoJsonLayer.eachLayer(layer => {
      state.geoJsonLayer.resetStyle(layer);
      const rawName = layer.feature?.properties?.Propinsi || layer.feature?.properties?.PROVINSI || layer.feature?.properties?.name || '';
      if (normalizeProvinceName(rawName) === provKey) {
        layer.bringToFront();
      }
    });
  }
  renderDrilldownPanel();
}

function updateMapSelectionUI() {
  const dict = I18N[state.lang];
  const nameEl = document.getElementById('mapSelectedProvName');
  const subEl = document.getElementById('mapSelectedProvSub');
  if (!nameEl || !subEl) return;

  if (state.selectedProvinceKey && state.mapData) {
    const provInfo = state.mapData.provinceMap[state.selectedProvinceKey];
    const count = provInfo?.count || 0;
    nameEl.textContent = state.selectedProvinceLabel || provInfo?.label || state.selectedProvinceKey;
    subEl.innerHTML = dict.mapSelectedSub(count);
  } else {
    nameEl.textContent = dict.mapSelectHint;
    subEl.textContent = dict.mapSelectSubHint;
  }
}

function renderDrilldownPanel() {
  const dict = I18N[state.lang];
  const tbody = document.getElementById('drilldownTableBody');
  const titleEl = document.getElementById('drilldownTitle');
  const subEl = document.getElementById('drilldownSubtitle');
  const badgeEl = document.getElementById('drilldownBadge');
  const colHeaderEl = document.getElementById('drilldownColName');
  const searchVal = document.getElementById('kabSearchInput').value.trim().toLowerCase();

  if (!state.mapData) {
    tbody.innerHTML = `<tr><td colspan="3" class="empty-cell">${dict.loadingText}</td></tr>`;
    return;
  }

  // Case A: Province selected -> Kab./Kota breakdown from 'mapsource'
  if (state.selectedProvinceKey) {
    const kabObj = state.mapData.kabKotaByProvinsi[state.selectedProvinceKey] || {};
    let rows = Object.entries(kabObj)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    if (searchVal) {
      rows = rows.filter(r => r.name.toLowerCase().includes(searchVal));
    }

    const totalKabCert = rows.reduce((sum, r) => sum + r.count, 0);
    titleEl.textContent = state.selectedProvinceLabel || state.selectedProvinceKey;
    subEl.textContent = dict.drilldownKabSub;
    colHeaderEl.textContent = dict.thKabKota;
    badgeEl.innerHTML = dict.drilldownKabBadge(rows.length, totalKabCert);

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="3" class="empty-cell">${dict.noKabData}</td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map((r, i) => `
      <tr>
        <td class="num-cell" style="text-align:left;">${i + 1}</td>
        <td><strong>${escapeHtml(r.name)}</strong></td>
        <td class="num-cell">${r.count.toLocaleString('id-ID')}</td>
      </tr>
    `).join('');
    return;
  }

  // Case B: Default overview -> all provinces from 'mapsource'
  let provRows = [...state.mapData.provinceList];
  if (searchVal) {
    provRows = provRows.filter(p => p.label.toLowerCase().includes(searchVal));
  }

  titleEl.textContent = dict.drilldownDefaultTitle;
  subEl.textContent = dict.drilldownDefaultSub;
  colHeaderEl.textContent = dict.thProvinsi;
  badgeEl.innerHTML = dict.drilldownProvBadge(provRows.length);

  if (!provRows.length) {
    tbody.innerHTML = `<tr><td colspan="3" class="empty-cell">${dict.noData}</td></tr>`;
    return;
  }

  tbody.innerHTML = provRows.map((p, i) => `
    <tr class="drilldown-row-clickable" onclick="selectProvinceFromList('${escapeHtml(p.key)}', '${escapeHtml(p.label)}')">
      <td class="num-cell" style="text-align:left;">${i + 1}</td>
      <td><strong>${escapeHtml(p.label)}</strong></td>
      <td class="num-cell">${p.count.toLocaleString('id-ID')}</td>
    </tr>
  `).join('');
}

window.selectProvinceFromList = function(key, label) {
  selectProvinceForDrilldown(key, label);
  if (state.geoJsonLayer && state.leafletMap) {
    state.geoJsonLayer.eachLayer(layer => {
      const rawName = layer.feature?.properties?.Propinsi || layer.feature?.properties?.PROVINSI || layer.feature?.properties?.name || '';
      if (normalizeProvinceName(rawName) === key) {
        layer.bringToFront();
        state.leafletMap.invalidateSize();
        const provBounds = layer.getBounds();
        if (provBounds && provBounds.isValid()) {
          state.leafletMap.fitBounds(provBounds, { padding: [32, 32], maxZoom: 8, animate: true });
        }
      }
    });
  }
};

// ============================================================================
// DATA TABLE & CRUD ACTIONS (DAFTAR TAB — SOURCE: 'data')
// ============================================================================
function getValidityBadge(tglExp) {
  const dict = I18N[state.lang];
  if (!tglExp || tglExp === '-') return `<span class="badge badge-active">${dict.expActive}</span>`;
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
    tbody.innerHTML = `<tr><td colspan="14" class="empty-cell">${dict.noData}</td></tr>`;
    document.getElementById('tableMetaText').innerHTML = dict.showingMeta(0, 0, 0);
    document.getElementById('pageIndicator').innerHTML = '<span class="num">1</span> / <span class="num">1</span>';
    document.getElementById('btnPrevPage').disabled = true;
    document.getElementById('btnNextPage').disabled = true;
    return;
  }

  tbody.innerHTML = state.currentRows.map((row, idx) => {
    const certNo = String(row['Nomor Sertifikat'] || '');
    return `
      <tr>
        <td class="sticky-col col-no">${escapeHtml(row['No'] ?? '')}</td>
        <td class="sticky-col col-name" title="${escapeHtml(row['Nama Perusahaan'])}">${escapeHtml(row['Nama Perusahaan'] || '-')}</td>
        <td class="num-inline">${escapeHtml(certNo || '-')}</td>
        <td>${escapeHtml(row['Propinsi Perusahaan'] || '-')}</td>
        <td>${escapeHtml(row['Kab./Kota Perusahaan'] || '-')}</td>
        <td>${escapeHtml(row['Propinsi Gudang'] || '-')}</td>
        <td>${escapeHtml(row['Kab./Kota Gudang'] || '-')}</td>
        <td>${escapeHtml(row['PJT'] || '-')}</td>
        <td class="num-inline">${escapeHtml(row['CDAKB'] || '-')}</td>
        <td>${escapeHtml(row['STATUS PIE'] || '-')}</td>
        <td class="num-inline">${escapeHtml(row['Tgl Terbit'] || '-')}</td>
        <td class="num-inline">${escapeHtml(row['Tgl Exp'] || '-')}</td>
        <td>${getValidityBadge(row['Tgl Exp'])}</td>
        <td>
          <div class="action-group">
            <button type="button" class="icon-btn" title="Detail" onclick="openDetailModal(${idx})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <button type="button" class="icon-btn is-disabled" aria-disabled="true" title="${escapeHtml(I18N[state.lang].toastNoEditPermission)}" onclick="notifyReadOnlyUser()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button type="button" class="icon-btn is-disabled" aria-disabled="true" title="${escapeHtml(I18N[state.lang].toastNoEditPermission)}" onclick="notifyReadOnlyUser()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  const start = (state.page - 1) * state.limit + 1;
  const end = Math.min(state.total, state.page * state.limit);
  document.getElementById('tableMetaText').innerHTML = dict.showingMeta(start, end, state.total);
  document.getElementById('pageIndicator').innerHTML = `<span class="num">${state.page}</span> / <span class="num">${state.totalPages}</span>`;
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
  document.getElementById('detailSubtitle').textContent = `Nomor Sertifikat: ${row['Nomor Sertifikat'] || '-'} • ${row['STATUS PIE'] || '-'}`;

  const groups = [
    {
      title: 'Identitas & Perizinan',
      fields: ['No', 'Nomor Sertifikat', 'Nama Perusahaan', 'Tgl Terbit', 'Tgl Exp', 'PJT', 'CDAKB', 'STATUS PIE']
    },
    {
      title: 'Alamat Kantor & Gudang',
      fields: ['Alamat Perusahaan', 'Propinsi Perusahaan', 'Kab./Kota Perusahaan', 'Alamat Gudang', 'Propinsi Gudang', 'Kab./Kota Gudang']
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

  const pkInput = form.elements['Nomor Sertifikat'];
  pkInput.readOnly = false;

  document.getElementById('crudModalTitle').textContent = I18N[state.lang].modalCreateTitle;
  resetFormTabs();
  document.getElementById('crudModal').classList.remove('hidden');
}

window.openEditModal = function(rowIndex) {
  const row = state.currentRows[rowIndex];
  if (!row) return;

  state.crudMode = 'edit';
  state.editingId = String(row['Nomor Sertifikat'] || '').trim();

  const form = document.getElementById('crudForm');
  form.reset();

  Object.keys(row).forEach(key => {
    if (form.elements[key]) {
      form.elements[key].value = row[key] === '-' ? '' : (row[key] ?? '');
    }
  });

  form.elements['Nomor Sertifikat'].readOnly = true;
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
    const json = await fetchJsonWithRetry(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    }, 1);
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

  const id = String(row['Nomor Sertifikat'] || '').trim();
  const name = row['Nama Perusahaan'] || id;
  if (!window.confirm(I18N[state.lang].confirmDelete(id, name))) return;

  setLoading(true);
  try {
    const json = await fetchJsonWithRetry(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'delete', id })
    }, 1);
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
    params.set('limit', '1000');

    const json = await fetchJsonWithRetry(`${API_URL}?${params.toString()}`);
    const rows = (json.data || []).map(({ _rowIndex, ...rest }) => rest);

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'data');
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

window.notifyReadOnlyUser = function() {
  showToast(I18N[state.lang].toastNoEditPermission, 'amber');
};

function showToast(msg, variant = 'default') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.toggle('toast-amber', variant === 'amber');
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
