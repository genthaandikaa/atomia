# Panduan Kolaborasi & Strategi 5 Branch Git

Panduan ini mengatur struktur branch dan alur kerja seluruh tim (**Gentha, Rizam, Ridho, Juna**) — termasuk pemisahan khusus untuk pengembangan **Frontend (`fe`)**, **Backend (`be`)**, dan **AI Agent/Eksperimen AI (`ai`)** — agar kode tidak pernah saling menimpa atau merusak cabang utama.

---

## 1. Struktur 5 Branch Utama

```mermaid
flowchart LR
    featFe["feat/fe-RD-10-button"] --> fe["fe (Frontend React TSX)"]
    featBe["feat/be-RZ-08-attendance"] --> be["be (Backend Laravel & DB)"]
    featAi["feat/ai-G-21-planner-agent"] --> ai["ai (AI 9Router, Bot & Git Sync)"]
    fe --> dev["development (Integration & QA)"]
    be --> dev
    ai --> dev
    dev --> main["main (Production / Final Lomba)"]
```

| Branch | Peruntukan | Siapa yang Merge ke Sini? | Aturan Ketat |
|---|---|---|---|
| **`main`** | **Production / Final Release** (versi stabil siap demo & submit lomba) | Gentha *(setelah lulus QA di `development`)* | **DILARANG push langsung!** Hanya menerima PR dari `development`. |
| **`development`** | **Integration / Staging** (gabungan `fe` + `be` + `ai` untuk testing end-to-end) | Gentha / Rizam | Harus lulus `npm run build` & `php artisan test`. |
| **`fe`** | **Frontend React TSX** (komponen UI, halaman, form, styling Tailwind v4) | PR dari `feat/fe-*` | Khusus perubahan di dalam folder `frontend/`. |
| **`be`** | **Backend Laravel & MySQL** (migrasi, seeder, HRIS, CRUD API, KPI) | PR dari `feat/be-*` | Khusus perubahan di dalam folder `backend/`. |
| **`ai`** | **AI Agent, 9Router, Bot & Eksperimen AI** (6 AI Agents, prompt, scheduler 04:00/17:00, Telegram/WA Bot, GitHub/GitLab webhook, serta kode eksperimen yang banyak digenerate AI) | PR dari `feat/ai-*` | Mengisolasi fitur AI & kode eksperimen AI agar tidak mengganggu stabilitas `fe` dan `be`. |

---

## 2. Alur Kerja Harian (Langkah demi Langkah)

### Langkah 1 — Pastikan Base Branch Kamu Paling Baru
Pilih base branch sesuai task (`fe`, `be`, atau `ai`):
```bash
# Contoh untuk task Frontend (Ridho / Juna / Rizam)
git checkout fe
git pull origin fe

# Contoh untuk task Backend (Rizam / Gentha)
git checkout be
git pull origin be

# Contoh untuk task AI Agent / Bot / Eksperimen AI
git checkout ai
git pull origin ai
```

### Langkah 2 — Buat Feature Branch Sesuai ID Task di Google Sheets
Format nama branch: `feat/<track>-<ID>-<nama-singkat>` atau `fix/<track>-<ID>-<nama-singkat>`:
```bash
git checkout -b feat/fe-RD-10-button-component
# atau
git checkout -b feat/fe-JN-07-modal-absensi
# atau
git checkout -b feat/be-RZ-08-api-attendance
# atau
git checkout -b feat/ai-G-21-planner-agent
```

### Langkah 3 — Kerjakan Task, Tes Lokal & Commit
```bash
git status
git add .
git commit -m "feat(fe): buat komponen Button dengan loading state (RD-10)"
```

### Langkah 4 — Push Branch & Buka Pull Request ke Target Branch yang Benar
```bash
git push -u origin feat/fe-RD-10-button-component
```
Lalu buka [github.com/genthaandikaa/atomia](https://github.com/genthaandikaa/atomia):
1. Klik **Compare & pull request**.
2. **PENTING:** Ubah **base branch** dari `main` menjadi branch track-mu (**`fe`**, **`be`**, atau **`ai`**)!
3. Isi template PR (ID Task, ringkasan, dan screenshot bila mengubah UI).
4. Tag reviewer sesuai kolom **Reviewer** di Google Sheets.

### Langkah 5 — Update Status di Google Sheets
* Mulai dikerjakan → ubah Status ke **`In Progress`**
* Sudah buka PR → ubah Status ke **`Review`**
* Sudah di-merge → ubah Status ke **`Done`**

---

## 3. Aturan Khusus Kerja dengan AI Coding Assistant
1. Jalankan `npx --yes skills install` di root proyek agar 13 skill anti-slop aktif (lihat [SETUP.md](./SETUP.md)).
2. Pastikan AI membaca [AGENTS.md](./AGENTS.md) sebelum membuat kode baru agar tidak ada `as any`, `console.log`, `dd()`, atau desain ungu neon generik.
3. **Wajib review & tes lokal** semua kode hasil AI sebelum membuka Pull Request.
4. Jika bereksperimen dengan fitur AI besar atau *refactor* yang berisiko, kerjakan di branch **`ai`** (`feat/ai-*`) agar `fe` dan `be` tetap aman.
5. **JANGAN PERNAH commit file `.env`** atau API Key (9Router, Telegram, WhatsApp, GitHub/GitLab).
