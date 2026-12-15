# Panduan Kolaborasi & Strategi Branch Git (Standar Industri)

ChronoDesk menerapkan **Enterprise Gitflow dengan Track Isolation** agar seluruh tim (**Gentha, Rizam, Ridho, Juna**) dapat mengembangkan **Frontend**, **Backend**, dan **AI Agents** secara paralel tanpa konflik maupun merusak *branch production*.

---

## 1. Struktur 5 Branch Utama

```mermaid
flowchart LR
    featFe["feat/frontend/RD-10-button"] --> devFe["dev/frontend"]
    featBe["feat/backend/RZ-08-attendance"] --> devBe["dev/backend"]
    featAi["feat/ai/G-21-planner-agent"] --> devAi["dev/ai-agents"]
    devFe --> develop["develop (Integration & Staging)"]
    devBe --> develop
    devAi --> develop
    develop --> main["main (Production / Final Release)"]
```

| Branch | Peruntukan | Aturan Merge & Perlindungan |
|---|---|---|
| **`production`** | **Final Submission / Deploy Bundle** (hanya `backend/`, `frontend/`, `README.md`, `.gitignore` tanpa file internal tim) | **Protected.** Di-release bersih dari `main` saat proyek siap demo/submit. |
| **`main`** | **Master Stabil** (kode stabil + PRD, panduan tim & guardrails) | **Protected.** Hanya menerima Pull Request dari `develop` (atau `hotfix/*`). |
| **`develop`** | **Integration / Staging** (gabungan semua track untuk E2E QA) | Menerima PR dari `dev/frontend`, `dev/backend`, dan `dev/ai-agents`. Wajib lulus `npm run build` & `php artisan test`. |
| **`dev/frontend`** | **Frontend Integration** (`frontend/` — React 19 TSX, Tailwind v4) | Menerima PR dari `feat/frontend/<ID>-<slug>` dan `fix/frontend/<ID>-<slug>`. |
| **`dev/backend`** | **Backend Integration** (`backend/` — Laravel 13 API, MySQL, HRIS) | Menerima PR dari `feat/backend/<ID>-<slug>` dan `fix/backend/<ID>-<slug>`. |
| **`dev/ai-agents`** | **AI Agents & Integrations** (9Router 6 Agents, Prompt, Scheduler 04:00/17:00, Bot Telegram/WA, GitHub/GitLab Sync & eksperimen AI) | Menerima PR dari `feat/ai/<ID>-<slug>` dan `fix/ai/<ID>-<slug>`. Mengisolasi eksperimen & kode AI agar tidak mengganggu `dev/frontend` & `dev/backend`. |

### Konvensi Penamaan Branch Tambahan (Conventional Branches)
* Fitur baru: `feat/<track>/<ID>-<slug>` → contoh: `feat/frontend/RD-10-button-component`, `feat/backend/RZ-08-attendance-api`, `feat/ai/G-21-planner-agent`
* Perbaikan bug: `fix/<track>/<ID>-<slug>` → contoh: `fix/frontend/JN-20-modal-scroll`
* Dokumentasi: `docs/<slug>` → contoh: `docs/user-guide-hrd`
* Perbaikan darurat production: `hotfix/<slug>` → merge ke `main` & `develop`

---

## 2. Alur Kerja Harian (Langkah demi Langkah)

### Langkah 1 — Tarik Update Terbaru dari Branch Track-mu
```bash
# Untuk task Frontend (UI, komponen, halaman, form)
git checkout dev/frontend
git pull origin dev/frontend

# Untuk task Backend (migrasi, model, controller, API)
git checkout dev/backend
git pull origin dev/backend

# Untuk task AI Agents, Bot, Git Sync & eksperimen AI
git checkout dev/ai-agents
git pull origin dev/ai-agents
```

### Langkah 2 — Buat Feature Branch Sesuai ID Task di Google Sheets
```bash
git checkout -b feat/frontend/RD-10-button-component
# atau
git checkout -b feat/frontend/JN-07-modal-absensi
# atau
git checkout -b feat/backend/RZ-08-attendance-api
# atau
git checkout -b feat/ai/G-21-planner-agent
```

### Langkah 3 — Kerjakan Task, Tes Lokal & Commit (Conventional Commits)
```bash
git status
git add .
git commit -m "feat(frontend): tambah komponen Button dengan loading state (RD-10)"
```

### Langkah 4 — Push Branch & Buka Pull Request ke Target Branch yang Benar
```bash
git push -u origin feat/frontend/RD-10-button-component
```
Buka [github.com/genthaandikaa/atomia](https://github.com/genthaandikaa/atomia):
1. Klik **Compare & pull request**.
2. **PENTING:** Ubah **base branch** dari `main` ke branch track-mu (**`dev/frontend`**, **`dev/backend`**, atau **`dev/ai-agents`**).
3. Isi template PR (ID Task, ringkasan, dan screenshot bila mengubah UI).
4. Tag reviewer sesuai kolom **Reviewer** di Google Sheets.

### Langkah 5 — Update Status di Google Sheets
* Mulai kerja → ubah Status ke **`In Progress`**
* Sudah buka PR → ubah Status ke **`Review`**
* Sudah di-merge → ubah Status ke **`Done`**

---

## 3. Aturan Khusus Kerja dengan AI Coding Assistant
1. Jalankan `npx --yes skills install` di root proyek agar 13 skill anti-slop aktif (lihat [SETUP.md](./SETUP.md)).
2. Pastikan AI membaca [AGENTS.md](./AGENTS.md) sebelum menulis kode baru (nol `as any`, nol `console.log`/`dd()`, nol palet ungu neon AI).
3. **Wajib review & tes lokal** seluruh kode hasil AI sebelum membuka Pull Request.
4. Gunakan branch **`dev/ai-agents`** (`feat/ai/*`) untuk fitur AI maupun eksperimen besar agar track lain tetap stabil.
5. **DILARANG keras commit file `.env`** atau kredensial API.
