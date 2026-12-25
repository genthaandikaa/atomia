# Panduan Setup Proyek Lokal (Setelah `git clone`)

Panduan ini dirancang agar seluruh anggota tim (**Gentha, Rizam, Ridho, Juna**) bisa menjalankan **Backend (Laravel API + MySQL phpMyAdmin)** dan **Frontend (React 19 TSX + Vite + Tailwind v4)** dengan mulus di laptop masing-masing.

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

### Jalankan Migrasi, Buat Akun Uji & Server Backend
```powershell
# Jalankan migrasi tabel MySQL (DatabaseSeeder bebas data dummy)
php artisan migrate

# Buat akun uji lokal di DB sendiri (pilih role: employee | pm | hrd | dept_head | super_admin)
php artisan chronodesk:create-user --name="Nama Kamu" --username="usernameku" --email="kamu@chronodesk.local" --password="password123" --role="employee"

# Jalankan server API Laravel (http://127.0.0.1:8000)
php artisan serve
```

Uji apakah backend hidup dengan membuka di browser:
👉 `http://127.0.0.1:8000/api/v1/health` (harus muncul JSON standar SOP `{"status":true,"message":"Layanan berjalan normal.","data":{"status":"ok",...}}`).

*(Saat membuka `http://localhost:5173`, kamu akan langsung diarahkan ke `/login`. Masuk memakai `username` atau `email` yang barusan kamu buat di atas untuk langsung masuk ke panel sesuai role-mu.)*

*(Opsional saat mengerjakan/menguji AI Queue & Scheduler 04:00/17:00, buka terminal terpisah di `backend/` dan jalankan `php artisan queue:work`.)*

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

## 6. Setup AI Coding Assistant & Anti-Slop Skills (Untuk Anggota yang Memakai AI)

Karena tim banyak memakai AI coding assistant (Antigravity / Claude Code / Cursor / Codex), **WAJIB** jalankan 1 perintah ini di root folder `atomia/` agar semua 13 skill standar industri & anti-slop (`design-taste-frontend`, `code-slop`, `clean-code-principles`, `laravel-best-practices`, `react-vite-best-practices`, dll.) langsung aktif otomatis:

```powershell
# Jalankan di root folder atomia/
npx --yes skills install
```

Aturan coding & desain di [AGENTS.md](./AGENTS.md) juga akan dibaca otomatis oleh AI agent agar kode antar anggota tetap konsisten, rapi, dan bebas duplikasi.

---

## 7. Troubleshooting Cepat (Masalah Umum)

| Masalah | Solusi |
|---|---|
| `php` atau `composer` tidak dikenali di terminal | Buka terminal bawaan **Laragon (Menu → Terminal)**, atau tambahkan folder PHP Laragon (`C:\laragon\bin\php\php-8.x\`) ke Windows System `PATH`. |
| `SQLSTATE[HY000] [1049] Unknown database 'chronodesk_db'` | Pastikan MySQL di Laragon sudah *Running* dan database `chronodesk_db` sudah dibuat di phpMyAdmin. |
| `CORS error` di browser saat Frontend memanggil Backend | Pastikan `FRONTEND_URL=http://localhost:5173` sudah benar di `backend/.env` dan jalankan `php artisan config:clear`. |
| `cURL error 77: error setting certificate file ... cacert.pem` di Laragon | Buka `php.ini` Laragon (`D:\laragon\bin\php\php-8.x\php.ini`), arahkan `curl.cainfo` dan `openssl.cafile` ke path asli `cacert.pem` milikmu (misal `"D:\laragon\etc\ssl\cacert.pem"`). |
| `npm run build` gagal karena TypeScript error | Cek error di terminal — jangan pakai `as any`; perbaiki tipe datanya sesuai interface di `frontend/src/shared/types/` atau `frontend/src/features/<nama>/types/`. |
