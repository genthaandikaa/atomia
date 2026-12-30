# Panduan Setup Proyek Lokal (Setelah `git clone`)

Panduan ini dirancang agar seluruh anggota tim (**Gentha, Rizam, Ridho, Juna**) bisa menjalankan **Backend (Laravel API + MySQL phpMyAdmin)** dan **Frontend (React 19 TSX + Vite + Tailwind v4)** dengan mulus di laptop masing-masing.

---

## 0. Ringkasan Jalur Cepat (Baca Ini Dulu)

Urutan kerja dari nol sampai aplikasi jalan di laptop:

| Langkah | Apa yang dilakukan | Bagian |
|---|---|---|
| 1 | Pasang Laragon, Node.js, dan Git | [Bagian 1](#1-software-wajib-yang-harus-diinstall) |
| 2 | `git clone`, pindah ke `develop` | [Bagian 2](#2-clone-repositori--pindah-ke-branch-develop) |
| 3 | Buat database `chronodesk_db` di phpMyAdmin | [Bagian 3](#3-buat-database-mysql-di-phpmyadmin) |
| 4 | Siapkan backend Laravel dan isi datanya (pilih salah satu jalur A, B, atau C) | [Bagian 4](#4-setup-backend-backend--laravel-api) |
| 5 | Jalankan frontend React | [Bagian 5](#5-setup-frontend-frontend--react-19-tsx--vite--tailwind-v4) |
| 6 | (Opsional) Hubungkan 9Router AI, Bot Telegram/WhatsApp, GitHub/GitLab | [Bagian 6](#6-integrasi-eksternal-9router-bot-dan-webhook-git-opsional) |
| 7 | (Opsional) Jalankan queue dan scheduler | [Bagian 7](#7-queue-worker-dan-scheduler-opsional) |

> **Tidak punya kunci 9Router atau token bot?** Aplikasi tetap bisa dijalankan dan diuji untuk semua halaman dasar (login, panel per role, HRIS, UI). Fitur AI dan bot hanya aktif jika kuncinya terisi (lihat Bagian 6).

---

## 1. Software Wajib yang Harus Diinstall

| Tool | Versi Minimal | Rekomendasi Windows | Link Unduh |
|---|---|---|---|
| **PHP + MySQL + phpMyAdmin** | PHP **8.3 / 8.4** & MySQL **8.0+** | **Laragon Full** *(Paling direkomendasikan — ringan, sudah ada PHP, MySQL, phpMyAdmin & Composer)* atau **Laravel Herd + DBngin / XAMPP** | [laragon.org/download](https://laragon.org/download/) |
| **Composer** | 2.7+ | Sudah terpasang di Laragon / Herd | [getcomposer.org](https://getcomposer.org/) |
| **Node.js & npm** | Node **22+** (atau 24 LTS) | Installer Windows `.msi` (LTS) | [nodejs.org](https://nodejs.org/) |
| **Git** | 2.40+ | Git for Windows | [git-scm.com](https://git-scm.com/) |
| **Code Editor** | Terbaru | VSCode / Antigravity IDE | [code.visualstudio.com](https://code.visualstudio.com/) |

> **Cek Cepat di Terminal (PowerShell / Git Bash):**
> ```powershell
> php -v        # Minimal PHP 8.3 / 8.4
> composer -V   # Minimal Composer 2.7+
> node -v       # Minimal Node v22+
> npm -v
> git --version
> ```

---

## 2. Clone Repositori & Pindah ke Branch `develop`

```bash
git clone https://github.com/genthaandikaa/atomia.git
cd atomia
git checkout develop
git pull origin develop
```

Semua anggota tim (**Frontend, Backend, dan AI Agents**) memulai branch fitur dari **`develop`** dan mengarahkan Pull Request kembali ke **`develop`** (detail lengkap ada di [CONTRIBUTING.md](./CONTRIBUTING.md)).

---

## 3. Buat Database MySQL di phpMyAdmin

1. Buka **Laragon** → klik tombol **Start All** (pastikan MySQL berjalan di port `3306`).
2. Klik tombol **Database** (atau buka `http://localhost/phpmyadmin` di browser).
3. Login MySQL (default Laragon/XAMPP: username `root`, password kosong `""`).
4. Klik **New / Baru** → buat database dengan nama:
   * Nama Database: **`chronodesk_db`**
   * Collation: **`utf8mb4_unicode_ci`**
5. Klik **Create / Buat**.

---

## 4. Setup Backend (`backend/` — Laravel API)

Buka terminal di folder `atomia/backend`:

```powershell
cd backend

# 1. Install seluruh library PHP/Laravel
composer install

# 2. Salin file konfigurasi environment
copy .env.example .env

# 3. Generate APP_KEY Laravel
php artisan key:generate
```

### Cek Pengaturan `.env` di `backend/.env`
Pastikan bagian database sesuai dengan Laragon/XAMPP kamu:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=chronodesk_db
DB_USERNAME=root
DB_PASSWORD=
```
*(Untuk kredensial **9Router**, **Telegram Bot**, **WhatsApp Bot**, dan **GitHub/GitLab Token**, biarkan nilai placeholder saat dev UI dasar — atau minta nilai staging ke Gentha lewat jalur privat, **JANGAN PERNAH** di-commit ke GitHub!)*

### Isi Database: Pilih Salah Satu dari 3 Jalur

Kerjakan **satu jalur saja**. Jangan menggabungkan jalur B dan C pada database yang sama.

#### Jalur A: Database kosong + akun uji sendiri (paling ringan)
```powershell
# Buat seluruh tabel MySQL (DatabaseSeeder bebas data dummy)
php artisan migrate

# Buat akun uji (role: employee | pm | hrd | dept_head | super_admin)
php artisan chronodesk:create-user --name="Nama Kamu" --username="usernameku" --email="kamu@chronodesk.local" --password="password123" --role="employee"
```

#### Jalur B: Data demo realistis lewat seeder (untuk tampilan penuh)
```powershell
php artisan migrate
php artisan db:seed
```
Seeder mengisi organisasi, role dan permission, karyawan, jadwal shift, hari libur, serta contoh proyek 30 hari.

#### Jalur C: Impor cadangan database demo (sama persis dengan lingkungan demo lomba)
File cadangan ada di `backend/database/seeders/chronodesk_db.sql`.
1. Buka `http://localhost/phpmyadmin`, pilih database `chronodesk_db`.
2. Klik tab **Import** → **Choose File** → pilih `backend/database/seeders/chronodesk_db.sql`.
3. Klik **Import** di bagian bawah, tunggu sampai muncul tulisan berhasil.
4. **Jangan** menjalankan `php artisan migrate` setelah impor. Tabelnya sudah ada di dalam file itu.

### Akun Demo (Jalur B dan C)

Semua akun demo memakai kata sandi yang sama: **`password123`**. Masuk lewat halaman login memakai `username` atau `email` (keduanya diterima).

| Role | Nama | Username | Email |
|---|---|---|---|
| Super Admin | Nadia Kusuma | `admin.nadia` | `admin@atomia.id` |
| HRD | Rina Maharani | `hrd.rina` | `hrd@atomia.id` |
| Kepala Departemen | Bima Saputra | `head.bima` | `depthead@atomia.id` |
| Project Manager | Arif Pratama | `pm.arif` | `pm@atomia.id` |
| Karyawan | Damar Wijaya | `damar.wijaya` | `damar@atomia.id` |
| Karyawan | Sinta Lestari | `sinta.lestari` | `sinta@atomia.id` |
| Karyawan | Raka Hidayat | `raka.hidayat` | `raka@atomia.id` |
| Karyawan | Maya Putri | `maya.putri` | `maya@atomia.id` |
| Karyawan | Fajar Nugroho | `fajar.nugroho` | `fajar@atomia.id` |
| Karyawan | Citra Permata | `citra.permata` | `citra@atomia.id` |
| Karyawan | Bagas Kurniawan | `bagas.kurniawan` | `bagas@atomia.id` |
| Karyawan | Tiara Anindya | `tiara.anindya` | `tiara@atomia.id` |

Kata sandi ini hanya untuk lingkungan lokal dan demo, jangan dipakai di server sungguhan.

### Jalankan Server Backend
```powershell
# Server API Laravel (http://127.0.0.1:8000)
php artisan serve
```

Uji apakah backend hidup dengan membuka di browser:
👉 `http://127.0.0.1:8000/api/v1/health` (harus muncul JSON standar SOP `{"status":true,"message":"Layanan berjalan normal.","data":{"status":"ok",...}}`).

*(Saat membuka `http://localhost:5173`, kamu akan langsung diarahkan ke `/login`. Masuk memakai `username` atau `email` yang barusan kamu buat di atas untuk langsung masuk ke panel sesuai role-mu.)*


---

## 5. Setup Frontend (`frontend/` — React 19 TSX + Vite + Tailwind v4)

Buka terminal baru di folder `atomia/frontend`:

```powershell
cd frontend

# 1. Install seluruh package Node/React
npm install

# 2. Salin konfigurasi environment frontend
copy .env.example .env

# 3. Jalankan server dev Vite (http://localhost:5173)
npm run dev
```

Pastikan `frontend/.env` mengarah ke API lokal:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
VITE_APP_NAME=ChronoDesk
```

Buka browser ke 👉 `http://localhost:5173`.

---

## 6. Integrasi Eksternal: 9Router, Bot, dan Webhook Git (Opsional)

Semua kredensial diisi di `backend/.env`. **Jangan pernah** meng-commit file `.env`, token, atau kunci ke GitHub. Minta nilai staging ke **Gentha** lewat jalur privat. Setelah mengubah `.env`, jalankan:
```powershell
php artisan config:clear
```

### 6.1 9Router (Mesin AI Multi-LLM)

9Router adalah server LLM yang kompatibel dengan OpenAI. Dipakai oleh 6 agen: Planner, Auditor, Messenger, Analyst, Mediator, dan SP Drafter.

```env
NINEROUTER_BASE_URL=https://router.gentha.my.id/v1
NINEROUTER_API_KEY=isi-dari-gentha
NINEROUTER_TIMEOUT_SECONDS=45
```
Cara memeriksa:
1. Jalankan backend dan frontend, lalu masuk sebagai **Super Admin** (`admin.nadia`).
2. Buka menu **Pusat Model** (`/ai-center`).
3. Status server dan katalog model muncul. Klik **Sinkronkan Katalog Model** bila daftar kosong. Kalau muncul galat, periksa `NINEROUTER_API_KEY` dan koneksi internet.

Tanpa kunci ini, fitur AI (pemecahan proyek 30 hari, audit laporan, briefing pagi) tidak berjalan. Halaman lain tetap normal.

### 6.2 Bot Telegram

1. Buat bot di Telegram lewat **@BotFather** (`/newbot`), salin tokennya.
2. Isi `backend/.env`:
   ```env
   TELEGRAM_BOT_TOKEN=token-dari-botfather
   TELEGRAM_WEBHOOK_SECRET=teks-rahasia-buatan-sendiri
   ```
3. Telegram butuh alamat **publik** (HTTPS) untuk webhook. Di laptop, buka tunnel (misalnya Cloudflare Tunnel atau ngrok) ke `http://127.0.0.1:8000`, sehingga kamu punya alamat seperti `https://contoh.trycloudflare.com`.
4. Daftarkan webhook, ganti tiga nilai yang diapit tanda kurung sudut:
   ```
   https://api.telegram.org/bot<TOKEN>/setWebhook?url=<ALAMAT_PUBLIK>/api/v1/webhooks/telegram&secret_token=<TELEGRAM_WEBHOOK_SECRET>
   ```
   Buka alamat itu di browser. Hasil yang benar: `{"ok":true,"result":true,...}`.
5. Uji pairing: login sebagai karyawan, buka **Profil** (`/profile`), klik **Buat Kode Pairing** pada kartu Telegram. Kirim `/start <kode_6_digit>` ke bot. Status kartu berubah menjadi **Terverifikasi**.

Perintah bot yang tersedia setelah pairing: `/today`, `/checkin`, `/blocker`.

### 6.3 Bot WhatsApp

Bot WhatsApp memakai gateway pihak ketiga yang disediakan tim.
```env
WHATSAPP_GATEWAY_URL=alamat-gateway-dari-gentha
WHATSAPP_API_TOKEN=token-dari-gentha
WHATSAPP_WEBHOOK_SECRET=teks-rahasia
```
Atur gateway agar mengirim webhook ke `<ALAMAT_PUBLIK>/api/v1/webhooks/whatsapp` dengan header `X-WhatsApp-Webhook-Secret` (atau `X-Webhook-Secret`) berisi nilai `WHATSAPP_WEBHOOK_SECRET`. Pairing dilakukan dari halaman **Profil**, sama seperti Telegram.

### 6.4 Webhook GitHub dan GitLab

```env
GITHUB_API_TOKEN=token-dari-gentha
GITHUB_WEBHOOK_SECRET=teks-rahasia
GITLAB_API_TOKEN=token-dari-gentha
GITLAB_WEBHOOK_SECRET=teks-rahasia
```
* **GitHub:** repo → **Settings → Webhooks → Add webhook**. Payload URL `<ALAMAT_PUBLIK>/api/v1/webhooks/github`, Content type `application/json`, Secret sama dengan `GITHUB_WEBHOOK_SECRET`, event **Pushes** dan **Pull requests**.
* **GitLab:** project → **Settings → Webhooks**. URL `<ALAMAT_PUBLIK>/api/v1/webhooks/gitlab`, Secret token sama dengan `GITLAB_WEBHOOK_SECRET`, centang **Push events** dan **Merge request events**.

Pemeriksa webhook: GitHub memakai tanda tangan `X-Hub-Signature-256`, GitLab memakai header `X-Gitlab-Token`. Hasil webhook bisa dilihat dan dikirim ulang oleh Super Admin di menu **Integrasi Kanal** (`/integrations`).

### 6.5 Mode Demo dan Simulator Siklus

Di `backend/.env`:
```env
CHRONODESK_DEMO_MODE=true
```
Dengan mode ini, tombol **Simulator Siklus** di bagian atas aplikasi aktif untuk Super Admin dan PM. Tombol itu menjalankan alur 04:00 (pembagian tugas), PR Git, 12:00 (Pull-Ahead), 17:00 (evaluasi), burnout, dan reset tanpa menunggu jam sungguhan. Cek status mode di `http://127.0.0.1:8000/api/v1/health` (nilai `demo_mode`).

---

## 7. Queue Worker dan Scheduler (Opsional)

Pembagian tugas otomatis pukul **04:00 WIB** dan evaluasi pukul **17:00 WIB** berjalan lewat scheduler Laravel. Pekerjaan AI berjalan lewat antrean (`QUEUE_CONNECTION=database`). Untuk menguji tanpa simulator, buka dua terminal terpisah di folder `backend/`:

```powershell
# Terminal 1: pekerja antrean
php artisan queue:work

# Terminal 2: scheduler (cek tiap menit, tetap dibiarkan terbuka)
php artisan schedule:work
```
Perintah manual untuk menguji sekali jalan:
```powershell
php artisan chronodesk:dispatch-morning
php artisan chronodesk:evaluate-evening
```
Untuk demo di panggung, pakai **Simulator Siklus** (Bagian 6.5), bukan menunggu jam.

---

## 8. Setup AI Coding Assistant & Anti-Slop Skills (Untuk Anggota yang Memakai AI)

Karena tim banyak memakai AI coding assistant (Antigravity / Claude Code / Cursor / Codex), **WAJIB** jalankan 1 perintah ini di root folder `atomia/` agar semua 13 skill standar industri & anti-slop (`design-taste-frontend`, `code-slop`, `clean-code-principles`, `laravel-best-practices`, `react-vite-best-practices`, dll.) langsung aktif otomatis:

```powershell
# Jalankan di root folder atomia/
npx --yes skills install
```

Aturan coding & desain di [AGENTS.md](./AGENTS.md) juga akan dibaca otomatis oleh AI agent agar kode antar anggota tetap konsisten, rapi, dan bebas duplikasi.

---

## 9. Troubleshooting Cepat (Masalah Umum)

| Masalah | Solusi |
|---|---|
| `php` atau `composer` tidak dikenali di terminal | Buka terminal bawaan **Laragon (Menu → Terminal)**, atau tambahkan folder PHP Laragon (`C:\laragon\bin\php\php-8.x\`) ke Windows System `PATH`. |
| `SQLSTATE[HY000] [1049] Unknown database 'chronodesk_db'` | Pastikan MySQL di Laragon sudah *Running* dan database `chronodesk_db` sudah dibuat di phpMyAdmin. |
| `CORS error` di browser saat Frontend memanggil Backend | Pastikan `FRONTEND_URL=http://localhost:5173` sudah benar di `backend/.env` dan jalankan `php artisan config:clear`. |
| `cURL error 77: error setting certificate file ... cacert.pem` di Laragon | Buka `php.ini` Laragon (`D:\laragon\bin\php\php-8.x\php.ini`), arahkan `curl.cainfo` dan `openssl.cafile` ke path asli `cacert.pem` milikmu (misal `"D:\laragon\etc\ssl\cacert.pem"`). |
| `Table 'chronodesk_db....' already exists` saat `php artisan migrate` | Database sudah berisi tabel dari impor Jalur C. Jangan jalankan `migrate`. Untuk mengulang dari nol, hapus semua tabel di phpMyAdmin (**Operations → Drop**), lalu pilih satu jalur lagi. |
| Login gagal dengan akun demo | Pastikan kata sandi `password123` dan memakai `username` (bukan nama lengkap). Cek backend hidup di `http://127.0.0.1:8000/api/v1/health`. |
| Halaman Pusat Model atau fitur AI menampilkan galat | `NINEROUTER_API_KEY` belum terisi atau salah. Isi lalu jalankan `php artisan config:clear`. |
| Bot Telegram tidak membalas | Webhook belum didaftarkan atau alamat tunnel berubah. Daftarkan ulang `setWebhook` dengan alamat publik terbaru. |
| Tombol Simulator Siklus tidak muncul | Login sebagai Super Admin atau PM, dan pastikan `CHRONODESK_DEMO_MODE=true`. |
| `npm run build` gagal karena TypeScript error | Cek error di terminal — jangan pakai `as any`; perbaiki tipe datanya sesuai interface di `frontend/src/shared/types/` atau `frontend/src/features/<nama>/types/`. |
