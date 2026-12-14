import readlineSync from 'readline-sync';

// Definisi tipe data pilihan biar input tidak sembarangan
type Kategori = 'VIP' | 'CAT 1' | 'Festival';
type Fase = 'Presale' | 'Normal' | '-';
type Metode = 'Transfer Bank' | 'E-Wallet' | 'Kartu Kredit';

// Cetakan struktur data untuk setiap transaksi tiket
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

// Array utama penampung seluruh data transaksi selama program jalan
const daftarTransaksi: TransaksiTiket[] = [];
const NAMA_FESTIVAL: string = 'Festival Musik Nikmati Suara';

// Penghitung otomatis untuk saran ID berikutnya
let idBerikutnya: number = 1;

// Hitung harga tiket dasar sesuai kategori dan fase penjualan
function hitungHargaTiket(kategori: Kategori, fase: Fase): number {
  let harga: number = 0;
  switch (kategori) {
    case 'VIP':
      if (fase === 'Presale') {
        harga = 1500000;
      } else if (fase === 'Normal') {
        harga = 2000000;
      }
      break;
    case 'CAT 1':
      harga = 1000000;
      break;
    case 'Festival':
      harga = 500000;
      break;
    default:
      harga = 0;
      break;
  }
  return harga;
}

// Hitung harga kaos official (khusus VIP dapat harga promo kalau Presale)
function hitungHargaKaos(kategori: Kategori, fase: Fase, beliKaos: boolean): number {
  let harga: number = 0;
  switch (kategori) {
    case 'VIP':
      if (beliKaos) {
        if (fase === 'Presale') {
          harga = 150000;
        } else {
          harga = 250000;
        }
      }
      break;
    case 'CAT 1':
      harga = 0;
      break;
    case 'Festival':
      harga = 0;
      break;
    default:
      harga = 0;
      break;
  }
  return harga;
}

// Fungsi bantu untuk memasukkan data awal (seed) ke dalam array
function tambahSeed(
  nama: string,
  kategori: Kategori,
  fase: Fase,
  beliKaos: boolean,
  metode: Metode,
  biayaAdmin: number
): void {
  const hargaTiket: number = hitungHargaTiket(kategori, fase);
  const hargaKaos: number = hitungHargaKaos(kategori, fase, beliKaos);
  let total: number = 0;
  total += hargaTiket;
  total += hargaKaos;
  total += biayaAdmin;

  daftarTransaksi.push({
    id: idBerikutnya,
    nama,
    kategori,
    fase,
    beliKaos,
    metode,
    hargaTiket,
    hargaKaos,
    biayaAdmin,
    total,
  });
  idBerikutnya += 1;
}

// Mengisi 5 data dummy saat program pertama kali dijalankan
function isiDataAwal(): void {
  tambahSeed('Andi Saputra', 'VIP', 'Presale', true, 'Transfer Bank', 5000);
  tambahSeed('Budi Santoso', 'CAT 1', '-', false, 'E-Wallet', 2000);
  tambahSeed('Citra Dewi', 'Festival', '-', false, 'Kartu Kredit', 10000);
  tambahSeed('Dina Marlina', 'VIP', 'Normal', true, 'E-Wallet', 2000);
  tambahSeed('Eko Prasetyo', 'VIP', 'Normal', false, 'Transfer Bank', 5000);
}

// Menentukan biaya admin berdasarkan metode pembayaran yang dipilih
function hitungBiayaAdmin(metode: Metode): number {
  let biaya: number = 0;
  switch (metode) {
    case 'Transfer Bank':
      biaya = 5000;
      break;
    case 'E-Wallet':
      biaya = 2000;
      break;
    case 'Kartu Kredit':
      biaya = 10000;
      break;
    default:
      biaya = 0;
      break;
  }
  return biaya;
}

// Menjumlahkan harga tiket, kaos, dan biaya admin menjadi total bayar
function hitungTotalBayar(hargaTiket: number, hargaKaos: number, biayaAdmin: number): number {
  let total: number = 0;
  if (hargaTiket > 0 && biayaAdmin >= 0) {
    total += hargaTiket;
    total += hargaKaos;
    total += biayaAdmin;
  }
  return total;
}

// Memastikan total bayar valid (tidak nol dan tidak negatif)
function cekTotalValid(total: number, hargaTiket: number): boolean {
  const tidakValid: boolean = total < 0 || hargaTiket <= 0;
  return !tidakValid && total !== 0;
}

// Menghitung persentase selisih hemat tiket VIP Presale dibanding Normal
function hitungPersenHemat(): number {
  const hargaNormal: number = hitungHargaTiket('VIP', 'Normal');
  const hargaPresale: number = hitungHargaTiket('VIP', 'Presale');
  let hasil: number = hargaNormal;
  hasil -= hargaPresale;
  hasil *= 100;
  hasil /= hargaNormal;
  return hasil;
}

// Menghitung rata-rata nominal transaksi dari seluruh data yang tersimpan
function hitungRataRata(data: TransaksiTiket[]): number {
  if (data.length === 0) {
    return 0;
  }
  let jumlah: number = 0;
  for (const t of data) {
    jumlah += t.total;
  }
  return Math.round(jumlah / data.length);
}

// Membagi nomor loket layanan (1-3) menggunakan sisa bagi (modulo) ID
function tentukanLoket(id: number): number {
  return (id % 3) + 1;
}

// Validasi input teks supaya user tidak mengosongkan isian
function inputTeksWajib(pertanyaan: string): string {
  while (true) {
    const nilai: string = readlineSync.question(pertanyaan).trim();
    if (nilai === '') {
      console.log('[!] Input tidak boleh kosong. Silakan isi kembali.');
    } else {
      return nilai;
    }
  }
}

// Validasi input angka bulat sesuai rentang min-max yang ditentukan
function inputAngkaRentang(pertanyaan: string, min: number, max: number): number {
  while (true) {
    const teks: string = readlineSync.question(pertanyaan).trim();
    if (teks === '') {
      console.log('[!] Input tidak boleh kosong.');
      continue;
    }
    const angka: number = Number(teks);
    if (Number.isNaN(angka) || !Number.isInteger(angka)) {
      console.log('[!] Input harus berupa angka bulat yang valid (bukan huruf/simbol).');
    } else if (angka < 0) {
      console.log('[!] Nilai tidak boleh negatif.');
    } else if (angka < min || angka > max) {
      console.log(`[!] Pilihan harus berada di rentang ${min} sampai ${max}.`);
    } else {
      return angka;
    }
  }
}

// Mengecek apakah nomor ID sudah pernah dipakai di daftarTransaksi
function cekIdDuplikat(idCek: number): boolean {
  for (const item of daftarTransaksi) {
    if (item.id === idCek) {
      return true;
    }
  }
  return false;
}

// Meminta input ID baru yang positif dan belum terdaftar
function inputIdUnik(): number {
  while (true) {
    const teks: string = readlineSync.question(
      `Masukkan ID Transaksi (saran ID baru: ${idBerikutnya}): `
    ).trim();
    if (teks === '') {
      console.log('[!] ID transaksi tidak boleh kosong.');
      continue;
    }
    const idInput: number = Number(teks);
    if (Number.isNaN(idInput) || !Number.isInteger(idInput)) {
      console.log('[!] ID transaksi harus berupa angka bulat.');
    } else if (idInput <= 0) {
      console.log('[!] ID transaksi harus bernilai positif (lebih dari 0).');
    } else if (cekIdDuplikat(idInput)) {
      console.log(`[!] ID ${idInput} sudah terdaftar! Gunakan nomor ID yang lain.`);
    } else {
      return idInput;
    }
  }
}

// Fitur 1 (Create): Tambah pemesanan tiket baru dan cetak struk
function tambahTransaksi(): void {
  console.log('\n--- TAMBAH TRANSAKSI PEMESANAN TIKET ---');

  const idBaru: number = inputIdUnik();
  const namaPembeli: string = inputTeksWajib('Masukkan Nama Pembeli: ');

  console.log('\nPilih Kategori Tiket:');
  console.log('1. VIP      (Presale Rp 1.500.000 / Normal Rp 2.000.000)');
  console.log('2. CAT 1    (Rp 1.000.000)');
  console.log('3. Festival (Rp 500.000)');
  const pilKategori: number = inputAngkaRentang('Pilih kategori (1-3): ', 1, 3);

  let kategori: Kategori = 'Festival';
  if (pilKategori === 1) {
    kategori = 'VIP';
  } else if (pilKategori === 2) {
    kategori = 'CAT 1';
  }

  let fase: Fase = '-';
  let beliKaos: boolean = false;

  // Opsi fase penjualan dan kaos official hanya muncul kalau kategori VIP
  if (kategori === 'VIP') {
    console.log('\nPilih Fase Penjualan VIP:');
    console.log('1. Presale (Tiket Rp 1.500.000, Kaos Rp 150.000)');
    console.log('2. Normal  (Tiket Rp 2.000.000, Kaos Rp 250.000)');
    const pilFase: number = inputAngkaRentang('Pilih fase (1-2): ', 1, 2);
    fase = pilFase === 1 ? 'Presale' : 'Normal';

    while (true) {
      const jawabKaos: string = readlineSync
        .question('Beli Kaos Official VIP? (y/n): ')
        .trim()
        .toLowerCase();
      if (jawabKaos === 'y') {
        beliKaos = true;
        break;
      } else if (jawabKaos === 'n') {
        beliKaos = false;
        break;
      } else {
        console.log('[!] Masukkan hanya huruf "y" untuk Ya atau "n" untuk Tidak.');
      }
    }
  }

  console.log('\nPilih Metode Pembayaran:');
  console.log('1. Transfer Bank (Biaya Admin Rp 5.000)');
  console.log('2. E-Wallet      (Biaya Admin Rp 2.000)');
  console.log('3. Kartu Kredit  (Biaya Admin Rp 10.000)');
  const pilMetode: number = inputAngkaRentang('Pilih metode pembayaran (1-3): ', 1, 3);

  let metode: Metode = 'Transfer Bank';
  if (pilMetode === 2) {
    metode = 'E-Wallet';
  } else if (pilMetode === 3) {
    metode = 'Kartu Kredit';
  }

  // Hitung rincian biaya otomatis
  const hargaTiket: number = hitungHargaTiket(kategori, fase);
  const hargaKaos: number = hitungHargaKaos(kategori, fase, beliKaos);
  const biayaAdmin: number = hitungBiayaAdmin(metode);
  const total: number = hitungTotalBayar(hargaTiket, hargaKaos, biayaAdmin);

  if (!cekTotalValid(total, hargaTiket)) {
    console.log('[!] Terjadi kesalahan perhitungan biaya. Transaksi dibatalkan.');
    return;
  }

  // Simpan objek transaksi baru ke array daftarTransaksi
  const transaksiBaru: TransaksiTiket = {
    id: idBaru,
    nama: namaPembeli,
    kategori,
    fase,
    beliKaos,
    metode,
    hargaTiket,
    hargaKaos,
    biayaAdmin,
    total,
  };
  daftarTransaksi.push(transaksiBaru);

  // Perbarui saran ID berikutnya supaya tetap urut di atas ID terbesar
  if (idBaru >= idBerikutnya) {
    idBerikutnya = idBaru + 1;
  }

  console.log('\n==========================================');
  console.log('      TRANSAKSI BERHASIL DISIMPAN!        ');
  console.log('==========================================');
  console.log(`ID Transaksi   : ${transaksiBaru.id}`);
  console.log(`Nama Pembeli   : ${transaksiBaru.nama}`);
  console.log(`Kategori Tiket : ${transaksiBaru.kategori} (Fase: ${transaksiBaru.fase})`);
  console.log(`Kaos Official  : ${transaksiBaru.beliKaos ? 'Ya' : 'Tidak'}`);
  console.log(`Metode Bayar   : ${transaksiBaru.metode}`);
  console.log(`Loket Layanan  : Loket ${tentukanLoket(transaksiBaru.id)}`);
  console.log('------------------------------------------');
  console.log(`Harga Tiket    : Rp ${transaksiBaru.hargaTiket}`);
  console.log(`Harga Kaos     : Rp ${transaksiBaru.hargaKaos}`);
  console.log(`Biaya Admin    : Rp ${transaksiBaru.biayaAdmin}`);
  console.log(`TOTAL BAYAR    : Rp ${transaksiBaru.total}`);
  console.log('==========================================');
}

// Menampilkan banner judul aplikasi saat pertama kali dibuka
function tampilkanWelcome(): void {
  console.log('==========================================');
  console.log('   SELAMAT DATANG DI KASIR TIKET KONSER   ');
  console.log('      FESTIVAL MUSIK NIKMATI SUARA        ');
  console.log('==========================================');
}

// Menampilkan pilihan menu utama beserta jumlah data transaksi saat ini
function tampilkanMenuUtama(): void {
  console.log('\n================ MENU UTAMA ==============');
  console.log('1. Tambah Transaksi   (Create)');
  console.log('2. Lihat Semua Data   (Read)');
  console.log('3. Detail Transaksi   (Read by ID)');
  console.log('4. Ubah Transaksi     (Update)');
  console.log('5. Hapus Transaksi    (Delete)');
  console.log('6. Cari Transaksi     (Search)');
  console.log('0. Keluar');
  console.log('==========================================');

  if (daftarTransaksi.length === 0) {
    console.log('Belum ada data transaksi.');
  } else {
    console.log(`Jumlah data transaksi: ${daftarTransaksi.length}`);
  }
}

// Fitur 2 (Read All): Menampilkan semua data transaksi dalam bentuk tabel
function lihatSemuaTransaksi(): void {
  console.log('\n================================================================================');
  console.log('                      DAFTAR SELURUH TRANSAKSI TIKET KONSER                     ');
  console.log('================================================================================');

  if (daftarTransaksi.length === 0) {
    console.log('[Info] Belum ada data transaksi yang tersimpan.');
    console.log('================================================================================');
    return;
  }

  console.log('ID | Nama Pembeli       | Kategori | Fase    | Kaos  | Metode        | Total');
  console.log('--------------------------------------------------------------------------------');

  // Iterasi seluruh array untuk mencetak tiap baris tabel
  for (let i = 0; i < daftarTransaksi.length; i++) {
    const t: TransaksiTiket = daftarTransaksi[i];
    const idStr: string = String(t.id).padEnd(2, ' ');
    const namaStr: string = t.nama.padEnd(18, ' ');
    const katStr: string = t.kategori.padEnd(8, ' ');
    const faseStr: string = t.fase.padEnd(7, ' ');
    const kaosStr: string = (t.beliKaos ? 'Ya' : 'Tidak').padEnd(5, ' ');
    const metStr: string = t.metode.padEnd(13, ' ');
    console.log(`${idStr} | ${namaStr} | ${katStr} | ${faseStr} | ${kaosStr} | ${metStr} | Rp ${t.total}`);
  }

  console.log('--------------------------------------------------------------------------------');
  console.log(`Total Transaksi : ${daftarTransaksi.length} data | Rata-rata Pembelian : Rp ${hitungRataRata(daftarTransaksi)}`);
  console.log('================================================================================');
}

// Fitur 3 (Read by ID): Mencari dan menampilkan struk detail satu transaksi
function detailTransaksi(): void {
  console.log('\n--- DETAIL TRANSAKSI PEMESANAN TIKET ---');

  if (daftarTransaksi.length === 0) {
    console.log('[Info] Belum ada data transaksi yang tersimpan.');
    return;
  }

  const idCari: number = inputAngkaRentang('Masukkan ID Transaksi yang dicari: ', 1, 999999);

  // Cari objek transaksi yang ID-nya cocok menggunakan .find()
  const transaksiDitemukan: TransaksiTiket | undefined = daftarTransaksi.find(
    (item: TransaksiTiket) => item.id === idCari
  );

  if (!transaksiDitemukan) {
    console.log(`[!] Transaksi dengan ID ${idCari} tidak ditemukan.`);
    return;
  }

  console.log('\n==========================================');
  console.log(`      DETAIL TRANSAKSI (ID: ${transaksiDitemukan.id})           `);
  console.log('==========================================');
  console.log(`ID Transaksi   : ${transaksiDitemukan.id}`);
  console.log(`Nama Pembeli   : ${transaksiDitemukan.nama}`);
  console.log(`Kategori Tiket : ${transaksiDitemukan.kategori}`);
  console.log(`Fase Penjualan : ${transaksiDitemukan.fase}`);
  console.log(`Kaos Official  : ${transaksiDitemukan.beliKaos ? 'Ya' : 'Tidak'}`);
  console.log(`Metode Bayar   : ${transaksiDitemukan.metode}`);
  console.log(`Loket Layanan  : Loket ${tentukanLoket(transaksiDitemukan.id)}`);
  console.log('------------------------------------------');
  console.log(`Harga Tiket    : Rp ${transaksiDitemukan.hargaTiket}`);
  console.log(`Harga Kaos     : Rp ${transaksiDitemukan.hargaKaos}`);
  console.log(`Biaya Admin    : Rp ${transaksiDitemukan.biayaAdmin}`);
  console.log(`TOTAL BAYAR    : Rp ${transaksiDitemukan.total}`);
  console.log('==========================================');
}

// Fitur 4 (Update): Mengubah data transaksi berdasarkan ID dan hitung ulang total
function ubahTransaksi(): void {
  console.log('\n--- UBAH DATA TRANSAKSI (UPDATE) ---');

  if (daftarTransaksi.length === 0) {
    console.log('[Info] Belum ada data transaksi yang dapat diubah.');
    return;
  }

  const idUbah: number = inputAngkaRentang('Masukkan ID Transaksi yang akan diubah: ', 1, 999999);
  // Cari posisi indeks data di dalam array
  const indeks: number = daftarTransaksi.findIndex((item: TransaksiTiket) => item.id === idUbah);

  if (indeks === -1) {
    console.log(`[!] Transaksi dengan ID ${idUbah} tidak ditemukan.`);
    return;
  }

  const dataLama: TransaksiTiket = daftarTransaksi[indeks];
  console.log('\nData Transaksi Saat Ini:');
  console.log(`- Nama Pembeli   : ${dataLama.nama}`);
  console.log(`- Kategori Tiket : ${dataLama.kategori} (Fase: ${dataLama.fase})`);
  console.log(`- Kaos Official  : ${dataLama.beliKaos ? 'Ya' : 'Tidak'}`);
  console.log(`- Metode Bayar   : ${dataLama.metode}`);
  console.log(`- Total Bayar    : Rp ${dataLama.total}`);
  console.log('(Tekan Enter langsung pada kolom yang tidak ingin diubah)\n');

  // Jika input kosong (Enter), tetap pakai data lama
  const inputNamaBaru: string = readlineSync
    .question(`Nama Pembeli baru [${dataLama.nama}]: `)
    .trim();
  const namaBaru: string = inputNamaBaru !== '' ? inputNamaBaru : dataLama.nama;

  let kategoriBaru: Kategori = dataLama.kategori;
  while (true) {
    const inputKat: string = readlineSync
      .question(`Kategori baru (1. VIP, 2. CAT 1, 3. Festival) [${dataLama.kategori}]: `)
      .trim();
    if (inputKat === '') {
      break;
    } else if (inputKat === '1') {
      kategoriBaru = 'VIP';
      break;
    } else if (inputKat === '2') {
      kategoriBaru = 'CAT 1';
      break;
    } else if (inputKat === '3') {
      kategoriBaru = 'Festival';
      break;
    } else {
      console.log('[!] Pilihan tidak valid. Masukkan 1, 2, 3, atau tekan Enter untuk melewati.');
    }
  }

  let faseBaru: Fase = '-';
  let beliKaosBaru: boolean = false;

  if (kategoriBaru === 'VIP') {
    const defaultFase: Fase = dataLama.fase === '-' ? 'Normal' : dataLama.fase;
    faseBaru = defaultFase;
    while (true) {
      const inputFase: string = readlineSync
        .question(`Fase VIP baru (1. Presale, 2. Normal) [${defaultFase}]: `)
        .trim();
      if (inputFase === '') {
        break;
      } else if (inputFase === '1') {
        faseBaru = 'Presale';
        break;
      } else if (inputFase === '2') {
        faseBaru = 'Normal';
        break;
      } else {
        console.log('[!] Pilihan tidak valid. Masukkan 1, 2, atau tekan Enter.');
      }
    }

    beliKaosBaru = dataLama.kategori === 'VIP' ? dataLama.beliKaos : false;
    while (true) {
      const inputKaos: string = readlineSync
        .question(`Beli Kaos VIP? (y/n) [${beliKaosBaru ? 'y' : 'n'}]: `)
        .trim()
        .toLowerCase();
      if (inputKaos === '') {
        break;
      } else if (inputKaos === 'y') {
        beliKaosBaru = true;
        break;
      } else if (inputKaos === 'n') {
        beliKaosBaru = false;
        break;
      } else {
        console.log('[!] Masukkan "y", "n", atau tekan Enter.');
      }
    }
  }

  let metodeBaru: Metode = dataLama.metode;
  while (true) {
    const inputMet: string = readlineSync
      .question(`Metode baru (1. Transfer Bank, 2. E-Wallet, 3. Kartu Kredit) [${dataLama.metode}]: `)
      .trim();
    if (inputMet === '') {
      break;
    } else if (inputMet === '1') {
      metodeBaru = 'Transfer Bank';
      break;
    } else if (inputMet === '2') {
      metodeBaru = 'E-Wallet';
      break;
    } else if (inputMet === '3') {
      metodeBaru = 'Kartu Kredit';
      break;
    } else {
      console.log('[!] Pilihan tidak valid. Masukkan 1, 2, 3, atau tekan Enter.');
    }
  }

  // Hitung ulang harga komponen setelah perubahan dan timpa data pada indeks terkait
  const hargaTiketBaru: number = hitungHargaTiket(kategoriBaru, faseBaru);
  const hargaKaosBaru: number = hitungHargaKaos(kategoriBaru, faseBaru, beliKaosBaru);
  const biayaAdminBaru: number = hitungBiayaAdmin(metodeBaru);
  const totalBaru: number = hitungTotalBayar(hargaTiketBaru, hargaKaosBaru, biayaAdminBaru);

  daftarTransaksi[indeks] = {
    id: dataLama.id,
    nama: namaBaru,
    kategori: kategoriBaru,
    fase: faseBaru,
    beliKaos: beliKaosBaru,
    metode: metodeBaru,
    hargaTiket: hargaTiketBaru,
    hargaKaos: hargaKaosBaru,
    biayaAdmin: biayaAdminBaru,
    total: totalBaru,
  };

  console.log('\n[v] Data transaksi berhasil diperbarui!');
  console.log(`Total Bayar Terbaru: Rp ${totalBaru}`);
}

// Fitur 5 (Delete): Menghapus transaksi berdasarkan ID dengan konfirmasi y/n
function hapusTransaksi(): void {
  console.log('\n--- HAPUS / BATALKAN TRANSAKSI (DELETE) ---');

  if (daftarTransaksi.length === 0) {
    console.log('[Info] Belum ada data transaksi yang dapat dihapus.');
    return;
  }

  const idHapus: number = inputAngkaRentang('Masukkan ID Transaksi yang akan dihapus: ', 1, 999999);
  const indeks: number = daftarTransaksi.findIndex((item: TransaksiTiket) => item.id === idHapus);

  if (indeks === -1) {
    console.log(`[!] Transaksi dengan ID ${idHapus} tidak ditemukan.`);
    return;
  }

  const target: TransaksiTiket = daftarTransaksi[indeks];
  console.log('\nRincian Transaksi yang Akan Dihapus:');
  console.log(`- ID Transaksi   : ${target.id}`);
  console.log(`- Nama Pembeli   : ${target.nama}`);
  console.log(`- Kategori Tiket : ${target.kategori} (Fase: ${target.fase})`);
  console.log(`- Total Bayar    : Rp ${target.total}`);

  while (true) {
    const konfirmasi: string = readlineSync
      .question('Apakah Anda yakin ingin menghapus transaksi ini? (y/n): ')
      .trim()
      .toLowerCase();

    if (konfirmasi === 'y') {
      // Hapus 1 elemen pada posisi indeks menggunakan .splice()
      daftarTransaksi.splice(indeks, 1);
      console.log(`\n[v] Transaksi ID ${idHapus} (${target.nama}) berhasil dihapus.`);
      break;
    } else if (konfirmasi === 'n') {
      console.log('\n[Info] Penghapusan transaksi dibatalkan.');
      break;
    } else {
      console.log('[!] Input tidak valid. Masukkan huruf "y" untuk Ya atau "n" untuk Batal.');
    }
  }
}

// Fungsi bantu pencocokan kata kunci nama (tidak sensitif huruf besar/kecil)
function cocokKataKunci(teksSumber: string, kataKunci: string): boolean {
  return teksSumber.toLowerCase().includes(kataKunci.trim().toLowerCase());
}

// Fitur 6 (Search): Cari transaksi berdasarkan kata kunci nama dan filter kategori
function cariTransaksi(): void {
  console.log('\n--- CARI TRANSAKSI PEMESANAN TIKET (SEARCH) ---');

  if (daftarTransaksi.length === 0) {
    console.log('[Info] Belum ada data transaksi yang tersimpan.');
    return;
  }

  const kataKunci: string = readlineSync
    .question('Masukkan kata kunci nama pembeli (tekan Enter untuk semua nama): ')
    .trim();

  console.log('\nFilter Kategori Tiket:');
  console.log('0. Semua Kategori');
  console.log('1. VIP');
  console.log('2. CAT 1');
  console.log('3. Festival');
  const pilFilter: number = inputAngkaRentang('Pilih filter kategori (0-3): ', 0, 3);

  let filterKategori: string = 'Semua';
  if (pilFilter === 1) {
    filterKategori = 'VIP';
  } else if (pilFilter === 2) {
    filterKategori = 'CAT 1';
  } else if (pilFilter === 3) {
    filterKategori = 'Festival';
  }

  // Saring data yang cocok dengan nama maupun kategori menggunakan .filter()
  const hasilPencarian: TransaksiTiket[] = daftarTransaksi.filter((item: TransaksiTiket) => {
    const cocokNama: boolean =
      kataKunci === '' ? true : cocokKataKunci(item.nama, kataKunci);
    const cocokKategori: boolean =
      filterKategori === 'Semua' ? true : item.kategori === filterKategori;
    return cocokNama && cocokKategori;
  });

  console.log('\n================================================================================');
  console.log(`HASIL PENCARIAN (Kata Kunci: "${kataKunci || '-'}", Kategori: ${filterKategori})`);
  console.log('================================================================================');

  if (hasilPencarian.length === 0) {
    console.log('[Info] Data transaksi yang sesuai dengan kriteria pencarian tidak ditemukan.');
    console.log('================================================================================');
    return;
  }

  console.log('ID | Nama Pembeli       | Kategori | Fase    | Kaos  | Metode        | Total');
  console.log('--------------------------------------------------------------------------------');

  // Cetak setiap hasil pencarian ke layar menggunakan .forEach()
  hasilPencarian.forEach((t: TransaksiTiket) => {
    const idStr: string = String(t.id).padEnd(2, ' ');
    const namaStr: string = t.nama.padEnd(18, ' ');
    const katStr: string = t.kategori.padEnd(8, ' ');
    const faseStr: string = t.fase.padEnd(7, ' ');
    const kaosStr: string = (t.beliKaos ? 'Ya' : 'Tidak').padEnd(5, ' ');
    const metStr: string = t.metode.padEnd(13, ' ');
    console.log(`${idStr} | ${namaStr} | ${katStr} | ${faseStr} | ${kaosStr} | ${metStr} | Rp ${t.total}`);
  });

  console.log('--------------------------------------------------------------------------------');
  console.log(`Jumlah Hasil Ditemukan: ${hasilPencarian.length} transaksi`);
  console.log('================================================================================');
}

// Alur kontrol utama program (perulangan menu hingga user memilih 0)
function mainMenu(): void {
  isiDataAwal();
  tampilkanWelcome();

  let jalan: boolean = true;
  do {
    tampilkanMenuUtama();
    const pilihan: string = readlineSync.question('Pilih menu (0-6): ').trim();

    if (pilihan === '') {
      console.log('[!] Pilihan tidak boleh kosong, pilih 0 sampai 6.');
      continue;
    }

    switch (pilihan) {
      case '1':
        tambahTransaksi();
        break;
      case '2':
        lihatSemuaTransaksi();
        break;
      case '3':
        detailTransaksi();
        break;
      case '4':
        ubahTransaksi();
        break;
      case '5':
        hapusTransaksi();
        break;
      case '6':
        cariTransaksi();
        break;
      case '0':
        jalan = false;
        break;
      default:
        console.log('[!] Pilihan menu tidak valid, pilih 0 sampai 6.');
        break;
    }
  } while (jalan);

  console.log('\n==========================================');
  console.log('    Terima kasih sudah membeli tiket!     ');
  console.log('==========================================');
}

// Jalankan aplikasi
mainMenu();