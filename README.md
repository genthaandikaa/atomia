# Atomia / ChronoDesk — Enterprise Autonomous Workforce OS

> **Catatan Nama:** `ChronoDesk` saat ini digunakan sebagai nama *codename/dummy* di dalam dokumen PRD & sistem (dapat diganti 1 kali lewat `brand.config.ts` & `.env`). Repositori resmi proyek berada di **`genthaandikaa/atomia`**.
> **Target Selesai Lomba:** Maksimal **5 Januari 2027** (*Feature Freeze:* **2 Januari 2027**).

---

## 1. Konteks Singkat Proyek (Wajib Baca bagi Tim yang Belum Ikut Briefing)

### Masalah yang Kita Selesaikan
Di banyak perusahaan, proyek sering molor karena dua hal berulang:
1. **PM telat membagikan rincian tugas harian**, sehingga karyawan pagi hari menunggu arahan dan waktu kerja produktif terbuang.
2. **Laporan sore tidak terukur & tanpa bukti objektif**, sehingga keterlambatan baru ketahuan di akhir bulan. Sementara itu, karyawan yang selesai cepat (misal pukul 12:00 siang) sering ragu mengambil pekerjaan besok karena takut kena penalti jika belum tuntas di hari yang sama.

### Solusi Kita (ChronoDesk / Atomia)
Sistem manajemen operasional perusahaan lengkap (**HRIS + Project Management + Multi-Agent AI**) dengan 5 pilar utama:
1. **AI 30-Day WBS Breakdown:** PM cukup input target proyek 1 bulan → **Planner Agent (9Router)** memecahnya menjadi 30 *micro-task* harian unik lengkap dengan **Acceptance Criteria** (indikator lulus) & dependensi. Untuk proyek teknis, task otomatis dibuatkan **GitHub / GitLab Issues**.
2. **Auto-Dispatch Pukul 04:00 WIB (Omnichannel):** Setiap jam 04:00 pagi, AI otomatis membagikan task harian + *AI Morning Briefing* ke **Web Dashboard, Bot Telegram, Bot WhatsApp & Email**. Jika karyawan sedang **cuti/sakit (disetujui HRD)** atau **hari libur**, AI otomatis *skip* & menggeser jadwal tanpa penalti.
3. **Zero-Penalty Pull-Ahead (Selesai Cepat Jam 12:00):** Jika task wajib hari ini selesai lebih awal (< pukul 15:00) dan lolos verifikasi AI, **Task Hari Besok otomatis terbuka** berstatus `PULL-AHEAD`. Jika task besok tersebut tidak selesai hari ini, **100% aman (0 poin pelanggaran)** dan progresnya lanjut besok.
4. **Evidence-Based AI Audit & GitHub/GitLab Auto-Proof:** Saat sore hari karyawan mengirim laporan + bukti (atau *push commit/PR* di GitHub/GitLab yang otomatis tertangkap webhook), **Auditor Agent** mengecek kecocokan terhadap *Acceptance Criteria* dan memberi *Confidence Score* + rekomendasi.
5. **Human-in-the-Loop Governance (Bukan Full-AI Judge):** Persetujuan akhir, poin pelanggaran, penerbitan **Notice/SP1–SP3**, dan keputusan **Banding (*Dispute*)** tetap dipegang penuh oleh **HRD / Atasan**. AI bertindak sebagai auditor awal dan **Messenger Agent** yang menyampaikan keputusan resmi HRD ke karyawan.

---

## 2. Dokumen & Tautan Penting Tim

| Dokumen | Fungsi | Tautan |
|---|---|---|
| **Master PRD v2.1 (Single Source of Truth)** | Spesifikasi lengkap semua fitur, 51 tabel MySQL, 6 AI Agents, API contract, & UI/UX Anti-Slop | [docs/prd/chronodesk-master-prd.md](./docs/prd/chronodesk-master-prd.md) |
| **Master System Flowchart v2.1 (FigJam)** | Diagram urut Fase 1–9 (04:00 → 12:00 → 17:00 → HRD/SP/KPI) & Arsitektur Sistem | [Buka Board FigJam](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6) |
| **Pembagian Task 1-per-1 & Timeline (Sheets)** | 126 task spesifik per anggota tim, jadwal harian 15 Des – 5 Jan, & tracker progres | [Buka Google Sheets](https://docs.google.com/spreadsheets/d/1CbxK-vK-pg3SZxLYLF1Ru57uOgCEdAZq1UIok9KVsuM/edit) |
| **Standar Coding & Anti-Slop** | Aturan wajib kode bersih (React TSX, Laravel, MySQL, WCAG, zero slop) | [AGENTS.md](./AGENTS.md) |
| **Panduan Git & Cara Kontribusi** | Langkah clone, buat branch, commit, dan Pull Request | [CONTRIBUTING.md](./CONTRIBUTING.md) |

---

## 3. Tech Stack & Arsitektur

| Layer | Teknologi |
|---|---|
| **Frontend** | React 19 + TypeScript (`.tsx`, strict) + Vite + Tailwind CSS v4 + Recharts + Lucide Icons |
| **Backend** | Laravel 12 API (PHP 8.4) + Laravel Sanctum + Granular RBAC + Scheduler (`04:00` & `17:00`) + Queue Worker |
| **Database** | MySQL InnoDB (`utf8mb4_unicode_ci`, **51 Tabel Domain**, dikelola via **phpMyAdmin** — `chronodesk_db`) |
| **AI Engine** | **9Router Multi-LLM Server** (6 Spesialis Agen: *Planner, Auditor, Messenger, Analyst, Dispute Mediator, SP Drafter* + Primary/Fallback + Prompt Versioning + Long-Term Memory) |
| **Integrasi Kanal** | **Bot Telegram**, **Bot WhatsApp**, **GitHub & GitLab API/Webhooks** (Issue Sync & PR/Commit Auto-Proof), SMTP Mail |

### Struktur Folder Monorepo
```text
atomia/
├── AGENTS.md                   # Standar industri & anti-slop guardrails
├── CONTRIBUTING.md             # Panduan Git branch, PR & kolaborasi tim
├── docs/
│   └── prd/
│       └── chronodesk-master-prd.md   # Master PRD v2.1 (Single Source of Truth)
├── .agents/skills/             # 13 Open-Source AI Skills (tasteskill, code-slop, Laravel, React)
├── backend/                    # Laravel 12 API + 51 Migrasi MySQL + 9Router + Bot/Git Services
└── frontend/                   # React 19 TSX + Vite + Tailwind CSS v4 (Anti-Slop UI)
```

---

## 4. Pembagian Track Tim (15 Des 2026 – 5 Jan 2027)

| Anggota | Peran Tim | Track Spesialisasi | Tab Kerja di Sheets |
|---|---|---|---|
| **Gentha** | Tech Lead & AI Engineer | Core Architecture, 51 Migrasi MySQL, Auth/RBAC, 9Router 6 AI Agents, Bot Telegram/WA, GitHub/GitLab Sync & Demo Simulator | `Task Gentha` |
| **Rizam** | Fullstack Engineer | Figma High-Fi Core Screens, Core HRIS API & UI, Project/30-Day WBS Studio, HRD Approval Queue, SP1–SP3, Banding & KPI Export | `Task Rizam` |
| **Ridho** | Frontend UI & QA Engineer | Riset Ikon/Aset, Wireframe Dasar, Data Seeder Realistis, Komponen UI Dasar, Halaman Direktori/Pengumuman/Inbox/Rules, Manual QA & Screenshot | `Task Ridho` |
| **Juna** | Product UI, Docs & QA Lead | Copywriting Anti-Slop, Wireframe Modal, Form/Modal UI, Leaderboard/Badges/My Points, Manual QA (PM/Admin/Mobile), User Guide, Pitch Deck & Video Demo | `Task Juna` |

---

## 5. Cara Mulai untuk Anggota Tim

1. Baca ringkasan di atas + buka **[Flowchart FigJam](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6)** (cukup 5 menit langsung paham seluruh alur aplikasi).
2. Buka **[Google Sheets Pembagian Task](https://docs.google.com/spreadsheets/d/1CbxK-vK-pg3SZxLYLF1Ru57uOgCEdAZq1UIok9KVsuM/edit)** lalu pindah ke tab namamu sendiri (`Task Gentha` / `Task Rizam` / `Task Ridho` / `Task Juna`).
3. Ikuti panduan Git di [CONTRIBUTING.md](./CONTRIBUTING.md) untuk *clone* repo dan mulai mengerjakan task dari urutan atas (`Sprint 1`).
4. Jangan lupa *Daily Standup* singkat 10 menit setiap pukul **20:00 WIB** dan selalu update kolom **Status** di Spreadsheet setiap hari.
