# Panduan Kolaborasi & Alur Git Tim

Panduan singkat ini memastikan seluruh tim (**Gentha, Rizam, Ridho, Juna**) dapat bekerja paralel dengan aman, rapi, dan tanpa konflik kode.

---

## 1. Clone Repositori Pertama Kali

```bash
git clone https://github.com/genthaandikaa/atomia.git
cd atomia
```

---

## 2. Alur Kerja Harian (Wajib Ikuti)

**Aturan Emas:** Dilarang *push* langsung ke branch `main`. Setiap task dikerjakan di branch terpisah sesuai ID task di Google Sheets.

### Langkah 1 — Ambil Kode Terbaru dari `main`
```bash
git checkout main
git pull origin main
```

### Langkah 2 — Buat Branch Baru Sesuai ID Task
Gunakan format `feat/<ID>-<nama-singkat>` atau `fix/<ID>-<nama-singkat>`:
```bash
git checkout -b feat/RD-10-button-component
# atau
git checkout -b feat/JN-07-modal-absensi
# atau
git checkout -b feat/RZ-08-api-attendance
```

### Langkah 3 — Kerjakan Task & Commit dengan Pesan Jelas
```bash
git status
git add .
git commit -m "feat(ui): tambah komponen Button dengan loading state (RD-10)"
```

### Langkah 4 — Push Branch & Buka Pull Request (PR)
```bash
git push -u origin feat/RD-10-button-component
```
Setelah itu buka [github.com/genthaandikaa/atomia](https://github.com/genthaandikaa/atomia), klik tombol **Compare & pull request**, isi checklist PR, lalu tag reviewer sesuai kolom **Reviewer** di Google Sheets.

### Langkah 5 — Update Status di Google Sheets
* Mulai kerja → ubah Status ke **`In Progress`**
* Sudah buka PR → ubah Status ke **`Review`**
* Sudah di-merge ke `main` → ubah Status ke **`Done`**

---

## 3. Standar Kode Singkat (Mengacu pada `AGENTS.md`)
1. **Jangan commit file `.env` atau API Key** (9Router, Telegram Bot, WhatsApp, GitHub/GitLab token hanya disimpan di `.env` lokal masing-masing).
2. **Jangan tinggalkan debug code** (`console.log`, `dd()`, `dump()`, `var_dump`).
3. **TypeScript ketat:** Hindari `as any` dan `@ts-ignore`.
4. **UI konsisten:** Ikuti warna resmi (`#0F4C5C` Deep Petrol Teal & `#F8F7F4` Warm Alabaster), hindari gradasi ungu/neon generik, dan pastikan setiap input form memiliki `<label>` yang jelas.
5. **Jika stuck > 2 jam:** Langsung kabari di grup tim — lebih cepat diskusi bersama daripada menahan kendala sendiri.
