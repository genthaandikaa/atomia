# Panduan Kolaborasi & Strategi Branch Git (Standar Industri)

ChronoDesk menerapkan **Gitflow Terpusat di `develop`** agar seluruh tim (**Gentha, Rizam, Ridho, Juna**) bekerja dari **satu branch pengembangan utama (`develop`)** sehingga sinkronisasi kode, review PR, dan briefing lebih cepat tanpa pecahan antar-track.

---

## 1. Struktur Branch Utama

```mermaid
flowchart LR
    featFe["feat/frontend/JN-10-modal-blocker"] --> develop["develop (Single Active Development)"]
    featBe["feat/backend/RZ-08-attendance-api"] --> develop
    featAi["feat/ai/G-21-planner-agent"] --> develop
    develop --> main["main (Master Stabil)"]
    main --> prod["production (Final Release Bundle)"]
```

| Branch | Peruntukan | Aturan Merge & Perlindungan |
|---|---|---|
| **`production`** | **Final Submission / Deploy Bundle** (hanya `backend/`, `frontend/`, `README.md`, `.gitignore` tanpa file internal tim) | **Protected.** Di-release bersih dari `main` saat proyek siap demo/submit. |
| **`main`** | **Master Stabil** (kode stabil + PRD, panduan tim & guardrails) | **Protected.** Hanya menerima Pull Request dari `develop` (atau `hotfix/*`). |
| **`develop`** | **Single Development & Integration Branch** (seluruh pengembangan harian FE, BE, dan AI bermuara ke sini) | Menerima PR dari `feat/<track>/<ID>-<slug>` dan `fix/<track>/<ID>-<slug>`. Wajib lulus `npm run build`, `npm run lint`, & `php artisan test`. |

### Konvensi Penamaan Feature Branch (Conventional Branches)
* Fitur baru: `feat/<track>/<ID>-<slug>` → contoh: `feat/frontend/JN-10-modal-blocker`, `feat/backend/RZ-08-attendance-api`, `feat/ai/G-21-planner-agent`
* Perbaikan bug: `fix/<track>/<ID>-<slug>` → contoh: `fix/frontend/JN-20-modal-scroll`
* Dokumentasi: `docs/<slug>` → contoh: `docs/user-guide-hrd`
* Perbaikan darurat production: `hotfix/<slug>` → merge ke `main` & `develop`

---

## 2. Alur Kerja Harian (Langkah demi Langkah)

### Langkah 1 — Tarik Update Terbaru dari `develop`
```bash
git checkout develop
git pull origin develop
```

### Langkah 2 — Buat Feature Branch Sesuai ID Task di Google Sheets
```bash
git checkout -b feat/frontend/JN-10-modal-blocker
# atau
git checkout -b feat/backend/RZ-08-attendance-api
# atau
git checkout -b feat/ai/G-21-planner-agent
```

### Langkah 3 — Kerjakan Task, Tes Lokal & Commit (Aturan Commit Resmi — Bahasa Inggris)
Format wajib berbahasa Inggris (*imperative lowercase*, hanya menjelaskan apa yang dikerjakan **tanpa ID task** seperti `(JN-06)`): `<prefix>(<scope-opsional>): <what changed in english>` (atau `<prefix>: <what changed in english>`).

| Prefix | Dipakai Saat | Contoh |
|---|---|---|
| `feat` | Menambah fitur, halaman, modal, atau API baru | `feat(auth): add login page` |
| `update` | Memperbarui/menyesuaikan fitur yang sudah ada | `update(auth): support username or email login` |
| `fix` | Memperbaiki bug atau error | `fix(leaves): validate medical certificate upload` |
| `refactor` | Merapikan struktur kode tanpa mengubah perilaku | `refactor(hris): extract component interfaces to type files` |
| `style` | Mengubah tampilan CSS/Tailwind, spacing, warna, atau formatting | `style(layout): remove top brand banner from AppLayout` |
| `docs` | Menambah/mengubah dokumentasi (`README`, `CONTRIBUTING`, `docs/`) | `docs(copywriting): add sidebar menu labels` |
| `test` | Menambah atau memperbaiki automated test (PHPUnit / Vitest) | `test(auth): add login feature tests` |
| `chore` | Setup project, install package, config `.gitignore`, sync branch | `chore(frontend): install react-hook-form and zod` |

```bash
git status
git add .
git commit -m "feat(hris): add blocker report modal"
```
*(Seluruh Pull Request akan dicek otomatis oleh GitHub Actions di `.github/workflows/ci.yml`.)*

### Langkah 4 — Push Branch & Buka Pull Request ke `develop`
```bash
git push -u origin feat/frontend/JN-10-modal-blocker
```
Buka [github.com/genthaandikaa/atomia](https://github.com/genthaandikaa/atomia):
1. Klik **Compare & pull request**.
2. **PENTING:** Ubah **base branch** menjadi **`develop`**.
3. Isi template PR (ID Task, ringkasan, dan screenshot bila mengubah UI).
4. Tag reviewer sesuai kolom **Reviewer** di Google Sheets.

### Langkah 5 — Update Status di Google Sheets
* Mulai kerja → ubah Status ke **`In Progress`**
* Sudah buka PR → ubah Status ke **`Review`**
* Sudah di-merge ke `develop` → ubah Status ke **`Done`**

---

## 3. Aturan Khusus Kerja dengan AI Coding Assistant
1. Jalankan `npx --yes skills install` di root proyek agar 13 skill anti-slop aktif (lihat [SETUP.md](./SETUP.md)).
2. Pastikan AI membaca [AGENTS.md](./AGENTS.md) sebelum menulis kode baru (nol `as any`, nol `console.log`/`dd()`, nol palet ungu neon AI).
3. **Wajib review & tes lokal** seluruh kode hasil AI sebelum membuka Pull Request ke `develop`.
4. **DILARANG keras commit file `.env`** atau kredensial API.
