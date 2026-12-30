# Dokumentasi Halaman: Buku Besar Poin Pribadi & Status Peringatan Privat (`JN-15`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi (data milik user sendiri)
* **Menu:** Sidebar → **Kinerja Pribadi** → Performa Saya
* **Halaman:** `app/pages/MyPerformancePage.tsx`
* **Route:** `/my-performance`

## 2. Tujuan Halaman
Karyawan melihat riwayat poin **prestasi** dan **pelanggaran** (buku besar), status peringatan bulan ini (**Aman / Notice / SP1–SP3**), dan surat peringatan yang sudah terbit (FR-5.2, FR-5.3). Seluruh data bersifat privat: hanya yang bersangkutan dan HRD.

## 3. Components
* `features/points/components`: `PointsPanel.tsx`, `WarningStatusCard.tsx`, `LedgerFilterBar.tsx`, `LedgerList.tsx`, `WarningLettersList.tsx`
* `shared/components/layout/PageTemplate`, `shared/components/ui/{StatePanel,Button,Spinner}`

## 4. API
* `GET /api/v1/points/ledger` — ada di PRD §8, **belum ada di `backend/routes/api.php`**.
  * Data: `{ month_label, achievement_total, violation_total, entries: [{ id, entry_type, points_delta, running_balance, description, is_revoked, created_at }] }`
  * `entry_type`: `achievement | violation | dispute_revocation` (sesuai `point_ledgers`). `points_delta` dibaca sebagai besaran poin (nilai absolut dipakai); tanda ditentukan tipe: `achievement` → `+`, `violation` → `+` (poin pelanggaran bertambah), `dispute_revocation` → `-` (poin dibatalkan).
  * `violation_total` = total poin pelanggaran **bulan berjalan yang tidak dibatalkan** (menjadi dasar status).
* `GET /api/v1/warning-letters` — ada di PRD §8, belum ada di route. Data: `[{ id, level: sp1|sp2|sp3, status: draft|issued|acknowledged, issued_at, acknowledged_at }]`. Draf disaring di klien (tidak ditampilkan) dan sebaiknya juga tidak dikirim backend ke karyawan.
* **Catatan kontrak untuk backend (Rizam):** bentuk response adalah usulan frontend. Endpoint wajib membatasi data ke user yang login.

## 5. Technical Flow
1. Halaman memuat `GET /points/ledger` dan, di dalam kartu surat, `GET /warning-letters`.
2. Status dihitung klien dari `violation_total` dengan ambang PRD FR-5.3: 0–15 Aman, 16–30 Notice, 31–50 SP1, 51–75 SP2, >75 SP3. Kartu menampilkan sisa poin sampai ambang berikutnya.
3. Filter **Semua / Prestasi / Pelanggaran**; entri `dispute_revocation` ikut grup Pelanggaran. Entri dibatalkan tampil dicoret dengan label "Dibatalkan".
4. Penerbitan SP tetap keputusan HRD (Human-in-the-Loop); halaman ini hanya menampilkan.

## 6. State Management
* **Server State:** TanStack Query (`usePointsLedger`, `useWarningLetters`), key `QUERY_KEYS.points.ledger` dan `.warningLetters`
* **Local UI State:** filter aktif (`useState`)

## 7. Metadata
Judul tab: "Performa Saya — {BRAND.name}".

## 8. Permission
Di dalam `ProtectedRoute` tanpa batas role; data privat per user. `403` → `/forbidden`.

## 9. Loading Strategy
`StatePanel` loading untuk buku besar; `<Spinner />` terpisah untuk daftar surat agar halaman tidak menunggu keduanya.

## 10. Error Strategy
* Buku besar gagal: "Riwayat poin belum bisa ditampilkan" + **Muat Ulang Data**
* Surat gagal: pesan + **Muat Ulang Data** (tidak menutup buku besar)
* Kosong: "Belum ada riwayat poin"; filter tanpa hasil: "Tidak ada catatan untuk filter ini."; surat kosong: kalimat positif. Tidak ada data dummy.

## 11. Catatan Implementasi
* Status memakai teks label + warna (bukan warna saja); filter memakai `aria-pressed`.
* Ambang status di `services/points.service.ts`; ubah di satu tempat bila HRD mengubah kebijakan.
* Tombol "Akui Surat" (`PATCH /warning-letters/{id}/acknowledge`) belum dibuat karena di luar acceptance JN-15.

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 2026-12-29 | Versi awal JN-15 |
