# ChronoDesk — Project Engineering & Design Guardrails

Dokumen ini berlaku wajib di seluruh workspace ChronoDesk (React TSX frontend + Laravel MySQL backend + 9Router AI Agent). Setiap sesi coding, review, dan desain WAJIB mematuhi aturan ini dan memanfaatkan skill open-source yang terpasang di `.agents/skills/`.

## 1. Installed Open-Source Skills (`.agents/skills/`)

| Kategori | Skill | Wajib Diaktifkan Saat |
|---|---|---|
| Anti-UI-Slop & Design | `design-taste-frontend` (tasteskill 2.5.1), `web-design-guidelines`, `tailwind-best-practices` | Merancang halaman, komponen UI, layout, warna, tipografi, interaksi, dan audit WCAG |
| Anti-Code-Slop & Clean Code | `code-slop`, `clean-code-principles`, `technical-debt` | Menulis kode baru, refactor, code review, dan audit sebelum selesai |
| Backend Laravel + MySQL | `laravel-best-practices`, `laravel-database-optimization`, `laravel-owasp-security`, `laravel-queues` | Membuat migration, model, controller, FormRequest, service, job, scheduler, dan API |
| Frontend React TSX | `react-vite-best-practices`, `typescript-react-patterns` | Membuat komponen TSX, hooks, state, routing, dan konfigurasi Vite |
| Product & Docs | `prd-writing` | Memperbarui atau menambah spesifikasi PRD |

## 2. Anti-Code-Slop & Standar Industri (NON-NEGOTIABLE)

1. **Zero Dead Code & Zero Duplication (DRY)**:
   - Tidak boleh ada blok duplikat > 20–30 baris; ekstrak ke shared helper/service/hook/component hanya ketika benar-benar dipakai di 2+ tempat.
   - Tidak boleh ada import, variabel, export, file, atau kode yang di-comment tanpa alasan.
   - Tidak boleh meninggalkan debug artifact (`console.log`, `dd()`, `dump()`, `var_dump()`).
2. **No Over-Engineering (KISS & YAGNI)**:
   - Dilarang membuat interface PHP/TS yang hanya punya 1 implementasi tanpa kebutuhan polimorfisme nyata.
   - Dilarang membuat wrapper function/class satu baris yang hanya mendelegasikan ke satu pemanggil.
   - Dilarang membuat class `*Helper`, `*Manager`, `*Util` generik yang menjadi tempat sampah logika.
3. **Strict Typing & Naming**:
   - TypeScript strict mode aktif. Dilarang memakai `as any`, `@ts-ignore`, atau `@ts-expect-error`.
   - PHP 8.4 strict types (`declare(strict_types=1);`), explicit return types, typed DTO/Enums.
   - Nama variabel/fungsi harus menjelaskan makna domain (`pendingViolationReviews`, bukan `data`, `result`, `info`, `temp`).
4. **Clean Comments**:
   - Dilarang menulis komentar narasi yang mengulang kode (`// create task` di atas `Task::create(...)`).
   - Dilarang menulis closing-brace comments (`} // end if`).
   - Komentar hanya untuk menjelaskan **kenapa** (business invariant, edge-case, batasan eksternal).
5. **Real Defensive Programming (Bukan Defensive Overdose)**:
   - Setiap panggilan eksternal ke **9Router**, **Telegram Bot API**, **WhatsApp Bot Gateway**, dan **GitHub/GitLab API** WAJIB memiliki timeout eksplisit, retry backoff terbatas, structured JSON schema validation, dan fallback/graceful degradation.
   - Seluruh inbound webhook WAJIB diverifikasi tanda tangannya (`X-Hub-Signature-256` HMAC-SHA256 untuk GitHub, `X-Gitlab-Token` untuk GitLab, `X-Telegram-Bot-Api-Secret-Token` untuk Telegram, dan secret header untuk WhatsApp) serta memiliki `idempotency_key` unik di `integration_webhook_logs`.
   - Jangan menulis `try/catch` generik yang hanya menelan error atau `console.error`.
6. **Laravel & MySQL Standards (51 Domain Tables)**:
   - Controller tipis: validasi wajib lewat `FormRequest`, business logic di `Action`/`Service`, response lewat `JsonResource`.
   - Wajib mencegah N+1 (`with()`, `withCount()`, `Model::preventLazyLoading(!app()->isProduction())`).
   - Semua 51 tabel domain MySQL wajib `InnoDB` + `utf8mb4_unicode_ci`, dengan Foreign Key constraints dan composite indexes yang jelas.
   - Semua endpoint list WAJIB menggunakan pagination; operasi multi-tabel (seperti HRD approval + point ledger + SP trigger) WAJIB dibungkus `DB::transaction()`.
   - Otorisasi Granular RBAC (`roles`/`permissions`) wajib ditegakkan pada setiap protected endpoint dan perubahan sensitif dicatat ke `security_audit_logs`.

## 3. Anti-UI-Slop Standards (Mengacu pada `design-taste-frontend` & `web-design-guidelines`)

1. **No Generic AI Aesthetics**:
   - Dilarang memakai palet ungu/violet neon generik AI, blob cahaya dekoratif, gradient norak, atau emoji bullet di UI produk.
   - Gunakan **satu sistem desain yang konsisten**: satu keluarga kartu, satu skala radius (`soft` 8–10px), satu hierarki tipografi, maksimal kedalaman nesting 2 kotak (dilarang card di dalam card di dalam card).
2. **Real Enterprise Data, Plain Copy**:
   - Copy antarmuka harus langsung, konkret, dan operasional (*"Kirim Laporan Harian"*, *"Setujui & Teruskan ke AI"*) — bukan jargon buzzword AI.
   - Setiap komponen menampilkan data domain nyata (timeline 04:00, confidence score, acceptance criteria, status pull-ahead).
3. **Quiet & Purposeful Micro-Interactions**:
   - Transisi halus, hover jelas, tombol memiliki feedback tekan, tanpa efek tilt/3D murahan atau animasi scroll yang mengganggu kerja harian.
   - Patuhi `prefers-reduced-motion`.
4. **WCAG 2.2 AA Accessibility**:
   - Kontras teks minimal 4.5:1, semantic HTML (`<nav>`, `<main>`, `<header>`, `<section>`), satu `<h1>` per halaman, semua input punya `<label>`, error terhubung `aria-describedby`, dan keyboard navigation utuh.
