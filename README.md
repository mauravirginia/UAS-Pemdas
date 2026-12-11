# Sistem Kasir Tiket Konser Musik "Nikmati Suara"

**Kelas / Kelompok:** T1B / Kelompok-8  
**Link Repository:** [https://github.com/mauravirginia/UAS-Pemdas](https://github.com/mauravirginia/UAS-Pemdas)  
**Link Laporan (Google Docs):** [Buka Laporan UAS Kelompok 8](https://docs.google.com/document/d/1vSMgqZCG28D9ObFLMD45E0c3lVbPI5bb/edit?usp=sharing&ouid=116706816203598976258&rtpof=true&sd=true) | [Folder `docs/`](./docs/)  
**Mata Kuliah:** Pemrograman Dasar  
**Tahun Akademik:** 2026/2027  

---

## A. Daftar Anggota & Pembagian Tugas Per Progress

### 1. Progress 1 — Setup Repository, Proposal, & Draf Laporan Awal (23 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 1) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `main` | Membuat repository GitHub public, menyiapkan konfigurasi awal project (`.gitignore`, `tsconfig.json`, `package.json`, `src/index.ts`), menyusun `README.md` awal, serta mengunggah draf laporan awal ke folder `docs/`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `main` | Merumuskan analisis permasalahan, mengidentifikasi entitas serta properti data `TransaksiTiket`, dan menyusun draf proposal (BAB I Sub-bab 1.1 Deskripsi Masalah & 1.2 Decomposition Awal). |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `main` | Menjalankan uji coba program awal `"Hello console"` di lingkungan lokal serta menyusun rencana pembagian tugas pada Tabel Kontribusi Anggota (Sub-bab 3.2). |

---

### 2. Progress 2 — Flowchart Menu Utama, Fondasi Materi UTS, & Kerangka Menu (27 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 2) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-struktur-hitung-tiket` | Perancangan struktur data (`Kategori`, `Fase`, `Metode`, `interface TransaksiTiket`, array `daftarTransaksi`), implementasi fungsi bertipe & data awal (`hitungHargaTiket`, `hitungHargaKaos`, `tambahSeed`, `isiDataAwal`), manajemen *Pull Request* (`develop` -> `main`), serta pembaruan `README.md`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-hitung-admin-total` | Perancangan dan pembuatan **Flowchart alur menu utama** (BAB II Gambar 2.1) serta implementasi fungsi bertipe untuk kalkulasi biaya admin, total bayar, validasi, dan statistik operator (`hitungBiayaAdmin`, `hitungTotalBayar`, `cekTotalValid`, `hitungPersenHemat`, `hitungRataRata`, `tentukanLoket`). |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-menu-utama` | Penyusunan dan pembaruan **draf laporan** di folder `docs/` (BAB I Sub-bab 1.3–1.5, Sub-bab 2.2, Tabel 3.1, Tabel Kontribusi 3.2), implementasi tampilan & *loop* menu utama (`tampilkanWelcome`, `tampilkanMenuUtama`, `mainMenu`), kerangka fungsi CRUD + Search, serta pengambilan **Screenshot No. 1**. |

---

### 3. Progress 3 — Implementasi Fitur Create & Validasi Input Dasar (30 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 3) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-create-transaksi` | Implementasi fitur utama `tambahTransaksi()` (input properti pesanan lengkap, kalkulasi biaya otomatis, penyimpanan objek baru ke `daftarTransaksi` menggunakan `.push()`, dan cetak struk transaksi), pengelolaan *Pull Request* ber-review (`develop` -> `main`), serta pembaruan `README.md`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-validasi-input` | Implementasi modul validasi input dasar (`inputTeksWajib`, `inputAngkaRentang`, `cekIdDuplikat`, `inputIdUnik`) untuk menangani input kosong, bukan angka (`NaN`), nilai negatif, dan duplikasi ID, serta pembaruan langkah algoritma fitur Create pada **BAB I Sub-bab 1.5** laporan. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-integrasi-create` | Integrasi fungsi validasi dan `tambahTransaksi()` ke dalam `mainMenu()`, pembersihan kode uji coba sementara di `src/index.ts`, pengujian skenario Create & validasi input untuk **Screenshot No. 2**, serta pembaruan **Tabel 3.1** dan **Tabel Kontribusi 3.2** pada draf laporan di `docs/`. |

---

### 4. Progress 4 — Implementasi Fitur Read (Tampil Semua & Detail by ID) (2 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 4) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-read-semua` | Implementasi fitur `lihatSemuaTransaksi()` menggunakan perulangan (`for` / `forEach`) untuk menampilkan seluruh data `daftarTransaksi` dalam format tabel/daftar terminal yang rapi beserta penanganan kasus tepi apabila data kosong, manajemen *Pull Request* ber-review (`develop` -> `main`), serta pembaruan `README.md`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-read-detail` | Implementasi fitur `detailTransaksi()` menggunakan metode array `find()` / `findIndex()` untuk mencari dan menampilkan rincian lengkap 1 transaksi berdasarkan ID, penanganan kasus tepi apabila ID tidak ditemukan atau data kosong, serta pembaruan langkah algoritma fitur Read pada **BAB I Sub-bab 1.5** laporan. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-integrasi-read` | Integrasi fungsi `lihatSemuaTransaksi()` dan `detailTransaksi()` ke dalam `mainMenu()`, pengujian skenario Read (data tampil rapi, kondisi data kosong, dan ID tidak ditemukan) untuk **Screenshot No. 3**, serta pembaruan **Tabel 3.1** (baris *loop* & `find`/`findIndex`) dan **Tabel Kontribusi 3.2** pada draf laporan di `docs/`. |

---

### 5. Progress 5 — Implementasi Fitur Update & Delete (Konfirmasi Y/N) (4 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 5) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-update-transaksi` | Implementasi fitur `ubahTransaksi()` menggunakan `.findIndex()` untuk mencari data berdasarkan ID, menampilkan nilai lama, memperbolehkan melewati kolom yang tidak diubah (Enter), memvalidasi input baru, menghitung ulang total bayar, serta mengelola *Pull Request* (`develop` -> `main`) dan `README.md`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-delete-transaksi` | Implementasi fitur `hapusTransaksi()` menggunakan `.findIndex()` dan `.splice()` untuk menghapus data berdasarkan ID dengan konfirmasi `(y/n)`, penanganan kasus tepi apabila data kosong atau ID tidak ditemukan, serta pembaruan langkah algoritma Update & Delete pada **BAB I Sub-bab 1.5** laporan. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-integrasi-update-delete` | Integrasi dan verifikasi `ubahTransaksi()` serta `hapusTransaksi()` pada `mainMenu()`, pengujian skenario Update (melewati kolom kosong & ubah data) dan Delete (batal `n`, konfirmasi `y`, serta ID tidak ditemukan) untuk **Screenshot No. 4 & 5**, serta pembaruan **Tabel 3.1** (`findIndex` & `splice`) dan **Tabel Kontribusi 3.2**. |

---

### 6. Progress 6 — Implementasi Fitur Search & Kelengkapan Materi (7 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 6) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-read-search` | Implementasi fungsi pembantu pencocokan kata kunci *case-insensitive* (`cocokKataKunci()`), perapian struktur komentar dan deklarasi pada `src/index.ts`, pengelolaan *Pull Request* (`develop` -> `main`), serta pembaruan `README.md` dan draf laporan di `docs/`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-search-filter` | Implementasi penyaringan data dengan `.filter()` berdasarkan kombinasi kata kunci nama dan filter kategori tiket (`VIP`, `CAT 1`, `Festival`, atau semua kategori) serta penampilan tabel hasil dengan `.forEach()` dan jumlah data ditemukan pada `cariTransaksi()`, serta pembaruan langkah algoritma Search pada **BAB I Sub-bab 1.5** laporan. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-integrasi-search` | Integrasi dan verifikasi fitur `cariTransaksi()` pada menu utama (`Menu 6`), pengujian skenario Search (kata kunci huruf kecil + filter kategori serta hasil tidak ditemukan) untuk **Screenshot No. 6**, serta pelengkapan seluruh baris **Tabel 3.1** dan sinkronisasi **Tabel 3.2**. |

---

### 7. Progress 7 — Finalisasi Code Freeze, Revisi Flowchart, & Pengumpulan Akhir (10–11 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 7) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `main` (*Code Freeze*) | Melakukan perbaikan akhir dan melengkapi komentar Bahasa Indonesia di `src/index.ts`, memperbarui dokumentasi final `README.md` (instalasi, daftar fitur, tabel progress 6–7, & screenshot), serta menyiapkan arsip cadangan `.zip` tanpa `node_modules`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `main` (*Code Freeze*) | Melakukan sinkronisasi perubahan terbaru (`git pull` & review PR) dari repository, merevisi **Flowchart Alur Menu Utama** pada **BAB II** menggunakan struktur percabangan `switch` bertingkat sesuai standar, serta memfinalisasi **BAB I (Sub-bab 1.1–1.5)** pada laporan akhir. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `main` (*Code Freeze*) | Melakukan sinkronisasi repository lokal (`git pull`), menjalankan pengujian akhir (*end-to-end testing*) setelah pembaruan kode, mengambil **Screenshot No. 7** (*Commits & Insights > Contributors* GitHub), serta memfinalisasi format laporan `UAS_T1B_Kelompok-8.docx`. |

---

## B. Proposal & Analisis Awal

### 1. Tema & Deskripsi Masalah
- **Tema:** Sistem Kasir & Manajemen Pemesanan Tiket Konser Musik "Nikmati Suara" Berbasis Console (TypeScript).
- **Deskripsi Masalah:** Penyelenggara festival musik "Nikmati Suara" membutuhkan aplikasi kasir berbasis teks (*command-line*) yang praktis untuk memproses dan mengelola data pemesanan tiket secara terstruktur. Selain menghitung total pembayaran otomatis berdasarkan kategori tempat duduk (**VIP, CAT 1, Festival**), fase penjualan (**Presale/Normal**), tambahan **kaos official**, serta **biaya admin metode pembayaran** (Transfer Bank, E-Wallet, Kartu Kredit), kasir juga membutuhkan fitur pengelolaan riwayat transaksi (**CRUD + Search**) agar pencatatan penjualan dan pembaruan data pembeli dapat dilakukan dengan cepat tanpa kesalahan hitung manual.

### 2. Aturan Bisnis & Matriks Harga (Fondasi Logika UTS)
Sistem menerapkan aturan perhitungan biaya yang diadaptasi dari logika kasir UTS:

| Kategori Tiket | Fase Presale | Fase Normal | Opsi Kaos Official | Biaya Admin Pembayaran |
|---|---|---|---|---|
| **VIP** | Rp 1.500.000 | Rp 2.000.000 | Presale: Rp 150.000 / Normal: Rp 250.000 | **Transfer Bank:** Rp 5.000 |
| **CAT 1** | Rp 1.000.000 | Rp 1.000.000 | Tidak tersedia (Rp 0) | **E-Wallet:** Rp 2.000 |
| **Festival** | Rp 500.000 | Rp 500.000 | Tidak tersedia (Rp 0) | **Kartu Kredit:** Rp 10.000 |

---

## C. Desain Struktur Data, Interface Menu, & Arsitektur Fungsi

### 1. Definisi Interface Utama (`TransaksiTiket`)
Seluruh data transaksi pemesanan tiket disimpan dalam array `daftarTransaksi: TransaksiTiket[]` dengan struktur tipe data berikut:

```typescript
type Kategori = 'VIP' | 'CAT 1' | 'Festival';
type Fase = 'Presale' | 'Normal' | '-';
type Metode = 'Transfer Bank' | 'E-Wallet' | 'Kartu Kredit';

interface TransaksiTiket {
  id: number;          
  nama: string;        
  kategori: Kategori;  
  fase: Fase;          
  beliKaos: boolean;   
  metode: Metode;      
  hargaTiket: number;  
  hargaKaos: number;   
  biayaAdmin: number;  
  total: number;       
}

### 2. Daftar Fitur & Arsitektur Fungsi (`src/index.ts`)

| No. | Menu / Modul | Nama Fungsi | Deskripsi Fungsionalitas |
|---|---|---|---|
| 1 | **Tambah Transaksi (`Create`)** | `tambahTransaksi()` | Memvalidasi ID unik dan nama pembeli, memilih kategori/fase/kaos/metode bayar, menghitung total biaya otomatis, menyimpan objek baru dengan `.push()`, dan mencetak struk beserta nomor loket (`Loket 1–3`). |
| 2 | **Lihat Semua Data (`Read`)** | `lihatSemuaTransaksi()` | Menampilkan seluruh isi `daftarTransaksi` dalam bentuk tabel ringkas beserta total transaksi dan rata-rata nominal pembelian (`hitungRataRata()`). |
| 3 | **Detail Transaksi (`Read by ID`)** | `detailTransaksi()` | Mencari transaksi berdasarkan ID menggunakan `.find()` dan menampilkan struk rincian lengkap. |
| 4 | **Ubah Transaksi (`Update`)** | `ubahTransaksi()` | Mencari transaksi dengan `.findIndex()`, memperbarui data (mendukung *skip* kolom dengan `Enter`), menghitung ulang biaya, dan menyimpan perubahan. |
| 5 | **Hapus Transaksi (`Delete`)** | `hapusTransaksi()` | Mencari transaksi dengan `.findIndex()`, meminta konfirmasi `(y/n)`, dan menghapus data menggunakan `.splice()`. |
| 6 | **Cari Transaksi (`Search`)** | `cariTransaksi()` | Menyaring data menggunakan `.filter()` berdasarkan kata kunci nama pembeli (*case-insensitive*) dan filter kategori tiket. |
| 0 | **Menu Utama & Keluar** | `mainMenu()` | Menginisialisasi 5 data awal (`isiDataAwal()`), menampilkan banner & menu utama dalam perulangan `do...while`, serta mengevaluasi pilihan dengan `switch`. |

---

## D. Cara Instalasi dan Menjalankan Program

1. **Pastikan Prasyarat Terpasang**  
   Pastikan **Node.js** dan **npm** sudah terinstal di perangkat.
2. **Clone Repository**  
   ```bash
   git clone [https://github.com/mauravirginia/UAS-Pemdas.git](https://github.com/mauravirginia/UAS-Pemdas.git)
   cd UAS-Pemdas

---

## E. Dokumentasi Screenshot Program & Repository

### 1. Welcome Banner & Menu Utama
<img src="./docs/screenshot1.png" alt="Screenshot 1 - Menu Utama" width="750"/>

### 2. Tambah Transaksi (`Create`) & Validasi Input
<img src="./docs/screenshot2.png" alt="Screenshot 2 - Create" width="750"/>
<img src="./docs/screenshot2.1.png" alt="Screenshot 2.1 - Create" width="750"/>

### 3. Lihat Semua Data & Detail Transaksi (`Read`)
<img src="./docs/screenshot3.png" alt="Screenshot 3 - Read" width="750"/>
<img src="./docs/screenshot3.1.png" alt="Screenshot 3.1 - Read" width="750"/>
<img src="./docs/screenshot3.2.png" alt="Screenshot 3.2 - Read" width="750"/>

### 4. Ubah Data Transaksi (`Update`)
<img src="./docs/screenshot4.png" alt="Screenshot 4 - Update" width="750"/>
<img src="./docs/screenshot4.1.png" alt="Screenshot 4.1 - Update" width="750"/>
<img src="./docs/screenshot4.2.png" alt="Screenshot 4.2 - Update" width="750"/>
<img src="./docs/screenshot4.3.png" alt="Screenshot 4.3 - Update" width="750"/>
<img src="./docs/screenshot4.4.png" alt="Screenshot 4.4 - Update" width="750"/>

### 5. Hapus Data Transaksi dengan Konfirmasi (`Delete`)
<img src="./docs/screenshot5.png" alt="Screenshot 5 - Delete" width="750"/>
<img src="./docs/screenshot5.1.png" alt="Screenshot 5.1 - Delete" width="750"/>
<img src="./docs/screenshot5.2.png" alt="Screenshot 5.2 - Delete" width="750"/>

### 6. Cari & Filter Transaksi (`Search`)
<img src="./docs/screenshot6.png" alt="Screenshot 6 - Search" width="750"/>
<img src="./docs/screenshot6.png" alt="Screenshot 6.1 - Search" width="750"/>

### 7. Riwayat *Commits* & *Insights > Contributors* GitHub
<img src="./docs/screenshot7.png" alt="Screenshot 7 - Commit" width="750"/>
<img src="./docs/screenshot7.png" alt="Screenshot 7.1 - Contributors" width="750"/>