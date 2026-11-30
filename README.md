# Manajemen Tugas Kuliah

> Aplikasi web pengelolaan daftar tugas kuliah berbasis **TypeScript** dan **Vite** dengan antarmuka **Neo-Brutalism** yang tegas, rapi, dan responsif untuk para mahasiswa .

| Informasi | Tautan / Detail |
| :--- | :--- |
| **Live Demo** | https://manajemen-tugas-ghevyra.netlify.app/ |
| **Website Pribadi** | https://ghevyra.my.id/ |
| **Repository** | https://github.com/Ghevyra/tugas-manajemen-tugas.git |

---

## Fitur Utama

* **Manajemen Daftar Tugas:** Menampilkan daftar tugas kuliah lengkap dengan nama mata kuliah, tenggat waktu, serta status **Belum Selesai** dan **Selesai**.
* **Operasi CRUD Interaktif:** Menambahkan tugas baru, mengedit data tugas yang sudah ada, memperbarui status penyelesaian, dan menghapus tugas yang tidak diperlukan.
* **Pencarian & Penyaringan:** Memudahkan pencarian tugas berdasarkan judul atau mata kuliah maupun penyaringan berdasarkan status penyelesaian.
* **Tata Letak Responsif:** Dirancang agar tetap nyaman dibaca dan digunakan pada layar desktop maupun perangkat mobile.

---

## Ringkasan Arsitektur & Tooling

### 1. Git & GitHub
Digunakan sebagai *version control system* untuk mencatat riwayat perubahan secara bertahap melalui *commit*, memisahkan pengembangan fitur lewat *branch*, menggabungkan perubahan melalui *merge* dan *Pull Request*, menyelesaikan *merge conflict*, melakukan *push* dan *pull*, serta menjaga kebersihan repository menggunakan `.gitignore` (menghindari unggahan `node_modules`, folder hasil *build*, dan berkas konfigurasi sensitif). GitHub berperan sebagai repository jarak jauh untuk menyimpan kode sumber dan riwayat kerja.

### 2. npm (Node Package Manager)
Mengelola dependensi pustaka dan otomatisasi alur kerja melalui `package.json` dan `package-lock.json` dengan aturan *semantic versioning*. Membedakan `dependencies` (paket yang dibutuhkan saat aplikasi berjalan) dan `devDependencies` (alat bantu pengembangan dan *build*), sekaligus menjalankan skrip seperti `npm run dev` dan `npm run build`.

### 3. TypeScript & Peran Compiler / Transpiler
Menerapkan *static typing* melalui *primitive types* (`string`, `number`, `boolean`), *array*, *interface*, *type alias*, *union type*, dan *generics* sederhana agar kesalahan tipe data dapat dideteksi sejak tahap penulisan kode. Dalam alur pengembangan web modern, TypeScript berfungsi sebagai **compiler / transpiler** yang memeriksa validitas tipe data dan menerjemahkan (mentranspilasi) kode TypeScript menjadi JavaScript standar yang dapat dipahami oleh browser.

### 4. Vite & Peran Bundler
Berperan sebagai *development server* berkecepatan tinggi dan *build tool* modern. Saat pengembangan, Vite menyajikan modul secara instan dengan dukungan *Hot Module Replacement* (HMR); saat proses *build* produksi (`npm run build`), Vite berperan sebagai **bundler** yang menyatukan, mengoptimalkan, dan mengemas modul kode serta aset menjadi berkas statis siap *deploy*.

### 5. Environment Variables
Digunakan untuk menyimpan konfigurasi aplikasi non-rahasia pada berkas `.env` dengan pasangan variabel terstruktur yang dicontohkan melalui `.env.example`. Berkas `.env` diabaikan oleh Git melalui `.gitignore` agar kredensial, *password*, atau *API key* rahasia tidak pernah masuk ke repository GitHub maupun terekspos di sisi klien.

| Nama Variabel | Contoh Nilai | Keterangan |
| :--- | :--- | :--- |
| `VITE_APP_NAME` | `Manajemen Tugas Kuliah` | Nama aplikasi non-rahasia |
| `VITE_APP_VERSION` | `1.0.0` | Penanda versi aplikasi |

---

## Menjalankan Proyek Secara Lokal

1. **Salin berkas konfigurasi contoh**
   ```bash
   cp .env.example .env
