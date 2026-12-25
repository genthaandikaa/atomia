# Dokumentasi Halaman: Login, Panel Role & Modul HRIS (`JN-06`–`JN-09`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi (`employee`, `pm`, `hrd`, `dept_head`, `super_admin`)
* **Menu:** Login (`/login`), Redirect Root (`/`), Panel Role (`/panel/employee`, `/panel/pm`, `/panel/hrd`, `/panel/dept-head`, `/panel/admin`)
* **Halaman:** `LoginPage.tsx`, `HomePage.tsx`, `RolePanelPage.tsx`
* **Route:** `/login`, `/`, `/panel/employee`, `/panel/pm`, `/panel/hrd`, `/panel/dept-head`, `/panel/admin`, `/forbidden`, `*`

## 2. Tujuan Halaman
Mengarahkan pengguna yang belum login langsung ke halaman masuk (`/login`), lalu membawa setiap akun yang berhasil login langsung ke panel sesuai perannya (`/panel/<role>`) dengan modul HRIS (`Absensi`, `Cuti`, `Lembur`) aktif di seluruh panel agar siap diuji di semua role.

## 3. Components
* `features/auth`: `LoginForm.tsx`, `RolePanelView.tsx`
* `features/hris`: `HrisSection.tsx`, `AttendanceWidget.tsx`, `AttendanceModal.tsx`, `LeaveModal.tsx`, `OvertimeModal.tsx`
* `shared/components/ui`: `Button.tsx`, `Modal.tsx`, `FormActions.tsx`, `Spinner.tsx`, `ToastContainer.tsx`
* `shared/components/form`: `FormField.tsx`, `SelectField.tsx`, `TextArea.tsx`, `ComputedField.tsx`, `FieldFrame.tsx`

## 4. API
* `GET /api/v1/health` — Cek status backend & koneksi DB (`getHealth.api.ts`)
* `POST /api/v1/auth/login` — Autentikasi email/password & ambil token + role (`login.api.ts`)
* `GET /api/v1/auth/me` — Hydrate & verifikasi sesi user (`getMe.api.ts`)
* `POST /api/v1/auth/logout` — Cabut token Sanctum aktif (`logout.api.ts`)
* `GET /api/v1/attendances/today`, `POST /api/v1/attendances/check-in`, `POST /api/v1/attendances/check-out`
* `GET /api/v1/leaves/balance`, `POST /api/v1/leaves`, `POST /api/v1/overtimes`

## 5. Technical Flow
1. Membuka `/` tanpa sesi → `ProtectedRoute` langsung mengarahkan ke `/login`.
2. Form login (`LoginForm`) divalidasi dengan Zod → `useLoginMutation()` memanggil `POST /api/v1/auth/login`.
3. Backend (`LoginRequest` → `AuthController@login` → `AuthService` → `UserRepository` → `AuthSessionResource` → `ResponseHelper`) mengembalikan `{ status: true, data: { token, user } }` atau `401`/`422` `{ status: false, message }`.
4. Sesi disimpan ke `useAuthStore` dan cache `QUERY_KEYS.authMe`, lalu langsung di-redirect ke `resolveRoleHomeRoute(user.role)` (`/panel/employee`, `/panel/pm`, `/panel/hrd`, `/panel/dept-head`, `/panel/admin`).
5. Semua panel role memanggil `<HrisSection />` agar fitur absensi, cuti, dan lembur langsung tersedia di panel mana pun.

## 6. State Management
* **Server State:** TanStack Query (`useHealth`, `useCurrentUserQuery`, `useLoginMutation`, `useLogoutMutation`, `useTodayAttendance`, `useCheckInAttendance`, `useCheckOutAttendance`, `useLeaveBalance`, `useSubmitLeaveRequest`, `useSubmitOvertimeRequest`)
* **Form State:** React Hook Form + Zod (`login.schema.ts`, `attendance.schema.ts`, `leave.schema.ts`, `overtime.schema.ts`)
* **Global State:** Zustand (`useAuthStore`, `useToastStore`)
* **Local UI State:** State buka/tutup modal dan error inline submit

## 7. Metadata
* `/login`: `<title>Masuk ke Akun — ChronoDesk</title>`, `<meta name="description">`, `og:title`, `og:description`
* `/panel/*`: `<title>{panelTitle} — ChronoDesk</title>`, `<meta name="description">`

## 8. Permission
* `/login` publik (bila sudah login otomatis dialihkan ke panel role-nya).
* `/` dan `/panel/*` dilindungi `ProtectedRoute`. Setiap panel memeriksa `allowedRoles` (`[role, UserRole.SuperAdmin]`); peran yang tidak cocok diarahkan kembali ke panel perannya sendiri.

## 9. Loading Strategy
* Verifikasi sesi token memakai `<Spinner label="Memeriksa sesi akun..." />`.
* Pengambilan data absensi & saldo cuti memakai `<Spinner />` serta tombol submit menonaktifkan klik saat mutasi berlangsung.

## 10. Error Strategy
* Seluruh error API ditangani terpusat lewat `shared/utils/error-handler.ts` (`400`, `401`, `403`, `404`, `409`, `422`, `500`) dan envelope `bootstrap/app.php` di backend.
* Bila akun atau endpoint data belum tersedia, sistem mengembalikan error HTTP SOP (tanpa data dummy/mock) dan menampilkan pesan error operasional + tombol `Muat Ulang Data`.

## 11. Catatan Implementasi
* Seluruh `interface` dipisahkan ke `*.type.ts`.
* Enum peran (`UserRole`) memakai objek `as const` sesuai `erasableSyntaxOnly: true`.

## 12. Changelog
* **2026-12-25 (v1.1):** Penambahan autentikasi Sanctum (`login`, `logout`, `me`), redirect otomatis `/` → `/login` → `/panel/<role>`, serta penyematan `<HrisSection />` di seluruh 5 panel role.
* **2026-12-25 (v1.0):** Setup arsitektur SOP awal + integrasi `JN-06`–`JN-09`.
