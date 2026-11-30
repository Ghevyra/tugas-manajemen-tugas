# Manajemen Tugas Kuliah

> Aplikasi web pengelolaan daftar tugas kuliah berbasis **TypeScript** dan **Vite** dengan antarmuka **Neo-Brutalism** yang bersih, tegas, dan responsif.

| Informasi | Tautan / Detail |
| :--- | :--- |
| **Live Demo** | https://manajemen-tugas-ghevyra.netlify.app/ |
| **Website Pribadi** | https://ghevyra.my.id/ |
| **Repository** | https://github.com/Ghevyra/tugas-manajemen-tugas.git |

---

## Fitur Utama

* **Manajemen Daftar Tugas:** Menampilkan daftar tugas kuliah lengkap dengan mata kuliah, tenggat waktu, serta status **Belum Selesai** dan **Selesai**.
* **Operasi CRUD Interaktif:** Menambahkan tugas baru, mengedit data tugas yang sudah ada, memperbarui status penyelesaian, dan menghapus item yang tidak diperlukan.
* **Pencarian & Penyaringan:** Memudahkan pencarian tugas berdasarkan judul/mata kuliah maupun status penyelesaian.
* **Tata Letak Responsif:** Dirancang agar tetap nyaman dibaca dan digunakan pada layar desktop maupun perangkat mobile.

---

## Ringkasan Arsitektur & Tooling

### 1. Git & GitHub
Digunakan sebagai *version control system* untuk melacak riwayat perubahan secara bertahap lewat *commit*, memisahkan pengembangan fitur melalui *branch*, menggabungkan perubahan dengan *merge* dan *Pull Request*, menyelesaikan *merge conflict*, melakukan *push* dan *pull*, serta menjaga kebersihan repository lewat `.gitignore` (menghindari unggahan `node_modules`, hasil *build*, dan berkas konfigurasi sensitif).

### 2. npm (Node Package Manager)
Mengelola dependensi dan otomatisasi alur kerja melalui `package.json` dan `package-lock.json` dengan aturan *semantic versioning*. Memisahkan `dependencies` (paket yang dibutuhkan saat aplikasi berjalan) dan `devDependencies` (alat bantu pengembangan dan *build*), sekaligus menjalankan perintah seperti `npm run dev` dan `npm run build`.

### 3. TypeScript & Peran Compiler / Transpiler
Menghadirkan *static typing* melalui *primitive types* (`string`, `number`, `boolean`), *array*, *interface*, *type alias*, *union type*, dan *generics* sederhana agar kesalahan tipe data dapat dicegah lebih awal. Dalam alur kerja web modern, TypeScript berfungsi sebagai **compiler / transpiler** yang memeriksa validitas tipe dan menerjemahkan kode TypeScript menjadi JavaScript standar agar dapat dijalankan oleh browser.

### 4. Vite & Peran Bundler
Berperan sebagai *development server* berkecepatan tinggi dan *build tool* modern. Saat pengembangan, Vite menyajikan modul secara instan dengan *Hot Module Replacement* (HMR); saat proses *build* produksi (`npm run build`), Vite berperan sebagai **bundler** yang mengemas, menyatukan, dan mengoptimalkan modul kode serta aset menjadi berkas siap *deploy*.

### 5. Environment Variables
Digunakan untuk menyimpan konfigurasi aplikasi non-rahasia pada berkas `.env` dengan pasangan variabel terstruktur yang dicontohkan melalui `.env.example`. Berkas `.env` diabaikan oleh Git melalui `.gitignore` agar kredensial atau kunci rahasia tidak pernah masuk ke repository maupun terekspos di sisi klien.

| Nama Variabel | Contoh Nilai | Keterangan |
| :--- | :--- | :--- |
| `VITE_APP_NAME` | `Manajemen Tugas Kuliah` | Nama aplikasi non-rahasia |
| `VITE_APP_VERSION` | `1.0.0` | Penanda versi aplikasi |

---

## Menjalankan Proyek Secara Lokal

1. **Salin berkas konfigurasi contoh**
   ```bash
   cp .env.example .env
