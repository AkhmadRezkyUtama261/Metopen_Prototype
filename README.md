# Prototype Website: Running Monitoring System

Website prototype ini dirancang untuk memenuhi tugas mata kuliah **Metode Penelitian (Metopen)**. Sistem ini berfungsi untuk membantu pengguna memantau jadwal latihan, mencatat aktivitas lari harian, melihat riwayat latihan, dan memantau perkembangan statistik serta reminder latihan dalam satu dashboard terintegrasi.

## 🌟 Fitur Utama
Sesuai dengan dokumen rancangan kegiatan Metopen, prototype ini mencakup:
1. **Autentikasi Pengguna**: Halaman Login dan Registrasi akun baru secara dinamis.
2. **Dashboard Monitoring**: Ringkasan metrik latihan mingguan, grafik kemajuan, target mingguan, dan reminder latihan terdekat.
3. **Jadwal Latihan**: Mengelola jadwal latihan lari (Tambah, Lihat, dan Hapus jadwal).
4. **Aktivitas Latihan**: Mencatat aktivitas latihan lari yang baru selesai dilakukan (Tanggal, jenis aktivitas, jarak, durasi, dan otomatisasi kalkulasi *pace*).
5. **Riwayat Latihan**: Menampilkan arsip histori latihan dalam bentuk kartu dengan fitur pencarian (*search filter*) interaktif.
6. **Statistik Latihan**: Menampilkan statistik bulanan (total jarak, rata-rata pace, konsistensi mingguan, kalori terbakar), progress bar, grafik perkembangan harian (Senin, Rabu, Minggu), dan detail statistik.
7. **Reminder Latihan**: Mengatur pengingat latihan lari agar latihan tetap konsisten.

## 💾 Database Sederhana (*Simple Database*)
Untuk memudahkan demonstrasi tanpa memerlukan pengaturan server backend yang rumit, prototype ini menggunakan **Web Storage (`localStorage` browser)**. 
- Data akun pengguna, jadwal, aktivitas, dan reminder disimpan secara persisten di browser.
- Data **tidak akan hilang** bahkan saat halaman di-refresh.
- Dilengkapi dengan *seeding data* otomatis pada pembukaan pertama kali agar tampilan antarmuka terisi data contoh yang presisi sesuai dengan screenshot rancangan tugas Anda.

## 🔑 Akun Login Default
Anda dapat masuk ke sistem dengan akun bawaan berikut:
- **Username**: `akhmad`
- **Password**: `password`

*Atau, Anda dapat mendaftarkan akun baru melalui tab **Daftar** pada halaman Login.*

## 🚀 Cara Menjalankan Prototype di VS Code
Untuk menjalankan website ini melalui VS Code menggunakan **Live Server**:

1. Buka folder workspace `Metopen` ini di VS Code Anda.
2. Pastikan Anda telah menginstal ekstensi **Live Server** di VS Code.
3. Klik kanan pada file `index.html` dan pilih **Open with Live Server** (atau klik tombol **Go Live** di bar bagian bawah VS Code).
4. Website akan terbuka secara otomatis di browser default Anda pada alamat `http://127.0.0.1:5500/index.html` atau port serupa.

## 📂 Struktur File
```
├── index.html          # Struktur HTML5 (Layout SPA)
├── README.md           # Dokumentasi Panduan Project
├── css/
│   └── styles.css      # Styling CSS3 Kustom (Responsive & Premium)
├── js/
│   ├── db.js           # Manajemen Database Lokal (localStorage)
│   └── app.js          # Controller Logika UI & Navigasi
└── *.png               # Screenshot referensi rancangan asli
```
