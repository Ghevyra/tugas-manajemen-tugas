import './style.css';

// --- KETENTUAN 4: TYPE ALIAS & UNION TYPE ---
type StatusTugas = 'Belum Selesai' | 'Selesai';
type Prioritas = 'Penting' | 'Biasa';
type HalamanAktif = 'opening' | 'dashboard' | 'form';

// --- KETENTUAN 4: INTERFACE ---
interface Tugas {
  id: number;
  judul: string;
  mataKuliah: string;
  deadline: string;
  status: StatusTugas;
  prioritas: Prioritas;
}

// --- KETENTUAN 4: GENERICS & ARRAY ---
class StorageManager<T extends { id: number }> {
  private items: T[] = [];
  private storageKey: string;

  constructor(storageKey: string, initialItems: T[] = []) {
    this.storageKey = storageKey;
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      this.items = JSON.parse(saved);
    } else {
      this.items = initialItems;
      this.save();
    }
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.items));
  }

  getItems(): T[] {
    return this.items;
  }

  getItemById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  addItem(item: T): void {
    this.items.unshift(item);
    this.save();
  }

  updateItem(updatedItem: T): void {
    this.items = this.items.map((item) =>
      item.id === updatedItem.id ? updatedItem : item
    );
    this.save();
  }

  removeItem(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
    this.save();
  }
}

// --- KETENTUAN 5: ENVIRONMENT VARIABLES & PRIMITIVE TYPES ---
const appName: string = import.meta.env.VITE_APP_NAME || 'Manajemen Tugas Kuliah';
const creatorName: string = import.meta.env.VITE_CREATOR_NAME || 'Ghevyra';

// Inisialisasi Data
const daftarTugasManager = new StorageManager<Tugas>('neo_tugas_kuliah_v1', [
  {
    id: 1,
    judul: 'Implementasi Algoritma Shortest Path',
    mataKuliah: 'Strategi Algoritma',
    deadline: '2026-11-20',
    status: 'Belum Selesai',
    prioritas: 'Penting'
  },
  {
    id: 2,
    judul: 'Evaluasi Usability System Usability Scale',
    mataKuliah: 'Interaksi Manusia & Komputer',
    deadline: '2026-11-18',
    status: 'Selesai',
    prioritas: 'Biasa'
  }
]);

// State Navigasi & Filter
let currentView: HalamanAktif = 'opening';
let editingId: number | null = null;
let searchQuery: string = '';
let filterStatus: string = 'Semua';

// --- RENDER HALAMAN 1: OPENING ---
const renderOpening = (): string => {
  return `
    <div class="opening-wrapper">
      <div class="neo-card opening-card">
        <div class="opening-topbar">
          <span class="opening-badge">✦ ${creatorName} Space</span>
          <span class="opening-subbadge">Task Planner</span>
        </div>

        <h1 class="opening-title">
          Ruang Kerja <span class="opening-highlight">Tugas Kuliah</span>
        </h1>

        <p class="opening-desc">
          Kelola daftar tugas, tentukan prioritas, dan pantau progres kuliahmu tanpa berantakan dalam satu tampilan yang jelas.
        </p>

        <div class="opening-features">
          <span class="feature-pink">📋 Kelola Tugas</span>
          <span class="feature-blue">🔍 Cari & Filter</span>
          <span class="feature-mint">📅 Pantau Deadline</span>
        </div>

        <button type="button" id="btn-open-app" class="neo-btn-pink btn-large">
          Masuk ke Dashboard →
        </button>
      </div>
    </div>
  `;
};

// --- RENDER HALAMAN 2: DASHBOARD ---
const renderDashboard = (): string => {
  const allItems = daftarTugasManager.getItems();
  const totalTugas: number = allItems.length;
  const tugasSelesai: number = allItems.filter((t) => t.status === 'Selesai').length;
  const tugasBelum: number = totalTugas - tugasSelesai;

  const filteredItems = allItems.filter((t) => {
    const matchSearch =
      t.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.mataKuliah.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === 'Semua' || t.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return `
    <div class="neo-container">
      <!-- Top Navbar -->
      <nav class="neo-navbar">
        <div class="nav-brand" id="btn-back-opening" title="Kembali ke halaman awal">
          <span class="brand-dot">✦</span>
          <span>${appName}</span>
          <span class="nav-tag">${creatorName}</span>
        </div>
        <button type="button" id="btn-go-add" class="neo-btn-pink">
          + Tambah Tugas
        </button>
      </nav>

      <!-- Statistik Ringkas -->
      <div class="neo-dashboard-grid">
        <div class="neo-stat-card bg-cream">
          <span class="stat-label">Total Tugas</span>
          <p class="stat-num">${totalTugas}</p>
        </div>
        <div class="neo-stat-card bg-yellow">
          <span class="stat-label">Belum Selesai</span>
          <p class="stat-num">${tugasBelum}</p>
        </div>
        <div class="neo-stat-card bg-green">
          <span class="stat-label">Selesai</span>
          <p class="stat-num">${tugasSelesai}</p>
        </div>
      </div>

      <!-- Bar Search & Filter -->
      <div class="neo-card search-bar-card">
        <div class="search-filter-group">
          <input
            type="text"
            id="search-input"
            placeholder="🔍 Cari judul tugas atau mata kuliah..."
            value="${searchQuery}"
          />
          <select id="filter-status">
            <option value="Semua" ${filterStatus === 'Semua' ? 'selected' : ''}>Semua Status</option>
            <option value="Belum Selesai" ${filterStatus === 'Belum Selesai' ? 'selected' : ''}>Belum Selesai</option>
            <option value="Selesai" ${filterStatus === 'Selesai' ? 'selected' : ''}>Selesai</option>
          </select>
        </div>
      </div>

      <!-- Daftar Tugas -->
      <div class="neo-card">
        <div class="list-header">
          <h3>Daftar Tugas (${filteredItems.length})</h3>
        </div>
        <div id="list-tugas">
          ${
            filteredItems.length === 0
              ? `<div class="empty-state">
                  <p>Belum ada tugas yang cocok dengan pencarianmu.</p>
                 </div>`
              : filteredItems
                  .map(
                    (t) => `
                <div class="neo-item ${t.status === 'Selesai' ? 'selesai' : ''}">
                  <div class="item-info">
                    <div class="item-badges">
                      <span class="badge-mk">${t.mataKuliah}</span>
                      <span class="badge-prio ${t.prioritas === 'Penting' ? 'prio-high' : 'prio-normal'}">${t.prioritas}</span>
                      <span class="badge-status">${t.status}</span>
                    </div>
                    <h4 class="item-title">${t.judul}</h4>
                    <p class="item-deadline">📅 Deadline: ${t.deadline || 'Belum ditentukan'}</p>
                  </div>
                  <div class="action-btns">
                    <button type="button" onclick="window.toggleStatus(${t.id})" class="neo-btn-green" title="Ubah Status">
                      ${t.status === 'Belum Selesai' ? '✓ Selesai' : '↺ Batal'}
                    </button>
                    <button type="button" onclick="window.editTugas(${t.id})" class="neo-btn-yellow" title="Edit Tugas">
                      Edit
                    </button>
                    <button type="button" onclick="window.hapusTugas(${t.id})" class="neo-btn-red" title="Hapus Tugas">
                      Hapus
                    </button>
                  </div>
                </div>
              `
                  )
                  .join('')
          }
        </div>
      </div>

      <footer class="app-footer">
        Dibuat oleh <strong>${creatorName}</strong> • Tersimpan otomatis di browser
      </footer>
    </div>
  `;
};

// --- RENDER HALAMAN 3: FORM TAMBAH / EDIT TUGAS ---
const renderFormView = (): string => {
  const existingTask = editingId !== null ? daftarTugasManager.getItemById(editingId) : undefined;
  const isEdit = Boolean(existingTask);

  return `
    <div class="neo-container form-view-wrapper">
      <div class="neo-card">
        <div class="form-header">
          <button type="button" id="btn-cancel-form" class="neo-btn-cream">
            ← Kembali
          </button>
          <span class="form-mode-badge">${isEdit ? 'Edit Tugas' : 'Tugas Baru'}</span>
        </div>

        <h2 class="form-title">${isEdit ? 'Edit Tugas Kuliah' : 'Tambah Tugas Baru'}</h2>
        <p class="form-subtitle">Lengkapi detail tugas di bawah ini lalu simpan ke dashboard.</p>

        <form id="tugas-form">
          <div class="form-group">
            <label for="judul">Judul Tugas</label>
            <input
              type="text"
              id="judul"
              required
              placeholder="Contoh: Laporan Praktikum Pertemuan 6"
              value="${existingTask ? existingTask.judul : ''}"
            />
          </div>

          <div class="form-group">
            <label for="mk">Mata Kuliah</label>
            <input
              type="text"
              id="mk"
              required
              placeholder="Contoh: Pengembangan Aplikasi Web"
              value="${existingTask ? existingTask.mataKuliah : ''}"
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="deadline">Tanggal Deadline</label>
              <input
                type="date"
                id="deadline"
                required
                value="${existingTask ? existingTask.deadline : ''}"
              />
            </div>

            <div class="form-group">
              <label for="prioritas">Prioritas</label>
              <select id="prioritas">
                <option value="Biasa" ${existingTask?.prioritas === 'Biasa' ? 'selected' : ''}>Biasa</option>
                <option value="Penting" ${existingTask?.prioritas === 'Penting' ? 'selected' : ''}>Penting</option>
              </select>
            </div>
          </div>

          ${
            isEdit
              ? `
            <div class="form-group">
              <label for="status">Status Pengerjaan</label>
              <select id="status">
                <option value="Belum Selesai" ${existingTask?.status === 'Belum Selesai' ? 'selected' : ''}>Belum Selesai</option>
                <option value="Selesai" ${existingTask?.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
              </select>
            </div>
          `
              : ''
          }

          <div class="form-actions">
            <button type="submit" class="neo-btn-pink btn-full">
              ${isEdit ? 'Simpan Perubahan' : 'Simpan Tugas'}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
};

// --- FUNGSI UTAMA RENDER & PASANG EVENT ---
const renderApp = (): void => {
  const appDiv = document.querySelector<HTMLDivElement>('#app')!;

  if (currentView === 'opening') {
    appDiv.innerHTML = renderOpening();
    document.getElementById('btn-open-app')?.addEventListener('click', () => {
      currentView = 'dashboard';
      renderApp();
    });
  } else if (currentView === 'dashboard') {
    appDiv.innerHTML = renderDashboard();

    document.getElementById('btn-back-opening')?.addEventListener('click', () => {
      currentView = 'opening';
      renderApp();
    });

    document.getElementById('btn-go-add')?.addEventListener('click', () => {
      editingId = null;
      currentView = 'form';
      renderApp();
    });

    const searchInput = document.getElementById('search-input') as HTMLInputElement;
    searchInput?.addEventListener('input', (e) => {
      searchQuery = (e.target as HTMLInputElement).value;
      renderApp();
      const newInput = document.getElementById('search-input') as HTMLInputElement;
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(newInput.value.length, newInput.value.length);
      }
    });

    const filterSelect = document.getElementById('filter-status') as HTMLSelectElement;
    filterSelect?.addEventListener('change', (e) => {
      filterStatus = (e.target as HTMLSelectElement).value;
      renderApp();
    });
  } else if (currentView === 'form') {
    appDiv.innerHTML = renderFormView();

    document.getElementById('btn-cancel-form')?.addEventListener('click', () => {
      editingId = null;
      currentView = 'dashboard';
      renderApp();
    });

    const form = document.getElementById('tugas-form') as HTMLFormElement;
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const judul = (document.getElementById('judul') as HTMLInputElement).value.trim();
      const mataKuliah = (document.getElementById('mk') as HTMLInputElement).value.trim();
      const deadline = (document.getElementById('deadline') as HTMLInputElement).value;
      const prioritas = (document.getElementById('prioritas') as HTMLSelectElement).value as Prioritas;

      if (editingId !== null) {
        const status = (document.getElementById('status') as HTMLSelectElement).value as StatusTugas;
        daftarTugasManager.updateItem({
          id: editingId,
          judul,
          mataKuliah,
          deadline,
          prioritas,
          status
        });
      } else {
        daftarTugasManager.addItem({
          id: Date.now(),
          judul,
          mataKuliah,
          deadline,
          prioritas,
          status: 'Belum Selesai'
        });
      }

      editingId = null;
      currentView = 'dashboard';
      renderApp();
    });
  }
};

// --- GLOBAL ACTION HANDLERS ---
(window as any).toggleStatus = (id: number) => {
  const item = daftarTugasManager.getItemById(id);
  if (item) {
    daftarTugasManager.updateItem({
      ...item,
      status: item.status === 'Belum Selesai' ? 'Selesai' : 'Belum Selesai'
    });
    renderApp();
  }
};

(window as any).editTugas = (id: number) => {
  editingId = id;
  currentView = 'form';
  renderApp();
};

(window as any).hapusTugas = (id: number) => {
  if (confirm('Yakin ingin menghapus tugas ini?')) {
    daftarTugasManager.removeItem(id);
    renderApp();
  }
};

// Jalankan aplikasi pertama kali
renderApp();