# Sistem Kasir Tiket Konser Musik "Nikmati Suara" 

**Kelas / Kelompok:** T1B / Kelompok-8  
**Link Repository:** https://github.com/mauravirginia/UAS-Pemdas  
**Link Laporan (Google Docs):** [Buka Laporan UAS Kelompok 8](https://docs.google.com/document/d/1vSMgqZCG28D9ObFLMD45E0c3lVbPI5bb/edit?usp=sharing&ouid=116706816203598976258&rtpof=true&sd=true) | [Folder `docs/`](./docs/)  
**Mata Kuliah:** Pemrograman Dasar  
**Tahun Akademik:** 2026/2027  

---

## A. Daftar Anggota & Pembagian Tugas

| No. | Nama Anggota | NIM | Akun GitHub | Tugas dan Tanggung Jawab |
|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | Bertanggung jawab dalam pengelolaan repository GitHub, konfigurasi awal project (`.gitignore`, `tsconfig.json`, `package.json`), analisis permasalahan, Dokumentasi project (`README.md` & draft laporan) serta pengembangan fitur **Create** & **Update** transaksi/tiket. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | Bertanggung jawab dalam penyusunan proposal/ Laporan, identifikasi entitas dan properti data, serta pengembangan fitur **Read** & **Search** riwayat pemesanan. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | Bertanggung jawab dalam pencatatan kontribusi anggota, pengembangan fitur **Delete** & kalkulasi biaya, serta pengujian program bisa berjalan atau tidak. |

---

## B. Proposal & Analisis Awal

### 1. Tema & Deskripsi Masalah
- **Tema:** Sistem Kasir & Manajemen Pemesanan Tiket Konser Musik "Nikmati Suara" Berbasis Console (TypeScript).
- **Deskripsi Masalah:** Penyelenggara festival musik "Nikmati Suara" membutuhkan aplikasi kasir berbasis teks (*command-line*) yang praktis untuk memproses dan mengelola data pemesanan tiket secara terstruktur. Selain menghitung total pembayaran otomatis berdasarkan kategori tempat duduk (**VIP, CAT 1, Festival**), fase penjualan (**Presale/Normal**), tambahan **kaos merchandise**, serta **biaya admin metode pembayaran** (Transfer Bank, E-Wallet, Kartu Kredit), kasir juga membutuhkan fitur pengelolaan riwayat transaksi (**CRUD + Search**) agar pencatatan penjualan dan pembaruan data pembeli dapat dilakukan dengan cepat tanpa kesalahan hitung manual.

### 2. Identifikasi Entitas & Properti Data
**Entitas Utama: `TransaksiTiket`**
- `idTransaksi`: `string` — Kode unik transaksi (contoh: `TRX-001`)
- `namaPembeli`: `string` — Nama lengkap pembeli tiket
- `kategoriTiket`: `string` — Pilihan area tempat duduk (`VIP`, `CAT 1`, atau `Festival`)
- `fasePenjualan`: `string` — Fase pembelian tiket (`Presale` atau `Normal`)
- `beliKaos`: `boolean` — Status pembelian kaos *merchandise* (`true` / `false`)
- `metodePembayaran`: `string` — Metode pembayaran (`Transfer Bank`, `E-Wallet`, atau `Kartu Kredit`)
- `hargaTiket`: `number` — Harga tiket dasar sesuai kategori dan fase penjualan
- `hargaKaos`: `number` — Harga kaos (*promo* Rp 150.000 saat Presale atau Rp 250.000 saat Normal; Rp 0 jika tidak beli)
- `biayaAdmin`: `number` — Biaya admin metode pembayaran (Bank: Rp 5.000, E-Wallet: Rp 2.000, Kartu Kredit: Rp 10.000)
- `totalBayar`: `number` — Akumulasi total pembayaran (`hargaTiket + hargaKaos + biayaAdmin`)

### 3. Daftar Fitur Utama (CRUD + Search) & Decomposition Awal
1. **Create (Tambah Transaksi Pemesanan Tiket):**
  - Menerima input data pembeli, kategori tiket, fase penjualan, opsi kaos *merchandise*, dan metode pembayaran.
  - Menjalankan sub-proses kalkulasi harga tiket dasar, promo kaos (khusus Presale), biaya admin, dan total bayar secara otomatis, lalu menyimpan transaksi ke dalam daftar/array dan mencetak struk.
2. **Read (Tampilkan Semua Riwayat Transaksi):**
  - Menampilkan seluruh daftar transaksi tiket yang sudah tercatat beserta rincian kategori, status kaos, metode pembayaran, dan total pendapatan.
3. **Update (Ubah Data Transaksi):**
  - Mencari transaksi berdasarkan `idTransaksi`, memungkinkan kasir memperbarui data (seperti perubahan kategori tiket, status pembelian kaos, atau metode pembayaran), lalu menghitung ulang `totalBayar` secara otomatis.
4. **Delete (Hapus / Batalkan Transaksi):**
  - Menghapus data transaksi berdasarkan `idTransaksi` apabila terjadi pembatalan pesanan oleh pembeli (disertai konfirmasi sebelum menghapus).
5. **Search (Cari Transaksi):**
  - Mencari data pemesanan berdasarkan **ID Transaksi**, **Nama Pembeli**, atau filter **Kategori Tiket** (`VIP` / `CAT 1` / `Festival`).

---

## C. Rencana Pengembangan Project
Pengembangan project dilakukan melalui beberapa tahapan:
1. Persiapan repository public dan konfigurasi awal TypeScript (`.gitignore`, `tsconfig.json`, `package.json`, `src/index.ts`).
2. Penyusunan proposal, analisis permasalahan, serta draft awal laporan (Sampul, Sub-bab 1.1, 1.2, dan rencana 3.2) di folder `docs/`.
3. Perancangan struktur data (`interface`/`type` `TransaksiTiket`) dan alur logika program (*decomposition*).
4. Implementasi fitur CRUD + Search serta integrasi logika perhitungan kasir dari versi UTS.
5. Pengujian dan evaluasi program pada seluruh skenario input dan validasi.
6. Penyusunan dokumentasi akhir dan laporan UAS.

---

## D. Progress Pengerjaan

### Progress 1
- [X] Membuat repository GitHub dengan visibilitas **Public**.
- [X] Menyiapkan struktur awal project (`.gitignore`, `tsconfig.json`, `package.json`, dan `src/index.ts`).
- [X] Menyiapkan program `"Hello console/world"` di `src/index.ts` dan memastikan dapat dijalankan oleh semua anggota.
- [X] Setiap anggota melakukan minimal 1 *commit* menggunakan akun GitHub masing-masing.
- [X] Melengkapi `README.md` awal (daftar anggota, NIM, akun GitHub, dan tabel pembagian tugas).
- [X] Mengunggah proposal & analisis awal (tema, deskripsi masalah, entitas & properti, fitur CRUD + Search, *decomposition* awal) pada `docs/` atau `README.md`.
- [X] Menyimpan draft awal laporan (Halaman Sampul, Sub-bab 1.1, 1.2 awal, dan # Sistem Kasir Tiket Konser Musik "Nikmati Suara"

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
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-struktur-hitung-tiket` | Perancangan struktur data (`Kategori`, `Fase`, `Metode`, `interface TransaksiTiket`, array `daftarTransaksi`), implementasi fungsi bertipe & data awal (`hitungHargaTiket`, `hitungHargaKaos`, `tambahSeed`, `isiDataAwal`), manajemen *Pull Request* (`develop` $\rightarrow$ `main`), serta pembaruan `README.md`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-hitung-admin-total` | Perancangan dan pembuatan **Flowchart alur menu utama** (BAB II Gambar 2.1) serta implementasi fungsi bertipe untuk kalkulasi biaya admin, total bayar, validasi, dan statistik operator (`hitungBiayaAdmin`, `hitungTotalBayar`, `cekTotalValid`, `hitungPersenHemat`, `hitungRataRata`, `tentukanLoket`). |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-menu-utama` | Penyusunan dan pembaruan **draf laporan** di folder `docs/` (BAB I Sub-bab 1.3–1.5, Sub-bab 2.2, Tabel 3.1, Tabel Kontribusi 3.2), implementasi tampilan & *loop* menu utama (`tampilkanWelcome`, `tampilkanMenuUtama`, `mainMenu`), kerangka fungsi CRUD + Search, serta pengambilan **Screenshot No. 1**. |

---

### 3. Progress 3 — Implementasi Fitur Create & Validasi Input Dasar (30 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 3) |
|---|---|---|---|---|---|
| 1 | Maura Virginia Alfareza | `263140701111001` | `@mauravirginia` | `fitur-create-transaksi` | Implementasi fitur utama `tambahTransaksi()` (input properti pesanan lengkap, kalkulasi biaya otomatis, penyimpanan objek baru ke `daftarTransaksi` menggunakan `.push()`, dan cetak struk transaksi), pengelolaan *Pull Request* ber-review (`develop` $\rightarrow$ `main`), serta pembaruan `README.md`. |
| 2 | Trinanda Grace Tampubolon | `263140700111046` | `@trinandagrace` | `fitur-validasi-input` | Implementasi modul validasi input dasar (`inputTeksWajib`, `inputAngkaRentang`, `cekIdDuplikat`, `inputIdUnik`) untuk menangani input kosong, bukan angka (`NaN`), nilai negatif, dan duplikasi ID, serta pembaruan langkah algoritma fitur Create pada **BAB I Sub-bab 1.5** laporan. |
| 3 | Jon Kevin Prayoga Purba | `263140700111040` | `@KevinnPrayogga7` | `fitur-integrasi-create` | Integrasi fungsi validasi dan `tambahTransaksi()` ke dalam `mainMenu()`, pembersihan kode uji coba sementara di `src/index.ts`, pengujian skenario Create & validasi input untuk **Screenshot No. 2**, serta pembaruan **Tabel 3.1** dan **Tabel Kontribusi 3.2** pada draf laporan di `docs/`. |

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
  id: number;          // Kode unik transaksi otomatis (contoh: 1, 2, 3)
  nama: string;        // Nama lengkap pembeli tiket
  kategori: Kategori;  // "VIP" | "CAT 1" | "Festival"
  fase: Fase;          // "Presale" | "Normal" | "-"
  beliKaos: boolean;   // true jika membeli kaos official, false jika tidak
  metode: Metode;      // "Transfer Bank" | "E-Wallet" | "Kartu Kredit"
  hargaTiket: number;  // Harga dasar tiket sesuai kategori & fase
  hargaKaos: number;   // Harga kaos official (khusus pembeli VIP)
  biayaAdmin: number;  // Biaya admin sesuai metode pembayaran
  total: number;       // Akumulasi (hargaTiket + hargaKaos + biayaAdmin)
}