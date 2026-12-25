# ChronoDesk (Atomia) â€” Enterprise Autonomous Workforce OS

**ChronoDesk** adalah platform manajemen operasional perusahaan (**HRIS + Project Management + Multi-Agent AI**) yang menyelesaikan keterlambatan penugasan harian oleh PM dan subjektivitas pelaporan kerja karyawan secara otomatis, objektif, dan tetap berada di bawah kendali **HRD / Atasan** (*Human-in-the-Loop*).

---

## Fitur Utama

1. **AI 30-Day WBS Generator (Planner Agent â€” 9Router):** Memecah target proyek 1 bulan menjadi 30 *micro-task* harian unik lengkap dengan *Acceptance Criteria* & dependensi, serta sinkronisasi otomatis ke **GitHub / GitLab Issues**.
2. **Auto-Dispatch 04:00 WIB (Omnichannel):** Penugasan harian & *AI Morning Briefing* dikirim otomatis setiap pukul 04:00 WIB ke **Web, Bot Telegram, Bot WhatsApp & Email** â€” otomatis melewati karyawan yang sedang cuti/sakit (disetujui HRD) atau hari libur tanpa penalti.
3. **Zero-Penalty Pull-Ahead:** Karyawan yang menyelesaikan task hari ini lebih cepat (misal pukul 12:00 WIB) dan lulus audit AI otomatis membuka **Task Hari Besok (`PULL-AHEAD`)** tanpa risiko poin pelanggaran jika belum tuntas hari itu.
4. **Evidence-Based AI Audit & GitHub/GitLab Auto-Proof:** **Auditor Agent** menilai bukti laporan (termasuk commit/PR diff via webhook) terhadap *Acceptance Criteria* dengan *Confidence Score*.
5. **Human-in-the-Loop Governance:** HRD/Atasan memegang keputusan akhir persetujuan, *override* poin pelanggaran, penerbitan **Notice/SP1â€“SP3**, dan resolusi **Banding (*Dispute*)**, lalu **Messenger Agent** menyampaikan keputusan resmi tersebut ke karyawan.

---

## Tech Stack

* **Frontend (`frontend/`):** React 19 + TypeScript (`.tsx`) + Vite + React Router + Tailwind CSS v4 + TanStack Query + React Hook Form + Zod + Zustand + Recharts + Lucide Icons
* **Backend (`backend/`):** Laravel 13 API (PHP 8.4) + Laravel Sanctum + Service/Repository Pattern + Granular RBAC + Scheduler & Queue
* **Database:** MySQL 8+ InnoDB (`utf8mb4_unicode_ci`, 51 Tabel Domain)
* **AI & Integrasi:** 9Router Multi-LLM (6 Spesialis AI Agent), Telegram Bot API, WhatsApp Bot Gateway, GitHub & GitLab API/Webhooks

---

## Desain & Arsitektur

* **UI/UX Design System & High-Fi Screens (Figma):** [Buka Figma Design](https://www.figma.com/design/yoWFAvrbxjTMOaJ3M2qAOE)
* **System Flowcharts & Architecture (FigJam):** [Buka Board FigJam](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6)

---

## Quick Start (Lokal)

### Prasyarat
* PHP **8.3 / 8.4** + MySQL **8.0+** (rekomendasi Windows: **Laragon** / **XAMPP** / **Laravel Herd**)
* **Composer** 2.7+ & **Node.js** 22+
* Buat database MySQL kosong bernama **`chronodesk_db`** (`utf8mb4_unicode_ci`) di phpMyAdmin.

### 1. Jalankan Backend (`backend/`)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# Sesuaikan DB_DATABASE=chronodesk_db & konfigurasi 9Router di .env
php artisan migrate --seed
php artisan serve
```
API aktif di `http://127.0.0.1:8000/api/v1/health`.

### 2. Jalankan Frontend (`frontend/`)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Aplikasi web aktif di `http://localhost:5173`.
