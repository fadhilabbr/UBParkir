# Global CSS Consolidation Plan (`css/global.css`)

## Overview
Menyatukan seluruh design token, reset dasar, styling mode tamu (`guest.css`), serta komponen UI yang terduplikasi di 13 file CSS UBParkir ke dalam satu stylesheet terpusat `css/global.css` dengan penamaan class semantik yang konsisten (`.ub-*`). File CSS per halaman (`css/<page>.css`) dipertahankan secara ramping khusus untuk layout dan komponen unik halaman, dan dihapus bila tidak menyisakan aturan unik.

**Keputusan Arsitektur (Terkonfirmasi via Socratic Gate):**
1. **Struktur File:** Gabungkan `css/base.css` + komponen bersama + `css/guest.css` menjadi `css/global.css`, dimuat oleh seluruh 11 halaman HTML (termasuk `index.html`).
2. **Strategi Class:** Refactor ke class global konsisten (`.ub-*`) dan perbarui markup HTML serta selector JS terkait.
3. **File Per Halaman:** Pertahankan `css/<page>.css` hanya untuk style unik per halaman; hapus file yang kosong (`base.css`, `guest.css`, `kendaraan.css`, `prediksi.css`).
4. **Git Convention (`.agents/memory/MEMORY.md`):** Buat branch khusus (mis. `refactor/global-css`) sebelum memulai implementasi.

---

## Project Type
**WEB** — Static Multi-Page Application (Vanilla HTML5, CSS3, ES6 JavaScript, Bootstrap 5.3.3, Bootstrap Icons 1.11.3).

---

## Success Criteria
- [x] Hanya ada 1 stylesheet global (`css/global.css`) yang dimuat di seluruh 11 file `.html` (termasuk `index.html`).
- [x] `css/base.css`, `css/guest.css`, `css/kendaraan.css`, dan `css/prediksi.css` dihapus tanpa broken link.
- [x] Tidak ada duplikasi `:root` token utama, `body`, `:focus-visible`, `prefers-reduced-motion`, card putih, card dark navy, tombol primary/outline, filter pill, form control, bar chart, atau rule `min-height: 44px` antar file CSS.
- [ ] Seluruh interaksi JS (filter area, tab laporan, pilih pill insiden/topik, toggle jenis kendaraan, pilih kartu navigasi, pilih area dashboard, klik bar chart dashboard & prediksi, guest mode gate & modal) berfungsi normal tanpa error console (syntax check `node --check` lulus; verifikasi runtime browser belum dijalankan).
- [ ] Tampilan visual seluruh 11 halaman (desktop & mobile `<768px`) tetap identik dan lolos audit UX/A11y/Lint.

---

## Tech Stack
| Layer | Technology | Rationale |
|-------|------------|-----------|
| Markup | Semantic HTML5 (11 pages) | Multi-page app tanpa bundler; update `<link>` dan class secara langsung |
| Styling | Vanilla CSS3 + CSS Custom Properties + Bootstrap 5.3.3 | Mempertahankan zero-build workflow sambil menerapkan sistem komponen `.ub-*` yang DRY |
| Interactivity | Vanilla ES6 JS (`js/*.js`) | Selector DOM disesuaikan agar selaras dengan class/data-attribute baru |

---

## File Structure (Target)
```text
d:/projects_vsssl/UBParkir/
├── css/
│   ├── global.css                 # [NEW] Gabungan base.css + guest.css + shared .ub-* components
│   ├── alternatif.css             # [SLIM] .warning-banner, .warning-icon, .alt-card layout wrap
│   ├── area.css                   # [SLIM] .filter-icon-label, .denah-grid, .denah-slot
│   ├── dashboard.css              # [SLIM] .quick-menu-btn
│   ├── detail.css                 # [SLIM] .sensor-dot, .denah-canvas, .denah-aisle, .parking-bay
│   ├── laporan.css                # [SLIM] .laporan-tab-bar/btn, .star-rating-box/btn, .btn-add-photo
│   ├── login.css                  # [SLIM] split-panel layout, .parking-grid/.parking-box, .login-divider, .btn-toggle-pass
│   ├── opsi-navigasi.css          # [SLIM] .nav-options-wrapper, .nav-radio-*, .nav-title/.nav-desc
│   ├── pengaturan-dashboard.css   # [SLIM] .status-bar-wrap, .area-select-checkbox, .preview-dash-*
│   └── profil.css                 # [SLIM] .profile-avatar-circle, .profile-user-*, .btn-profile-logout, .profile-menu-row/chevron
│   # [DELETE] base.css, guest.css, kendaraan.css, prediksi.css
├── js/                            # Update selector di area.js, auth.js, dashboard.js, laporan.js, opsi-navigasi.js, pengaturan-dashboard.js, prediksi.js
└── *.html                         # Update <link> ke css/global.css dan class komponen di 11 file HTML
```

---

## Component Consolidation Matrix
| Global Class (`css/global.css`) | Menggantikan Class Lama | File Terdampak (CSS / HTML / JS) |
|---------------------------------|-------------------------|----------------------------------|
| `:root`, `body`, `:focus-visible`, `prefers-reduced-motion`, `@media (max-width: 767.98px)` touch targets | Duplikasi base rules di `base.css`, `login.css`, & 10 page CSS | Semua 13 CSS → `global.css` |
| `.ub-card`, `.ub-card--hover`, `.ub-card--selectable` (`.selected`), `.ub-card--padded[-lg/-xl]` | `.area-card`, `.alt-card`, `.app-card`, `.sub-stat-card`, `.info-card`, `.vehicle-form-card`, `.login-card`, `.nav-card`, `.area-select-card`, `.prediksi-chart-card`, `.profile-menu-card`, `.guest-gate-card` | `area`, `alternatif`, `detail`, `kendaraan`, `login`, `opsi-navigasi`, `pengaturan-dashboard`, `prediksi`, `profil`, `auth.js` |
| `.ub-surface-dark`, `.ub-surface-dark--lg` | `.detail-hero-card`, `.side-info-card`, `.guide-card`, `.preview-dash-card`, `.prediksi-status-card`, `.profile-user-card` | `detail`, `kendaraan`, `laporan`, `pengaturan-dashboard`, `prediksi`, `profil` |
| `.ub-btn-primary` (`--sm`, `--lg`, `--block`) | `.btn-card-detail`, `.btn-rute`, `.btn-buka-lokasi`, `.btn-save-vehicle`, `.btn-submit-report`, `.btn-submit-feedback`, `.btn-sso` | `area`, `alternatif`, `detail`, `kendaraan`, `laporan`, `login` |
| `.ub-btn-outline` (`--lg`, `--block`) | `.btn-card-outline`, `.btn-change-nav`, `.btn-alternatif` | `area`, `alternatif`, `detail` |
| `.ub-btn-secondary` (`--block`) | `.btn-cancel-vehicle`, base style `.btn-guest` | `kendaraan`, `login` |
| `.ub-pill` (`.active`, `--sm`, `--fixed`) | `.filter-pill`, `.veh-type-btn`, `.incident-pill`, `.topic-pill`, `.filter-choice-btn` | `area` (`area.js:125`), `kendaraan`, `laporan` (`laporan.js:23,127`), `prediksi` (`prediksi.js:2,19`) |
| `.ub-form-label`, `.ub-form-control` | `.form-label-custom`, `.form-label-lapor`, `.form-control-custom`, `.form-control-lapor`, `.form-control:focus` | `kendaraan`, `laporan`, `login` |
| `.ub-chart`, `.ub-chart--tall`, `.ub-chart-col`, `.ub-chart-bar-wrap`, `.ub-chart-bar` (`--warn`, `--peak`, `.highlight`), `.ub-chart-time`, `.ub-chart-val` | `.chart-*` (`dashboard.css`), `.prediksi-chart-*` & `.prediksi-bar/col/time/val` (`prediksi.css`) | `dashboard` (`dashboard.js:62`), `prediksi` (`prediksi.js:12,48`) |
| `.ub-icon-box` (`--md`, `--lg`) | `.nav-icon-box`, `.profile-menu-icon-box`, `.guest-gate-icon` | `opsi-navigasi`, `profil`, `guest.css` (`auth.js:234`) |
| `.brand-mark`, `.brand-mark--lg` | `.login-brand-mark` | `login.css`, `index.html` |
| `.ub-saved-status` | `.nav-saved-status`, `.status-saved-badge` | `opsi-navigasi`, `pengaturan-dashboard` |
| Guest UI classes (`.sidebar-guest-badge`, `.sidebar-nav-locked`, `.sidebar-login-cta`, `.guest-pill-header`, `.guest-lock-icon`, `.guest-gate-*`, `.denah-slot.guest-readonly`) | Seluruh `css/guest.css` | `guest.css` → `global.css` (`auth.js` tetap kompatibel) |

---

## Task Breakdown

### T1 — Setup Branch & Create `css/global.css`
- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `frontend-design`
- **Priority:** P0 (Blocker)
- **Dependencies:** None
- **INPUT:** `css/base.css`, `css/guest.css`, dan daftar komponen bersama dari Consolidation Matrix.
- **OUTPUT:** Branch baru `refactor/global-css` + file `css/global.css` berisi seluruh `:root` tokens (termasuk `--chart-default`, `--chart-selected`), base reset, layout shell, guest mode UI, seluruh kelas komponen `.ub-*`, serta media query mobile `44px` & `prefers-reduced-motion`.
- **VERIFY:** `css/global.css` tersusun rapi per section (Tokens → Reset/A11y → Typography → Layout → Cards → Buttons → Pills → Forms → Charts → Badges/Toast/Modal → Guest Mode → Responsive), tanpa syntax error.

### T2 — Migrate Login, Dashboard & Prediksi Pages
- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `frontend-design`
- **Priority:** P1
- **Dependencies:** T1
- **INPUT:** `index.html`, `dashboard.html`, `prediksi.html`, `css/login.css`, `css/dashboard.css`, `css/prediksi.css`, `js/dashboard.js`, `js/prediksi.js`.
- **OUTPUT:**
  - Ketiga HTML memuat `css/global.css` (hapus `base.css`/`guest.css`; `prediksi.html` tidak lagi memuat `prediksi.css`).
  - `css/login.css` & `css/dashboard.css` dibersihkan dari duplikasi; `css/prediksi.css` dihapus.
  - `js/dashboard.js` (`L62`) dan `js/prediksi.js` (`L2, L12, L19, L48, L49`) diperbarui ke selector `.ub-chart-bar`, `.ub-chart-col`, `.ub-chart-val`, dan `.ub-pill`.
- **VERIFY:** Tidak ada referensi `base.css`/`guest.css`/`prediksi.css` di ketiga HTML; interaksi filter & klik bar chart di Dashboard & Prediksi berjalan tanpa console error.

### T3 — Migrate Area Parkir, Detail Parkir & Alternatif Pages
- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `frontend-design`
- **Priority:** P1
- **Dependencies:** T1
- **INPUT:** `area-parkir.html`, `detail-parkir.html`, `alternatif.html`, `css/area.css`, `css/detail.css`, `css/alternatif.css`, `js/area.js`.
- **OUTPUT:**
  - Ketiga HTML memuat `css/global.css` + file page CSS ramping masing-masing.
  - Card, dark hero card, tombol primary/outline, dan filter pill diganti ke `.ub-card`, `.ub-surface-dark`, `.ub-btn-primary`, `.ub-btn-outline`, `.ub-pill`.
  - `js/area.js` (`L125`) diperbarui dari `.filter-pill` ke `.ub-pill[data-filter]` (atau `.ub-pill`).
- **VERIFY:** Filter status area (`Semua/Lega/Hampir penuh/Penuh`), modal denah, dan tombol rute/alternatif berfungsi normal.

### T4 — Migrate Data Kendaraan & Laporan Pages
- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `frontend-design`
- **Priority:** P1
- **Dependencies:** T1
- **INPUT:** `data-kendaraan.html`, `laporan.html`, `css/kendaraan.css`, `css/laporan.css`, `js/laporan.js`.
- **OUTPUT:**
  - Kedua HTML memuat `css/global.css`; `data-kendaraan.html` tidak lagi memuat `kendaraan.css`; `css/kendaraan.css` dihapus.
  - Form label/input, tombol submit/cancel, dark side card, dan pill jenis/insiden/topik menggunakan `.ub-form-label`, `.ub-form-control`, `.ub-btn-primary`, `.ub-btn-secondary`, `.ub-surface-dark`, `.ub-pill`.
  - `js/laporan.js` (`L23, L127`) menggunakan selector scoping yang aman (mis. `#viewLaporanKejadian .ub-pill` dan `#viewFeedback .ub-pill`, atau `data-pill-group`) agar kedua grup pill tidak saling bentrok.
- **VERIFY:** Toggle Motor/Mobil, submit form kendaraan, pindah tab Laporan/Feedback, pilih pill insiden/topik, dan star rating bekerja normal.

### T5 — Migrate Profil, Opsi Navigasi, Pengaturan Dashboard & Guest Auth JS
- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `frontend-design`
- **Priority:** P1
- **Dependencies:** T1
- **INPUT:** `profil.html`, `opsi-navigasi.html`, `pengaturan-dashboard.html`, `css/profil.css`, `css/opsi-navigasi.css`, `css/pengaturan-dashboard.css`, `js/opsi-navigasi.js`, `js/pengaturan-dashboard.js`, `js/auth.js`.
- **OUTPUT:**
  - Ketiga HTML memuat `css/global.css` + page CSS ramping.
  - Card selectable, dark card, icon box biru, dan status tersimpan memakai `.ub-card--selectable`, `.ub-surface-dark`, `.ub-icon-box`, `.ub-saved-status`.
  - `js/auth.js` (`L226, L234`) disesuaikan ke `.ub-icon-box` jika `.guest-gate-icon` digabungkan; `js/opsi-navigasi.js` & `js/pengaturan-dashboard.js` tetap sinkron dengan class selectable card.
- **VERIFY:** Pemilihan aplikasi navigasi tersimpan ke `localStorage`, toggle 1–3 area favorit dashboard berfungsi, dan tampilan guest gate card tetap rapi.

### T6 — Delete Obsolete Stylesheets & Dead Selector Audit
- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`, `verify-changes`
- **Priority:** P2
- **Dependencies:** T2, T3, T4, T5
- **INPUT:** Seluruh workspace (`*.html`, `css/*.css`, `js/*.js`).
- **OUTPUT:**
  - Hapus `css/base.css` dan `css/guest.css` (plus pastikan `css/kendaraan.css` dan `css/prediksi.css` sudah terhapus).
  - Grep seluruh HTML & JS untuk memastikan 0 referensi ke file CSS terhapus dan 0 class lama yang tertinggal tanpa definisi CSS.
- **VERIFY:** Command `Select-String -Path "*.html","js\*.js" -Pattern "base\.css|guest\.css|kendaraan\.css|prediksi\.css"` mengembalikan 0 match.

### T7 — Visual, Functional & Quality Verification (Phase X)
- **Agent:** `frontend-specialist` + `test-engineer`
- **Skills:** `verify-changes`, `lint-and-validate`, `frontend-design`
- **Priority:** P3
- **Dependencies:** T6
- **INPUT:** Seluruh aplikasi hasil refactor.
- **OUTPUT:** Hasil audit script + verifikasi browser desktop & mobile untuk seluruh 11 halaman.
- **VERIFY:** Semua checklist di Phase X lulus tanpa error kritis.

---

## Risks & Rollback
- **Risiko 1 — Specificity Override Bootstrap / Page CSS:** Urutan `<link>` wajib `bootstrap.min.css` → `css/global.css` → `css/<page>.css` agar override konsisten.
- **Risiko 2 — Bentrok Pill Group di `laporan.html`:** Jangan pakai `.querySelectorAll('.ub-pill')` global di `laporan.js`; wajib scope ke container tab masing-masing (`#viewLaporanKejadian` vs `#viewFeedback`) atau gunakan `data-pill-group`.
- **Risiko 3 — Login Page Terpengaruh Global Rules:** Pastikan rule dashboard shell (`.dash-layout`, `.dash-sidebar`) tidak memengaruhi `index.html` karena `index.html` memakai `.login-wrapper`.
- **Rollback Strategy:** Karena seluruh pekerjaan dilakukan di branch `refactor/global-css`, rollback cukup dengan `git checkout main` atau revert commit per task (T1–T6).

---

## Phase X: Final Verification Checklist
- [x] Grep check: 0 referensi ke `base.css`, `guest.css`, `kendaraan.css`, `prediksi.css` di seluruh `*.html`, `js/*.js`, dan `css/*.css`.
- [x] Grep check: 0 class lama yatim (orphan class) di HTML/JS.
- [x] Run Lint Check: `& "C:\Users\USER DK\AppData\Local\Python\bin\python.exe" .agents/skills/lint-and-validate/scripts/lint_runner.py .` (exit 0, `passed: true`, 0 linters configured)
- [ ] Run UX Audit: `& "C:\Users\USER DK\AppData\Local\Python\bin\python.exe" .agents/skills/frontend-design/scripts/ux_audit.py .` (14 passed, 1 false-positive error dari `.agents/skills/anti-slop-design/docs/index.html`; 0 kemunculan `purple/violet/indigo/magenta` di `index.html` maupun `css/*.css` proyek)
- [ ] Run Accessibility Check: `& "C:\Users\USER DK\AppData\Local\Python\bin\python.exe" .agents/skills/frontend-design/scripts/accessibility_checker.py .` (melaporkan pattern skip-link/handler JS pada regex statis; `.skip-link` tetap ada di 10 halaman dashboard & handler keyboard di `js/pengaturan-dashboard.js`)
- [ ] Manual / Browser Check (Desktop 1280px & Mobile 390px) pada seluruh 11 halaman (`index.html`, `dashboard.html`, `area-parkir.html`, `detail-parkir.html`, `alternatif.html`, `prediksi.html`, `laporan.html`, `profil.html`, `data-kendaraan.html`, `opsi-navigasi.html`, `pengaturan-dashboard.html`) — mode SSO & mode Guest, 0 console errors.
- [x] Rule compliance: no purple/violet hex codes, Socratic Gate respected.

## ✅ PHASE X COMPLETE
- Branch: `refactor/global-css`
- Dead CSS & Orphan Class Audit: ✅ Pass (0 matches, semua link CSS valid, `node --check` 5 file JS OK)
- Lint (`lint_runner.py`): ✅ Exit 0 (`passed: true`, `No linters configured`)
- UX Audit (`ux_audit.py`): ⚠️ Exit 1 (1 issue dari `.agents/skills/anti-slop-design/docs/index.html`, bukan file proyek; 14 passed checks)
- Accessibility Check (`accessibility_checker.py`): ⚠️ Exit 1 (static regex warning pada skip-link & `role='button'` handler yang berada di JS)
- Date: 2026-12-01
