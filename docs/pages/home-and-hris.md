# Dokumentasi Halaman — Beranda & Kehadiran (HRIS Modals)

> Mengikuti standar 12 bagian dokumentasi halaman pada `README.md` §7.13.

## 1. Informasi
- **Role:** Semua role terautentikasi (`Employee`, `PM`, `HRD`, `Department Head`, `Super Admin`) + tampilan publik awal
- **Menu:** Workspace → Beranda / Kehadiran
- **Halaman:** `HomePage` (`frontend/src/app/pages/HomePage.tsx`)
- **Route:** `/` (plus fallback `/forbidden` dan `*`)

## 2. Tujuan Halaman
Menyajikan ringkasan siklus inti ChronoDesk (04:00 Dispatch, 12:00 Pull-Ahead, 17:00 Audit, 9Router 6 Agents), status koneksi API backend, serta akses cepat pencatatan absensi harian, pengajuan cuti/sakit, dan pengajuan lembur.

## 3. Components
- **Layout:** `AppLayout` (`src/app/layouts/AppLayout.tsx`)
- **Feature (`@/features/hris`):** `HrisSection`, `AttendanceWidget`, `AttendanceModal`, `LeaveModal`, `OvertimeModal`
- **Shared UI (`@/shared/components/ui`):** `Button`, `Modal`, `FormActions`, `Spinner`, `ToastContainer`
- **Shared Form (`@/shared/components/form`):** `FieldFrame`, `FormField`, `SelectField`, `TextArea`, `ComputedField`

## 4. API
- `GET /api/v1/health` → `features/health/api/getHealth.api.ts`
- `GET /api/v1/attendances/today` → `features/hris/api/getAttendanceToday.api.ts`
- `POST /api/v1/attendances/check-in` & `/check-out` → `features/hris/api/submitAttendance.api.ts`
- `GET /api/v1/leaves/balance` → `features/hris/api/getLeaveBalance.api.ts`
- `POST /api/v1/leaves` (`multipart/form-data`) → `features/hris/api/submitLeaveRequest.api.ts`
- `POST /api/v1/overtimes` → `features/hris/api/submitOvertimeRequest.api.ts`

## 5. Technical Flow
1. `AppLayout` memanggil `useHealth()` (TanStack Query) untuk menampilkan status live API.
2. `AttendanceWidget` memanggil `useTodayAttendance()` untuk membaca jam masuk/pulang hari ini.
3. Tombol *Catat Jam Masuk/Pulang*, *Ajukan Cuti*, dan *Ajukan Lembur* membuka modal berbasis React Hook Form + Zod.
4. Setelah mutation berhasil, TanStack Query meng-invalidate cache terkait (`QUERY_KEYS.hris.*`) dan menampilkan toast sukses.

## 6. State Management
- **Server State:** TanStack Query (`QUERY_KEYS.health`, `QUERY_KEYS.hris.*`)
- **Form State:** React Hook Form + Zod (`attendance.schema.ts`, `leave.schema.ts`, `overtime.schema.ts`)
- **Global State:** Zustand (`useAuthStore`, `useToastStore`)
- **Local UI State:** `useState` hanya untuk buka/tutup modal & pesan alert form

## 7. Metadata
- `<title>`, `<meta name="description">`, `og:title`, `og:description` dideklarasikan di `HomePage.tsx` menggunakan dukungan React 19 native metadata.

## 8. Permission
- Halaman beranda bersifat publik; endpoint mutasi HRIS memerlukan sesi Sanctum (`auth:sanctum`) dan akan ditangani otomatis oleh `ProtectedRoute` serta `handleApiError` (401/403).

## 9. Loading Strategy
- Status API header menampilkan badge *Memeriksa API...*.
- `AttendanceWidget` menampilkan komponen `<Spinner label="Memuat absensi..." />`.
- Tombol submit modal otomatis `disabled` dengan label `Mengirim...` selama mutation berjalan.

## 10. Error Strategy
- Semua error API ditangani terpusat melalui `src/shared/utils/error-handler.ts`:
  - `400/404/409/500`: Toast notifikasi via `useToastStore`
  - `401`: Clear session Zustand + toast peringatan
  - `403`: Redirect ke `/forbidden`
  - `422`: Mapping error per field langsung ke form (`setError`)

## 11. Catatan Implementasi
- Mengintegrasikan seluruh hasil kerja `JN-02`, `JN-03`, `JN-06`, `JN-07`, `JN-08`, dan `JN-09` ke dalam struktur SOP Feature-Based (`src/app`, `src/features`, `src/shared`, `src/providers`, `src/middleware`, `src/styles`).
- Seluruh enum memakai objek `as const` agar 100% kompatibel dengan TypeScript `erasableSyntaxOnly`.

## 12. Changelog
- `2026-12-25`: Refactor penuh ke struktur SOP (TanStack Query, React Hook Form + Zod, Zustand, ResponseHelper Backend, dan dokumentasi 12 bagian).
