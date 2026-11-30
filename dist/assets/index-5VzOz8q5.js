(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{items=[];storageKey;constructor(e,t=[]){this.storageKey=e;let n=localStorage.getItem(this.storageKey);n?this.items=JSON.parse(n):(this.items=t,this.save())}save(){localStorage.setItem(this.storageKey,JSON.stringify(this.items))}getItems(){return this.items}getItemById(e){return this.items.find(t=>t.id===e)}addItem(e){this.items.unshift(e),this.save()}updateItem(e){this.items=this.items.map(t=>t.id===e.id?e:t),this.save()}removeItem(e){this.items=this.items.filter(t=>t.id!==e),this.save()}},t=`Aplikasi Manajemen Tugas Kuliah`,n=`Ghevyra`,r=new e(`neo_tugas_kuliah_v1`,[{id:1,judul:`Implementasi Algoritma Shortest Path`,mataKuliah:`Strategi Algoritma`,deadline:`2026-11-20`,status:`Belum Selesai`,prioritas:`Penting`},{id:2,judul:`Evaluasi Usability System Usability Scale`,mataKuliah:`Interaksi Manusia & Komputer`,deadline:`2026-11-18`,status:`Selesai`,prioritas:`Biasa`}]),i=`opening`,a=null,o=``,s=`Semua`,c=()=>`
    <div class="opening-wrapper">
      <div class="neo-card opening-card">
        <div class="opening-topbar">
          <span class="opening-badge">✦ ${n} Space</span>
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
  `,l=()=>{let e=r.getItems(),i=e.length,a=e.filter(e=>e.status===`Selesai`).length,c=i-a,l=e.filter(e=>{let t=e.judul.toLowerCase().includes(o.toLowerCase())||e.mataKuliah.toLowerCase().includes(o.toLowerCase()),n=s===`Semua`||e.status===s;return t&&n});return`
    <div class="neo-container">
      <!-- Top Navbar -->
      <nav class="neo-navbar">
        <div class="nav-brand" id="btn-back-opening" title="Kembali ke halaman awal">
          <span class="brand-dot">✦</span>
          <span>${t}</span>
          <span class="nav-tag">${n}</span>
        </div>
        <button type="button" id="btn-go-add" class="neo-btn-pink">
          + Tambah Tugas
        </button>
      </nav>

      <!-- Statistik Ringkas -->
      <div class="neo-dashboard-grid">
        <div class="neo-stat-card bg-cream">
          <span class="stat-label">Total Tugas</span>
          <p class="stat-num">${i}</p>
        </div>
        <div class="neo-stat-card bg-yellow">
          <span class="stat-label">Belum Selesai</span>
          <p class="stat-num">${c}</p>
        </div>
        <div class="neo-stat-card bg-green">
          <span class="stat-label">Selesai</span>
          <p class="stat-num">${a}</p>
        </div>
      </div>

      <!-- Bar Search & Filter -->
      <div class="neo-card search-bar-card">
        <div class="search-filter-group">
          <input
            type="text"
            id="search-input"
            placeholder="🔍 Cari judul tugas atau mata kuliah..."
            value="${o}"
          />
          <select id="filter-status">
            <option value="Semua" ${s===`Semua`?`selected`:``}>Semua Status</option>
            <option value="Belum Selesai" ${s===`Belum Selesai`?`selected`:``}>Belum Selesai</option>
            <option value="Selesai" ${s===`Selesai`?`selected`:``}>Selesai</option>
          </select>
        </div>
      </div>

      <!-- Daftar Tugas -->
      <div class="neo-card">
        <div class="list-header">
          <h3>Daftar Tugas (${l.length})</h3>
        </div>
        <div id="list-tugas">
          ${l.length===0?`<div class="empty-state">
                  <p>Belum ada tugas yang cocok dengan pencarianmu.</p>
                 </div>`:l.map(e=>`
                <div class="neo-item ${e.status===`Selesai`?`selesai`:``}">
                  <div class="item-info">
                    <div class="item-badges">
                      <span class="badge-mk">${e.mataKuliah}</span>
                      <span class="badge-prio ${e.prioritas===`Penting`?`prio-high`:`prio-normal`}">${e.prioritas}</span>
                      <span class="badge-status">${e.status}</span>
                    </div>
                    <h4 class="item-title">${e.judul}</h4>
                    <p class="item-deadline">📅 Deadline: ${e.deadline||`Belum ditentukan`}</p>
                  </div>
                  <div class="action-btns">
                    <button type="button" onclick="window.toggleStatus(${e.id})" class="neo-btn-green" title="Ubah Status">
                      ${e.status===`Belum Selesai`?`✓ Selesai`:`↺ Batal`}
                    </button>
                    <button type="button" onclick="window.editTugas(${e.id})" class="neo-btn-yellow" title="Edit Tugas">
                      Edit
                    </button>
                    <button type="button" onclick="window.hapusTugas(${e.id})" class="neo-btn-red" title="Hapus Tugas">
                      Hapus
                    </button>
                  </div>
                </div>
              `).join(``)}
        </div>
      </div>

      <footer class="app-footer">
        Dibuat oleh <strong>${n}</strong> • Tersimpan otomatis di browser
      </footer>
    </div>
  `},u=()=>{let e=a===null?void 0:r.getItemById(a),t=!!e;return`
    <div class="neo-container form-view-wrapper">
      <div class="neo-card">
        <div class="form-header">
          <button type="button" id="btn-cancel-form" class="neo-btn-cream">
            ← Kembali
          </button>
          <span class="form-mode-badge">${t?`Edit Tugas`:`Tugas Baru`}</span>
        </div>

        <h2 class="form-title">${t?`Edit Tugas Kuliah`:`Tambah Tugas Baru`}</h2>
        <p class="form-subtitle">Lengkapi detail tugas di bawah ini lalu simpan ke dashboard.</p>

        <form id="tugas-form">
          <div class="form-group">
            <label for="judul">Judul Tugas</label>
            <input
              type="text"
              id="judul"
              required
              placeholder="Contoh: Laporan Praktikum Pertemuan 6"
              value="${e?e.judul:``}"
            />
          </div>

          <div class="form-group">
            <label for="mk">Mata Kuliah</label>
            <input
              type="text"
              id="mk"
              required
              placeholder="Contoh: Pengembangan Aplikasi Web"
              value="${e?e.mataKuliah:``}"
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="deadline">Tanggal Deadline</label>
              <input
                type="date"
                id="deadline"
                required
                value="${e?e.deadline:``}"
              />
            </div>

            <div class="form-group">
              <label for="prioritas">Prioritas</label>
              <select id="prioritas">
                <option value="Biasa" ${e?.prioritas===`Biasa`?`selected`:``}>Biasa</option>
                <option value="Penting" ${e?.prioritas===`Penting`?`selected`:``}>Penting</option>
              </select>
            </div>
          </div>

          ${t?`
            <div class="form-group">
              <label for="status">Status Pengerjaan</label>
              <select id="status">
                <option value="Belum Selesai" ${e?.status===`Belum Selesai`?`selected`:``}>Belum Selesai</option>
                <option value="Selesai" ${e?.status===`Selesai`?`selected`:``}>Selesai</option>
              </select>
            </div>
          `:``}

          <div class="form-actions">
            <button type="submit" class="neo-btn-pink btn-full">
              ${t?`Simpan Perubahan`:`Simpan Tugas`}
            </button>
          </div>
        </form>
      </div>
    </div>
  `},d=()=>{let e=document.querySelector(`#app`);i===`opening`?(e.innerHTML=c(),document.getElementById(`btn-open-app`)?.addEventListener(`click`,()=>{i=`dashboard`,d()})):i===`dashboard`?(e.innerHTML=l(),document.getElementById(`btn-back-opening`)?.addEventListener(`click`,()=>{i=`opening`,d()}),document.getElementById(`btn-go-add`)?.addEventListener(`click`,()=>{a=null,i=`form`,d()}),document.getElementById(`search-input`)?.addEventListener(`input`,e=>{o=e.target.value,d();let t=document.getElementById(`search-input`);t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}),document.getElementById(`filter-status`)?.addEventListener(`change`,e=>{s=e.target.value,d()})):i===`form`&&(e.innerHTML=u(),document.getElementById(`btn-cancel-form`)?.addEventListener(`click`,()=>{a=null,i=`dashboard`,d()}),document.getElementById(`tugas-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=document.getElementById(`judul`).value.trim(),n=document.getElementById(`mk`).value.trim(),o=document.getElementById(`deadline`).value,s=document.getElementById(`prioritas`).value;if(a!==null){let e=document.getElementById(`status`).value;r.updateItem({id:a,judul:t,mataKuliah:n,deadline:o,prioritas:s,status:e})}else r.addItem({id:Date.now(),judul:t,mataKuliah:n,deadline:o,prioritas:s,status:`Belum Selesai`});a=null,i=`dashboard`,d()}))};window.toggleStatus=e=>{let t=r.getItemById(e);t&&(r.updateItem({...t,status:t.status===`Belum Selesai`?`Selesai`:`Belum Selesai`}),d())},window.editTugas=e=>{a=e,i=`form`,d()},window.hapusTugas=e=>{confirm(`Yakin ingin menghapus tugas ini?`)&&(r.removeItem(e),d())},d();