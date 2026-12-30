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
| **Strategi Branch Git & PR** | Aturan branch `production`, `main`, dan `develop` sebagai branch kerja utama tim | [CONTRIBUTING.md](./CONTRIBUTING.md) |
| **Standar Coding & Anti-Slop** | Aturan wajib kode bersih (React TSX, Laravel, MySQL, WCAG, zero slop) | [AGENTS.md](./AGENTS.md) |
| **SOP Frontend & Backend** | Struktur folder, separation of concerns, state management, aturan API & PR | [Bagian 7](#7-standar-pengembangan-sop--wajib-diikuti) |
| **Copywriting & Microcopy UI** | Panduan teks operasional anti-slop, label tombol, pesan error & empty state | [docs/copywriting.md](./docs/copywriting.md) · [docs/microcopy.md](./docs/microcopy.md) |
| **Dokumentasi Halaman (12 Bagian SOP)** | Spesifikasi halaman aktif, komponen, endpoint, state & error strategy | [docs/pages/home-and-hris.md](./docs/pages/home-and-hris.md) |

---

## 3. Strategi Branch Git (Terpusat di `develop`)

| Branch | Fungsi | Target PR |
|---|---|---|
| `production` | **Final Release Bundle** *(bersih: hanya `backend/`, `frontend/`, `README.md`, `.gitignore` — siap submit/deploy)* | Release akhir dari `main` |
| `main` | **Master Repository** (kode stabil + dokumentasi lengkap tim & PRD) | Merge dari `develop` saja |
| `develop` | **Single Development & Integration Branch** *(seluruh pengembangan harian FE, BE & AI)* | PR dari `feat/<track>/<ID>-<slug>` |

Detail perintah Git lengkap ada di **[CONTRIBUTING.md](./CONTRIBUTING.md)**.

---

## 4. Tech Stack & Struktur Monorepo

* **Frontend (`frontend/`):** React 19 + TypeScript (`.tsx`, strict) + Vite + React Router + Tailwind CSS v4 + TanStack Query + React Hook Form + zod + Zustand + Axios + Recharts + Lucide Icons + Oxlint
* **Backend (`backend/`):** Laravel 13 API (PHP 8.4) + Laravel Sanctum + Service/Repository Pattern + `ResponseHelper` + Granular RBAC + Scheduler (`04:00` & `17:00`) + Queue Worker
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

## 6. Setup Project
1. Baca **[SETUP.md](./SETUP.md)**. Isinya langkah lengkap dari `git clone` sampai aplikasi jalan: Laragon/MySQL + phpMyAdmin, backend Laravel, frontend React, data demo dan akun demo, 9Router AI, Bot Telegram/WhatsApp, webhook GitHub/GitLab, dan Simulator Siklus. Bagian 0 berisi ringkasan jalur cepat.
2. Buka **[Figma Design](https://www.figma.com/design/yoWFAvrbxjTMOaJ3M2qAOE)** & **[Flowchart FigJam](https://www.figma.com/board/Wi0KKYBakVGtWNTSnQg6m6)**.
3. Cek tab namamu di **[Google Sheets Task](https://docs.google.com/spreadsheets/d/1CbxK-vK-pg3SZxLYLF1Ru57uOgCEdAZq1UIok9KVsuM/edit)**, buat branch baru dari **`develop`** (`git checkout develop && git pull origin develop`), dan mulai kerjakan!

**Akses cepat setelah setup selesai:**

| Layanan | Alamat | Keterangan |
|---|---|---|
| Frontend | `http://localhost:5173` | Halaman login, lalu panel sesuai role |
| API Backend | `http://127.0.0.1:8000/api/v1/health` | Harus mengembalikan `"status": "ok"` |
| phpMyAdmin | `http://localhost/phpmyadmin` | Database `chronodesk_db` |
| Akun demo | `admin.nadia`, `hrd.rina`, `pm.arif`, `damar.wijaya` | Kata sandi `password123` (lihat SETUP.md bagian 4) |

---

## 7. Standar Pengembangan (SOP) — Wajib Diikuti

Diadaptasi dari **[SOP Getskill](https://docs.google.com/document/d/1w27fmygyF90zjOkYU7qJ3tgKJo1x_LcWfDIcQbfnk1A/edit)** (Frontend & Backend). SOP frontend aslinya ditulis untuk Next.js, sedangkan proyek ini memakai **React 19 + Vite**, sehingga aturan khusus Next.js diganti padanannya (lihat 7.11).

> Aturan ringkas untuk AI coding assistant ada di [AGENTS.md](./AGENTS.md). Jika salah satu diubah, perbarui juga yang lain.

## Frontend

### 7.1 Arsitektur & Separation of Concerns

Arsitektur **Feature-Based**. Setiap fitur punya folder sendiri, sehingga perubahan satu fitur tidak merusak fitur lain.

| Layer | Folder | Tanggung Jawab |
|---|---|---|
| App | `src/app`, `src/providers`, `src/middleware` | Route, halaman, provider, layout, route guard |
| Feature | `src/features` | Business logic, integrasi API, komponen fitur, hooks, validasi, types |
| Shared | `src/shared` | Komponen, hooks, utils, constants, dan types yang reusable |
| Public | `frontend/public` | Image, SVG, icon, font |

Kode yang dipakai **2 fitur atau lebih** dipindahkan ke `src/shared`.

```text
frontend/src/
├── app/            # router, pages, layouts
├── features/       # attendance, tasks, projects, reports, ...
├── shared/
│   ├── components/ # ui/ (Shadcn), form/
│   ├── config/     # env.ts, brand.config.ts
│   ├── constants/
│   ├── hooks/
│   ├── lib/
│   ├── services/   # api.ts (instance Axios)
│   ├── types/
│   └── utils/      # error-handler.ts
├── providers/
├── middleware/
└── styles/
```

### 7.2 Standar Pembuatan Feature Baru

Buat folder hanya jika memang dibutuhkan. `index.ts` **wajib** ada.

```text
features/tasks/
├── api/          # berkomunikasi dengan backend
├── components/   # UI khusus fitur
├── hooks/        # query, mutation, state bisnis
├── validation/   # schema zod (jika ada form)
├── types/        # request, response, domain model
├── services/     # mapping & kalkulasi data
├── constants/
├── utils/        # helper khusus fitur ini
└── index.ts      # public API fitur
```

### 7.3 Aturan Pages & Routing

Routing memakai **React Router**. File di `app/pages` hanya untuk: routing, metadata, dan memanggil komponen.

```tsx
// BOLEH
import { TaskList } from '@/features/tasks';

export function TasksPage() {
  return (
    <>
      <title>Tugas Harian</title>
      <TaskList />
    </>
  );
}
```

**Tidak boleh** ada business logic, `axios`, atau pengolahan data di file page.

### 7.4 Components, API, Import & Barrel Export

* Komponen khusus satu fitur: `features/<nama>/components`. Komponen lintas fitur: `shared/components/ui`.
* 1 komponen = 1 tanggung jawab. Lebih dari **200 baris**, pertimbangkan dipecah.
* Semua request API berada di `features/<nama>/api`. **Dilarang** memanggil `axios` langsung dari page.
* Admin, HRD, PM, dan karyawan yang memakai endpoint sama wajib memakai hook yang sama (misal `useTasks()` dari `features/tasks`).
* Wajib memakai path alias `@/`, bukan `../../..`.
* **Dilarang cross-feature import** ke file internal. Akses fitur lain hanya lewat `index.ts`.

```ts
// features/projects/index.ts
export { useProjects } from './hooks/useProjects';
export type { Project } from './types/project.type';

// BENAR
import { useProjects } from '@/features/projects';
// SALAH
import { useProjects } from '@/features/projects/hooks/useProjects';
```

### 7.5 Aturan Penamaan

| Jenis | Style | Contoh |
|---|---|---|
| Component | PascalCase, nama file = nama komponen | `LoginPage.tsx` |
| Hook | camelCase, prefix `use` | `useTasks.ts` |
| API | camelCase + `.api` | `getTasks.api.ts` |
| Service | kebab/camelCase + `.service` | `task.service.ts` |
| Type | kebab-case + `.type` | `auth-response.type.ts` |
| Schema | kebab-case + `.schema` | `login.schema.ts` |
| Constant | kebab-case | `dashboard-route.ts` |
| Enum | PascalCase, ditulis sebagai objek `as const` (`enum` ditolak oleh `erasableSyntaxOnly`) | `TaskStatus.ts` |
| Folder | kebab-case | `daily-report` |
| Variable | camelCase | `pendingReviews` |

### 7.6 State Management

`useState` adalah **pilihan terakhir**. Tentukan jenis state lebih dulu:

| Pertanyaan | Gunakan |
|---|---|
| Data dari API? (server state) | **TanStack Query**, jangan `useState` + `useEffect` |
| Data form? | **React Hook Form + zod** |
| Dipakai lintas halaman? (global state) | **Zustand** |
| Bisa dihitung dari data lain? (derived) | Hitung langsung atau `useMemo`, jangan buat state baru |
| Hanya UI lokal satu komponen? | `useState` |

```tsx
// BENAR
const overdueTasks = tasks.filter((task) => task.isOverdue);
// SALAH
const [overdueTasks, setOverdueTasks] = useState<Task[]>([]);
```

* `GET` memakai `useQuery`; `POST`, `PUT`, `PATCH`, `DELETE` memakai `useMutation`.
* Setelah mutation berhasil **wajib** `queryClient.invalidateQueries(...)` atau `queryClient.setQueryData(...)`.
* Semua form memakai React Hook Form + zod, dengan input reusable di `shared/components/form/`.

### 7.7 TypeScript & Environment

* Semua request dan response API wajib punya `type`/`interface` sesuai kontrak backend.
* Dilarang `any` tanpa alasan jelas. Sesuai `AGENTS.md`, `as any` dan `@ts-ignore` dilarang total.
* Environment variable hanya dibaca lewat `shared/config/env.ts`.

```ts
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
};
```

### 7.8 Error Handling

Gunakan satu helper global `shared/utils/error-handler.ts`, jangan beda-beda per halaman.

| Status | Penanganan Frontend |
|---|---|
| 400 | Toast error |
| 401 | Logout / redirect ke login |
| 403 | Halaman Forbidden |
| 404 | Toast atau halaman Not Found |
| 409 | Toast pesan konflik |
| 422 | Tampilkan error di field form |
| 500 | Toast error umum |

### 7.9 UI State, Asset & Metadata

* Setiap halaman wajib punya **Loading, Empty, Error, dan Success state**. Tabel memakai spinner; selain tabel boleh skeleton.
* Asset statis di `public/images`. Setiap `<img>` wajib punya `alt`, `width`, dan `height`.
* Halaman publik wajib punya `title`, `description`, dan Open Graph (canonical opsional).

## Backend

### 7.10 Struktur & Alur

```text
backend/app/
├── Http/
│   ├── Controllers/API/TaskController.php
│   ├── Requests/Task/StoreTaskRequest.php
│   └── Resources/TaskResource.php
├── Services/TaskService.php
├── Repositories/
│   ├── Interfaces/TaskRepositoryInterface.php
│   └── TaskRepository.php
└── Helpers/ResponseHelper.php
```

`Route → FormRequest → Controller → Service → Repository → Database → API Resource → ResponseHelper`

| Layer | Tugas | Dilarang |
|---|---|---|
| Controller | Terima request, panggil Service, return response | Business logic, query DB |
| Service | Business logic, orkestrasi, `DB::transaction()` | Query DB langsung |
| Repository | Query Eloquent | Business logic, logic HTTP |

**7 Aturan Wajib**

1. **Form Request** untuk setiap input, lengkap dengan `messages()`. Dilarang `$request->validate()` di Controller.
2. **PHPDoc** di setiap function baru: deskripsi, `@param`, `@return`, `@throws`.
3. **Try-catch** di setiap method Controller: tangkap exception spesifik dulu, lalu `\Throwable` sebagai fallback, dan `Log::error()`.
4. **Helper** untuk logic yang dipakai berulang, terutama `ResponseHelper`.
5. **API Resource** untuk semua output. Dilarang return model atau array mentah.
6. **Business logic di Service.**
7. **Query di Repository**, di-inject lewat interface dan di-bind di `AppServiceProvider`.

```php
/**
 * Menampilkan detail satu tugas.
 *
 * @param  int  $taskId
 * @return JsonResponse
 */
public function show(int $taskId): JsonResponse
{
    try {
        $task = $this->taskService->findTask($taskId);

        return ResponseHelper::success(data: new TaskResource($task));
    } catch (ModelNotFoundException) {
        return ResponseHelper::error(message: 'Tugas tidak ditemukan.', statusCode: 404);
    } catch (\Throwable $exception) {
        Log::error('TaskController@show', ['exception' => $exception]);

        return ResponseHelper::error(message: 'Gagal mengambil tugas.', statusCode: 500);
    }
}
```

**Format response**

```json
{ "status": true, "message": "Berhasil.", "data": {} }
{ "status": false, "message": "Validasi gagal.", "errors": { "title": ["Judul wajib diisi."] } }
```

Response berhalaman menambahkan `pagination`: `current_page`, `per_page`, `total`, `last_page`.

Error validasi dari Form Request terjadi sebelum masuk Controller, jadi format `422` di atas harus diatur di `bootstrap/app.php` (`withExceptions`).

## Tim

### 7.11 Adaptasi dari SOP Asli

| SOP Asli | Di Proyek Ini |
|---|---|
| Next.js App Router, `page.tsx` | React Router, `app/pages` |
| `generateMetadata()` | `<title>` / `<meta>` React 19 |
| `next/image` | `<img>` dengan `alt` dan ukuran |
| SSR Ready | Tidak berlaku (SPA) |
| ESLint | Oxlint (`npm run lint`) |
| Merge Request GitLab | Pull Request GitHub |
| Laravel 10/11, PHP 8.1+ | Laravel 13, PHP 8.4 |

### 7.12 Commit & Pull Request

* Prefix commit wajib berbahasa Inggris (hanya menjelaskan apa yang dikerjakan, **tanpa ID task**): `feat:`, `update:`, `fix:`, `refactor:`, `style:`, `docs:`, `test:`, `chore:` (detail & contoh di [CONTRIBUTING.md](./CONTRIBUTING.md)).
* Format contoh: `feat(auth): add login page`, `update(auth): support username or email login`, `refactor(hris): extract interfaces to type files`.
* 1 PR per fitur selesai ke `develop`, **maksimal 50 file** (dicek otomatis via GitHub Actions).
* Sebelum merge: `npm run build`, `npm run lint`, dan `php artisan test` lulus, tanpa `console.log`, tanpa `any`, query key konsisten, form memakai React Hook Form + zod.

### 7.13 Dokumentasi

Wajib diperbarui jika menambah halaman/fitur/komponen reusable, atau mengubah alur, API, state management, atau permission. Isi minimal per halaman:

1. Informasi (role, menu, halaman, route)
2. Tujuan halaman
3. Components
4. API
5. Technical flow
6. State management
7. Metadata
8. Permission
9. Loading strategy
10. Error strategy
11. Catatan implementasi
12. Changelog

### 7.14 Definition of Done

- [ ] Requirement selesai dan UI sesuai Figma (kecuali perubahan yang disepakati)
- [ ] API terintegrasi
- [ ] Loading, Error, dan Empty state (jika perlu) tersedia
- [ ] Metadata untuk halaman publik
- [ ] `npm run build` dan `npm run lint` tanpa error
- [ ] `php artisan test` lulus (untuk perubahan backend)
- [ ] Responsive dan sudah dites
- [ ] Dokumentasi diperbarui
- [ ] Screenshot hasil build dikomentari di PR, lalu beri label `ready to check`
