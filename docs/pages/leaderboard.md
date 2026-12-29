# Dokumentasi Halaman: Positive Team Leaderboard (`JN-13`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi
* **Menu:** Sidebar → **Prestasi Tim** → Leaderboard Positif
* **Halaman:** `app/pages/LeaderboardPage.tsx`
* **Route:** `/leaderboard`

## 2. Tujuan Halaman
Menampilkan top performer dan streak tim secara positif (FR-5.4). Halaman ini **tidak memuat data pelanggaran atau SP** sama sekali; poin pelanggaran bersifat privat untuk karyawan yang bersangkutan dan HRD.

## 3. Components
* `features/leaderboard/components`: `LeaderboardPanel.tsx` (state loading/error/empty + ringkasan posisi sendiri), `LeaderboardTable.tsx` (daftar peringkat), `RankBadge.tsx`
* `shared/components/layout/PageTemplate`, `shared/components/ui/StatePanel`

## 4. API
* `GET /api/v1/kpi/leaderboard` — endpoint ada di PRD §8 (Discipline & KPI), **belum ada di `backend/routes/api.php`**.
  * Data yang diharapkan frontend: `{ period_label: string, entries: [{ user_id, name, department_name | null, achievement_points, current_streak }] }`
  * **Catatan kontrak untuk backend (Rizam):** bentuk response adalah usulan frontend. Response **tidak boleh** memuat `violation_points`, `warning_level`, atau field pelanggaran lain. Sumber data: `point_ledgers` (`entry_type = achievement`, bulan berjalan) dan `users.current_streak`.

## 5. Technical Flow
1. Halaman memuat `GET /kpi/leaderboard`.
2. Klien mengurutkan: poin prestasi terbanyak, lalu streak terpanjang, lalu nama A-Z. Nilai sama mendapat rank sama (1, 2, 2, 4).
3. Baris milik user yang login ditandai "Kamu" dan ringkasannya tampil di atas daftar.

## 6. State Management
* **Server State:** TanStack Query (`useLeaderboard`), key `QUERY_KEYS.leaderboard.list`
* **Local UI State:** tidak ada

## 7. Metadata
Judul tab: "Leaderboard Positif — {BRAND.name}" (dari `PageTemplate`).

## 8. Permission
Di dalam `ProtectedRoute` tanpa batas role. `401` → login, `403` → `/forbidden`.

## 9. Loading Strategy
`StatePanel` varian loading ("Memuat leaderboard...").

## 10. Error Strategy
* Gagal memuat: "Leaderboard belum bisa ditampilkan" + tombol **Muat Ulang Data**
* Kosong: "Belum ada peringkat" + penjelasan. Tidak ada data dummy.

## 11. Catatan Implementasi
* Tipe `LeaderboardEntry` sengaja tanpa field pelanggaran, sehingga tidak mungkin tampil di UI.
* Peringkat dihitung di klien agar tidak bergantung pada urutan server.
* Posisi route dan menu sidebar ("Prestasi Tim") dipilih terpisah agar tidak bentrok dengan PR JN-14 sampai JN-16 saat di-merge.

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 2026-12-29 | Versi awal JN-13 |
