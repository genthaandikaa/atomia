# Dokumentasi Halaman: Modal Ajukan Banding Pelanggaran (`JN-11`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi. Fokus pemakai utama: `employee`.
* **Menu:** Panel Role → bagian **Banding**
* **Halaman:** `RolePanelPage.tsx` (memanggil `DisputeSection`)
* **Route:** `/panel/employee`, `/panel/pm`, `/panel/hrd`, `/panel/dept-head`, `/panel/admin` (tanpa route baru)

## 2. Tujuan Halaman
Karyawan mengajukan banding atas poin pelanggaran dalam 48 jam sejak dicatat (FR-4.5), melampirkan bukti tambahan (tautan https dan/atau file), dan memantau status proses banding. Keputusan akhir tetap di HRD (Human-in-the-Loop).

## 3. Components
* `features/dispute/components`: `DisputeSection.tsx` (kartu + daftar + tombol), `DisputeModal.tsx` (modal + `DisputeForm`), `DisputeList.tsx`, `DisputeStatusBadge.tsx`
* `shared/components/form`: `FormField`, `SelectField`, `TextArea`
* `shared/components/ui`: `Modal`, `FormActions`, `Button`, `Spinner`

## 4. API
* `GET /api/v1/violation-disputes` — daftar banding milik user. Data: `[{ id, violation_title, status, submitted_at, decision_note }]`; `status`: `pending | under_review | accepted | rejected | withdrawn`
* `GET /api/v1/violation-disputes/eligible` — pelanggaran milik user yang masih dalam batas 48 jam. Data: `[{ id, title, occurred_at, dispute_deadline }]`
* `POST /api/v1/violation-disputes` — `multipart/form-data`: `violation_id`, `reason`, `evidence_url` (opsional), `evidence_file` (opsional)
* **Catatan kontrak untuk backend (Rizam):** tabel `violation_disputes` ada di PRD, tetapi route belum ada di `backend/routes/api.php`. Path dan nama field adalah usulan frontend; sesuaikan bila berbeda. Batas 48 jam wajib divalidasi ulang di backend.

## 5. Technical Flow
1. Panel memuat `GET /violation-disputes` untuk daftar status banding.
2. **Ajukan Banding** membuka modal dan memuat `GET /violation-disputes/eligible`.
3. Pelanggaran dipilih (label memuat batas waktu), alasan ≥ 30 karakter, bukti tautan https dan/atau file PDF/JPG/PNG ≤ 5 MB.
4. Sebelum kirim, klien memeriksa `dispute_deadline`; bila lewat, tampil "Batas pengajuan banding sudah lewat pada {tanggal}." tanpa request.
5. `POST /violation-disputes` → sukses: modal tertutup, toast, daftar dan eligible di-invalidate.
6. `422`: pesan field dari server dipetakan ke field.

## 6. State Management
* **Server State:** TanStack Query (`useDisputes`, `useEligibleViolations`, `useSubmitDispute`), key `QUERY_KEYS.disputes.list` dan `.eligible`
* **Form State:** React Hook Form + Zod (`dispute.schema.ts`)
* **Local UI State:** buka/tutup modal, pesan error submit

## 7. Metadata
Tidak ada halaman baru. Metadata mengikuti panel role.

## 8. Permission
Di dalam `ProtectedRoute`. Data banding bersifat privat: backend hanya mengembalikan milik user sendiri (HRD melihat antrean di fitur terpisah). `403` → `/forbidden`.

## 9. Loading Strategy
`<Spinner />` untuk daftar banding dan daftar pelanggaran; tombol kirim "Mengirim..." dan nonaktif saat mutasi.

## 10. Error Strategy
* Gagal memuat: "Data belum bisa ditampilkan. Muat ulang untuk mencoba lagi." + **Muat Ulang Data**
* Daftar kosong: "Belum ada banding" + "Banding yang kamu ajukan akan muncul di sini."
* Tidak ada pelanggaran yang bisa dibanding: pesan penjelasan + **Tutup**
* Validasi mengikuti `docs/microcopy.md` (Form Ajukan Banding). Tidak ada data dummy.

## 11. Catatan Implementasi
* Status memakai teks label + warna (bukan warna saja).
* Konstanta lampiran diduplikasi dari `features/hris` karena aturan "tanpa deep import antar feature"; bila ingin satu sumber, pindahkan ke `shared/constants`.
* "Tarik Banding" (microcopy) belum dibuat karena di luar acceptance JN-11.

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| v1.0 | 2026-12-27 | Modal Ajukan Banding + daftar status banding (JN-11) |
