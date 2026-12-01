# ParkirUB (UBParkir) — Sistem Pemantauan Slot Parkir Universitas Brawijaya

Antarmuka web statis untuk memantau ketersediaan slot parkir kampus Universitas Brawijaya, melihat denah area, rekomendasi alternatif terdekat, prediksi jam padat, serta pelaporan kendala parkir. Dibangun dengan teknologi web standar tanpa bundler: **HTML5, CSS3, JavaScript (ES6), Bootstrap 5.3.3, dan Bootstrap Icons 1.11.3**.

---

## Cara Menjalankan (Quick Start)

1. Buka [`index.html`](index.html) langsung di browser modern (Chrome, Edge, Firefox) atau jalankan static server lokal (mis. Live Server).
2. Pilih salah satu alur masuk:
   - **Akun SSO UB (Demo):** Isi NIM/email dan kata sandi (contoh: `rifqi@student.ub.ac.id` atau `215150201111001` dengan sandi `brawijaya123`), lalu klik **Masuk dengan SSO UB**.
   - **Mode Tamu:** Klik **Masuk sebagai Tamu** untuk akses cepat tanpa login.

---

## Mode Tamu (Guest) vs Akun SSO UB

| Halaman | File | Mode Tamu (Guest) | Akun SSO UB |
| :--- | :--- | :---: | :---: |
| **Dashboard Ringkasan** | `dashboard.html` | Terbatas (area populer & grafik prediksi) | Penuh (area favorit & grafik prediksi) |
| **Daftar & Filter Area Parkir** | `area-parkir.html` | Dapat diakses (denah lihat saja) | Penuh (termasuk pesan slot sementara) |
| **Detail Slot & Denah Visual** | `detail-parkir.html` | Dapat diakses | Dapat diakses |
| **Alternatif Parkir & Rute** | `alternatif.html` | Dapat diakses (rute default) | Penuh (termasuk ubah aplikasi navigasi) |
| **Prediksi Traffic & Jam Sibuk** | `prediksi.html` | Dapat diakses | Dapat diakses |
| **Laporan Kejadian & Feedback** | `laporan.html` | Terkunci (Khusus SSO UB) | Dapat diakses |
| **Profil Mahasiswa** | `profil.html` | Terkunci (Khusus SSO UB) | Dapat diakses |
| **Data Kendaraan** | `data-kendaraan.html` | Terkunci (Khusus SSO UB) | Dapat diakses |
| **Pengaturan Dashboard** | `pengaturan-dashboard.html` | Terkunci (Khusus SSO UB) | Dapat diakses |
| **Opsi Navigasi Kustom** | `opsi-navigasi.html` | Terkunci (Khusus SSO UB) | Dapat diakses |

---

## Ringkasan 11 Halaman & Fitur Utama

### Akses & Pemantauan
1. **Login (`index.html`)** — Layout split-screen Navy/Slate dengan ilustrasi matriks slot parkir interaktif, form login SSO UB (dengan toggle lihat sandi), dan tombol **Masuk sebagai Tamu**.
2. **Dashboard (`dashboard.html`)** — Kartu area favorit interaktif (sinkron dari `localStorage`), grafik batang keterisian per jam FILKOM (`06–15 WIB`) dengan dukungan klik & keyboard, serta menu cepat.
3. **Area Parkir (`area-parkir.html`)** — Daftar 5 area fakultas (FILKOM, Fakultas Teknik, FEB, FIA, Fakultas Pertanian), filter status (*Semua*, *Lega*, *Hampir penuh*, *Penuh*), serta modal denah slot interaktif.
4. **Detail Parkir FILKOM (`detail-parkir.html`)** — Hero card status sensor live (`HH.mm WIB`), rincian kapasitas Motor (`9/120`) & Mobil (`3/30`), skematik denah jalur masuk, dan tombol buka lokasi/alternatif.
5. **Alternatif Parkir (`alternatif.html`)** — Banner peringatan kondisi padat, 3 rekomendasi area terdekat (FT, FIA, FIB) dengan estimasi jarak/waktu dan tombol rute, serta pengaturan aplikasi peta.
6. **Prediksi Traffic (`prediksi.html`)** — Filter area (FILKOM, Fakultas Teknik, FEB) & rentang waktu (`06–08` s.d. `14–16 WIB`), ringkasan puncak keterisian, dan grafik batang 10 jam dengan highlight otomatis.

### Layanan & Pengaturan (SSO UB)
7. **Laporan & Feedback (`laporan.html`)** — Tab segmented *Laporan Kejadian* (pilihan kategori, unggah foto opsional, tiket konfirmasi) dan *Feedback* (rating 1–5 bintang interaktif, topik masukan, form saran).
8. **Profil (`profil.html`)** — Kartu identitas mahasiswa, ringkasan preferensi aktif (kendaraan, jumlah area favorit, aplikasi navigasi), dan dialog konfirmasi logout.
9. **Data Kendaraan (`data-kendaraan.html`)** — Form jenis kendaraan (*Motor*/*Mobil*), nomor plat, merek/model, warna, dan ciri khusus yang tersimpan lokal.
10. **Pengaturan Dashboard (`pengaturan-dashboard.html`)** — Seleksi maksimal 3 dari 6 area parkir dengan preview langsung dan notifikasi batas kuota.
11. **Opsi Navigasi (`opsi-navigasi.html`)** — Pilihan aplikasi peta bawaan (*Google Maps*, *Waze*, *Apple Maps*) dengan simpan otomatis.

---

## Arsitektur Styling & State Lokal

- **Global-First CSS (`css/global.css`):** Seluruh token warna/tipografi/spacing, reset, aksesibilitas, UI Mode Tamu, serta komponen bersama (`.ub-card`, `.ub-surface-dark`, `.ub-btn-*`, `.ub-pill`, `.ub-form-*`, `.ub-chart*`, `.ub-icon-box`, `.status-badge`, toast, modal) disatukan di `css/global.css` dan dimuat oleh semua 11 halaman.
- **Page-Specific CSS:** File `css/<page>.css` hanya menyimpan layout atau komponen unik halaman (halaman tanpa style unik seperti `data-kendaraan.html` dan `prediksi.html` cukup memuat `css/global.css`).
- **Design System Spec:** Token dan panduan visual terdokumentasi di [`DESIGN.md`](DESIGN.md).
- **Penyimpanan Browser:**
  - `sessionStorage`: status sesi (`ubparkir_role`, `ubparkir_logged_in`, `ubparkir_user`).
  - `localStorage`: preferensi pengguna (`ubparkir_fav_areas`, `ubparkir_nav_app`, `ubparkir_vehicle`).

---

## Struktur Proyek

```text
UBParkir/
├── favicon.svg                      # Ikon tab browser
├── index.html                       # Halaman Login SSO & Mode Tamu
├── dashboard.html                   # Dashboard ringkasan parkir
├── area-parkir.html                 # Daftar & filter area parkir UB
├── detail-parkir.html               # Detail slot & denah Parkir FILKOM
├── alternatif.html                  # Rekomendasi area alternatif terdekat
├── prediksi.html                    # Prediksi traffic & jam padat
├── laporan.html                     # Laporan kejadian & feedback
├── profil.html                      # Profil mahasiswa & menu pengaturan
├── data-kendaraan.html              # Formulir data kendaraan
├── pengaturan-dashboard.html        # Pilihan area favorit dashboard (maks 3)
├── opsi-navigasi.html               # Pilihan aplikasi navigasi default
├── css/
│   ├── global.css                   # Token, reset, komponen bersama (.ub-*), & Mode Tamu
│   ├── login.css                    # Layout split-panel & matriks ilustrasi login
│   ├── dashboard.css                # Footer kartu area & tombol menu cepat
│   ├── area.css                     # Ikon filter & grid denah modal
│   ├── detail.css                   # Indikator sensor & kanvas denah area
│   ├── alternatif.css               # Banner peringatan & layout kartu alternatif
│   ├── laporan.css                  # Tab bar, rating bintang, & tombol foto
│   ├── profil.css                   # Avatar profil, tombol logout, & baris menu
│   ├── pengaturan-dashboard.css     # Status bar, checkbox area, & daftar preview
│   └── opsi-navigasi.css            # Wrapper opsi & indikator radio navigasi
├── js/
│   ├── auth.js                      # Manajemen sesi SSO/Mode Tamu & access gate
│   ├── common.js                    # Drawer sidebar mobile, toast, & utilitas rute
│   ├── parking-data.js              # Katalog data area parkir & data prediksi
│   ├── login.js                     # Alur login SSO, mode tamu, & toggle sandi
│   ├── dashboard.js                 # Sinkronisasi area favorit & grafik interaktif
│   ├── area.js                      # Filter status area & modal denah slot
│   ├── detail.js                    # Jam sensor live & interaksi denah FILKOM
│   ├── alternatif.js                # Aksi rute & modal ganti aplikasi peta
│   ├── prediksi.js                  # Filter area/waktu & update grafik prediksi
│   ├── laporan.js                   # Tab laporan/feedback, rating bintang, & upload foto
│   ├── profil.js                    # Ringkasan profil & modal konfirmasi logout
│   ├── kendaraan.js                 # Form data kendaraan & simpan ke localStorage
│   ├── pengaturan-dashboard.js      # Seleksi maks 3 area favorit & preview
│   └── opsi-navigasi.js             # Pemilihan aplikasi navigasi & simpan otomatis
├── DESIGN.md                        # Spesifikasi design tokens & komponen UI
└── README.md                        # Dokumentasi proyek
```
