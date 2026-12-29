# Dokumentasi Halaman: Modal Lapor Blocker Tengah Hari (`JN-10`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi (`employee`, `pm`, `hrd`, `dept_head`, `super_admin`). Fokus pemakai utama: `employee`.
* **Menu:** Panel Role → bagian **Hambatan Kerja**
* **Halaman:** `RolePanelPage.tsx` (memanggil `BlockerSection`)
* **Route:** `/panel/employee`, `/panel/pm`, `/panel/hrd`, `/panel/dept-head`, `/panel/admin` (tanpa route baru; modal dibuka dari panel)

## 2. Tujuan Halaman
Karyawan melapor hambatan (blocker) yang menahan tugas hari ini langsung dari web. Modal menampilkan info proteksi penalti: blocker yang dilaporkan melindungi tugas dari penalti laporan sore (FR-4.4). PM dan HRD diberi tahu oleh backend saat laporan terkirim.

## 3. Components
* `features/blocker/components`: `BlockerSection.tsx` (kartu + tombol pembuka), `BlockerModal.tsx` (modal + `BlockerForm`), `PenaltyProtectionNotice.tsx` (kotak info proteksi penalti)
* `shared/components/form`: `FormField`, `SelectField`, `TextArea`
* `shared/components/ui`: `Modal`, `FormActions`, `Button`, `Spinner`

## 4. API
* `GET /api/v1/tasks/my-today` — daftar tugas hari ini untuk pilihan "Tugas yang terhambat". Respons data: `[{ id: number, title: string }]` (`getMyTodayTasks.api.ts`)
* `POST /api/v1/tasks/{id}/blocker` — kirim blocker. Body: `{ title, category, urgency, description }` (`reportBlocker.api.ts`)
  * `category`: `technical | access | dependency | requirement | other`
  * `urgency`: `low | medium | high`
* **Catatan kontrak untuk backend (Rizam):** kedua endpoint ada di PRD §API tetapi belum ada di `backend/routes/api.php` saat dokumen ini ditulis. Nama field di atas adalah usulan frontend; sesuaikan bila berbeda dan kabari frontend.

## 5. Technical Flow
1. Karyawan menekan **Laporkan Blocker** → modal terbuka dan memanggil `useMyTodayTasks()`.
2. Pilih tugas, kategori, tingkat dampak, tulis judul dan deskripsi. Validasi Zod berjalan saat tombol kirim ditekan.
3. `useReportBlocker().mutateAsync()` memanggil `POST /tasks/{id}/blocker`.
4. Sukses: modal tertutup, toast "Blocker terlaporkan. PM dan HRD sudah diberi tahu.", cache `blockers` dan `tasks.myToday` di-invalidate.
5. Gagal `422`: pesan per-field dari server dipetakan ke field (`setError`). Gagal lain: pesan tampil di atas tombol kirim.

## 6. State Management
* **Server State:** TanStack Query (`useMyTodayTasks`, `useReportBlocker`), key `QUERY_KEYS.tasks.myToday` dan `QUERY_KEYS.blockers.all`
* **Form State:** React Hook Form + Zod (`blocker.schema.ts`)
* **Local UI State:** buka/tutup modal (`BlockerSection`), pesan error submit (`BlockerForm`)

## 7. Metadata
Tidak ada halaman baru. Metadata mengikuti panel role (`<title>{panelTitle} — ChronoDesk</title>`).

## 8. Permission
Berada di dalam `ProtectedRoute` panel role. Hak kirim blocker per tugas diputuskan backend (hanya assignee). Bila backend membalas `403`, `handleApiError` mengarahkan ke `/forbidden`.

## 9. Loading Strategy
* Daftar tugas: `<Spinner label="Memuat tugas hari ini..." />` di dalam modal.
* Tombol kirim berubah jadi "Mengirim..." dan nonaktif saat mutasi berjalan.

## 10. Error Strategy
* Gagal memuat tugas: pesan "Data belum bisa ditampilkan. Muat ulang untuk mencoba lagi." + tombol **Muat Ulang Data** + **Tutup**.
* Tidak ada tugas hari ini: pesan "Belum ada tugas hari ini yang bisa dilaporkan hambatannya." + **Tutup**.
* Validasi: pesan sesuai `docs/microcopy.md` (Form Laporkan Blocker).
* Tidak ada data dummy di aplikasi.

## 11. Catatan Implementasi
* Field "Butuh bantuan dari" di microcopy **tidak dipakai**: sesuai PRD FR-4.4, alert otomatis ke PM dan HRD, jadi tidak perlu memilih orang. Field "Lampiran" belum dipakai (kontrak API belum menyebut upload untuk blocker).
* Field "Kategori" ditambahkan sesuai acceptance JN-10 (Kategori, Urgensi).
* Info proteksi penalti memakai teks + border (bukan warna saja) agar tetap terbaca untuk pengguna buta warna.
* `getMyTodayTasks` ada di `features/blocker` sementara; pindahkan ke feature tugas bila fitur itu dibuat.

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| v1.0 | 2026-12-26 | Modal Lapor Blocker (JN-10): kategori, urgensi, info proteksi penalti |
