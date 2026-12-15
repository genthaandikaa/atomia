# Atomia (ChronoDesk)

**AI-Driven Enterprise Workforce OS** untuk menyelesaikan keterlambatan penugasan PM dan ketidakdisiplinan laporan harian karyawan secara otomatis, objektif, dan tetap di bawah kendali HRD/Atasan.

## Cara Kerja Inti
- **Auto-Breakdown 30 Hari:** PM input target bulanan → AI memecahnya jadi 30 task harian + *Acceptance Criteria* (sync ke GitHub/GitLab Issues untuk tim teknis).
- **Auto-Dispatch 04:00 WIB:** Task & *Morning Briefing* dikirim otomatis ke Web, Bot Telegram, dan Bot WhatsApp (otomatis *skip* saat cuti/sakit/libur).
- **Zero-Penalty Pull-Ahead:** Selesai lebih cepat (misal jam 12:00) → task besok langsung terbuka tanpa risiko penalti jika belum tuntas hari itu.
- **Human-in-the-Loop HRD:** AI mengaudit laporan & bukti (termasuk commit/PR), tetapi persetujuan akhir, poin pelanggaran, SP, dan banding tetap diputuskan HRD/Atasan lalu disampaikan oleh AI.

## Tautan Utama Tim
- **Detail Spesifikasi (PRD):** [docs/prd/chronodesk-master-prd.md](./docs/prd/chronodesk-master-prd.md)
- **Alur Sistem (FigJam Flowchart):** [Buka Flowchart](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6)
- **Pembagian Task & Jadwal (Sheets):** [Buka Task Tracker](https://docs.google.com/spreadsheets/d/1CbxK-vK-pg3SZxLYLF1Ru57uOgCEdAZq1UIok9KVsuM/edit)
- **Panduan Git & Standar Kode:** [CONTRIBUTING.md](./CONTRIBUTING.md) · [AGENTS.md](./AGENTS.md)

## Tech Stack
`React 19 (TSX + Vite + Tailwind v4)` · `Laravel 12 API (PHP 8.4)` · `MySQL (phpMyAdmin)` · `9Router Multi-LLM` · `Telegram/WhatsApp Bot` · `GitHub/GitLab Sync`

## Struktur & Target
- `backend/` — Laravel 12 API, MySQL migrations, Scheduler & AI Orchestrator
- `frontend/` — React 19 TSX Web App
- **Feature Freeze:** `2 Jan 2027` · **Hard Deadline:** `5 Jan 2027`
