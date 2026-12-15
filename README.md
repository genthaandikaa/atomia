# Atomia / ChronoDesk — Enterprise Autonomous Workforce OS

> **Catatan Nama:** `ChronoDesk` adalah *codename* proyek di dalam PRD & konfigurasi (dapat diganti 1 kali lewat `brand.config.ts` & `.env`). Repositori resmi berada di **`genthaandikaa/atomia`**.
> **Target Selesai Lomba:** Maksimal **5 Januari 2027** (*Feature Freeze:* **2 Januari 2027**).

---

## 1. Konteks Singkat Proyek (Wajib Baca bagi Tim yang Belum Ikut Briefing)

### Masalah yang Kita Selesaikan
1. **PM telat membagikan rincian tugas harian**, sehingga karyawan pagi hari menunggu arahan dan waktu kerja produktif terbuang.
2. **Laporan sore tidak terukur & tanpa bukti objektif**, sehingga keterlambatan baru ketahuan di akhir bulan. Karyawan yang selesai cepat (misal pukul 12:00 siang) juga ragu mengambil pekerjaan besok karena takut kena penalti jika belum tuntas hari itu.

### Solusi Kita (ChronoDesk / Atomia)
Sistem manajemen operasional perusahaan lengkap (**HRIS + Project Management + Multi-Agent AI**) dengan 5 pilar utama:
1. **AI 30-Day WBS Breakdown:** PM input target proyek 1 bulan → **Planner Agent (9Router)** memecahnya menjadi 30 *micro-task* harian unik lengkap dengan **Acceptance Criteria** & dependensi. Proyek teknis otomatis disinkronkan ke **GitHub / GitLab Issues**.
2. **Auto-Dispatch Pukul 04:00 WIB (Omnichannel):** Setiap jam 04:00 pagi, AI otomatis membagikan task harian + *AI Morning Briefing* ke **Web Dashboard, Bot Telegram, Bot WhatsApp & Email**. Karyawan yang **cuti/sakit (disetujui HRD)** atau saat **hari libur** otomatis di-*skip* & jadwal digeser tanpa penalti.
3. **Zero-Penalty Pull-Ahead (Selesai Cepat Jam 12:00):** Jika task wajib hari ini selesai lebih awal (< pukul 15:00) dan lolos verifikasi AI, **Task Hari Besok otomatis terbuka** berstatus `PULL-AHEAD`. Jika task besok tersebut tidak selesai hari ini, **100% aman (0 poin pelanggaran)** dan progresnya lanjut besok.
4. **Evidence-Based AI Audit & GitHub/GitLab Auto-Proof:** Karyawan mengirim laporan + bukti (atau *push commit/PR* di GitHub/GitLab yang otomatis tertangkap webhook) → **Auditor Agent** menilai kecocokan tiap *Acceptance Criteria* + *Confidence Score*.
5. **Human-in-the-Loop Governance (Bukan Full-AI Judge):** Persetujuan akhir, poin pelanggaran, penerbitan **Notice/SP1–SP3**, dan **Banding (*Dispute*)** tetap dipegang penuh oleh **HRD / Atasan**. AI bertindak sebagai auditor awal dan **Messenger Agent** yang menyampaikan keputusan resmi HRD ke karyawan.

---

## 2. Dokumen, Desain & Tautan Penting Tim

| Sumber | Fungsi | Tautan |
|---|---|---|
| **Figma UI/UX Design (Edu Master)** | Design System Anti-Slop (Figma Variables) & 4 Core High-Fi Screens (`1440px`) | [Buka Figma Design](https://www.figma.com/design/yoWFAvrbxjTMOaJ3M2qAOE) |
| **Figma Flowchart v2.1 (FigJam)** | 4 Diagram urut Fase 1–9 (04:00 → 12:00 → 17:00 → HRD/SP/KPI) & Arsitektur | [Buka Board FigJam](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6) |
| **Master PRD v2.1 (Single Source of Truth)** | Spesifikasi lengkap fitur, 51 tabel MySQL, 6 AI Agents, API contract & UI Tokens | [docs/prd/chronodesk-master-prd.md](./docs/prd/chronodesk-master-prd.md) |
| **Pembagian Task 1-per-1 (Google Sheets)** | 126 task spesifik per anggota tim, jadwal harian 15 Des – 5 Jan, & tracker | [Buka Google Sheets](https://docs.google.com/spreadsheets/d/1CbxK-vK-pg3SZxLYLF1Ru57uOgCEdAZq1UIok9KVsuM/edit) |
| **Panduan Setup Lokal (Laragon/Node/DB)** | Langkah lengkap setelah `git clone` sampai Backend & Frontend berjalan | [SETUP.md](./SETUP.md) |
| **Strategi 5 Branch Git & PR** | Aturan branch `main`, `develop`, `dev/frontend`, `dev/backend`, `dev/ai-agents` | [CONTRIBUTING.md](./CONTRIBUTING.md) |
| **Standar Coding & Anti-Slop** | Aturan wajib kode bersih (React TSX, Laravel, MySQL, WCAG, zero slop) | [AGENTS.md](./AGENTS.md) |

---

## 3. Strategi Branch Git (Standar Industri — Gitflow)

| Branch | Fungsi | Target PR |
|---|---|---|
| `production` | **Final Release Bundle** *(bersih: hanya `backend/`, `frontend/`, `README.md`, `.gitignore` — siap submit/deploy)* | Release akhir dari `main` |
| `main` | **Master Repository** (kode stabil + dokumentasi lengkap tim & PRD) | Merge dari `develop` saja |
| `develop` | **Integration / Staging** (gabungan semua track untuk QA) | Merge dari `dev/frontend`, `dev/backend`, `dev/ai-agents` |
| `dev/frontend` | **Frontend Integration** (React 19 TSX, komponen, halaman, form) | PR dari `feat/frontend/<ID>-<slug>` |
| `dev/backend` | **Backend Integration** (Laravel 13 API, MySQL, HRIS, CRUD) | PR dari `feat/backend/<ID>-<slug>` |
| `dev/ai-agents` | **AI & Integrations Track** (9Router 6 Agents, Bot, Git Sync & eksperimen AI) | PR dari `feat/ai/<ID>-<slug>` |

Detail perintah Git lengkap ada di **[CONTRIBUTING.md](./CONTRIBUTING.md)**.

---

## 4. Tech Stack & Struktur Monorepo

* **Frontend (`frontend/`):** React 19 + TypeScript (`.tsx`, strict) + Vite + Tailwind CSS v4 + Recharts + Lucide Icons
* **Backend (`backend/`):** Laravel 13 API (PHP 8.4) + Laravel Sanctum + Granular RBAC + Scheduler (`04:00` & `17:00`) + Queue Worker
* **Database:** MySQL InnoDB (`utf8mb4_unicode_ci`, **51 Tabel Domain**, dikelola via **phpMyAdmin** — `chronodesk_db`)
* **AI Engine:** **9Router Multi-LLM Server** (6 Spesialis Agen + Primary/Fallback + Prompt Versioning + Long-Term Memory)
* **Integrasi:** **Bot Telegram**, **Bot WhatsApp**, **GitHub & GitLab API/Webhooks**, SMTP Mail

---

## 5. Pembagian Track Tim (15 Des 2026 – 5 Jan 2027)

| Anggota | Peran Tim | Track Spesialisasi | Tab Kerja di Sheets |
|---|---|---|---|
| **Gentha** | Tech Lead & AI Engineer | Core Architecture, 51 Migrasi MySQL, Auth/RBAC, 9Router 6 AI Agents, Bot Telegram/WA, GitHub/GitLab Sync & Demo Simulator | `Task Gentha` |
| **Rizam** | Fullstack Engineer | Figma High-Fi Core Screens, Core HRIS API & UI, Project/30-Day WBS Studio, HRD Approval Queue, SP1–SP3, Banding & KPI Export | `Task Rizam` |
| **Ridho** | Frontend UI & QA Engineer | Riset Ikon/Aset, Wireframe Dasar, Data Seeder Realistis, Komponen UI Dasar, Halaman Direktori/Pengumuman/Inbox/Rules, Manual QA & Screenshot | `Task Ridho` |
| **Juna** | Product UI, Docs & QA Lead | Copywriting Anti-Slop, Wireframe Modal, Form/Modal UI, Leaderboard/Badges/My Points, Manual QA (PM/Admin/Mobile), User Guide, Pitch Deck & Video Demo | `Task Juna` |

---

## 6. Mulai Cepat (5 Menit)
1. Baca **[SETUP.md](./SETUP.md)** untuk install Laragon/MySQL + buat DB `chronodesk_db` + jalankan `backend/` dan `frontend/`.
2. Buka **[Figma Design](https://www.figma.com/design/yoWFAvrbxjTMOaJ3M2qAOE)** & **[Flowchart FigJam](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6)**.
3. Cek tab namamu di **[Google Sheets Task](https://docs.google.com/spreadsheets/d/1CbxK-vK-pg3SZxLYLF1Ru57uOgCEdAZq1UIok9KVsuM/edit)**, buat branch dari `dev/frontend`, `dev/backend`, atau `dev/ai-agents`, dan mulai kerjakan!
