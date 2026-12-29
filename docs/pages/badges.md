# Dokumentasi Halaman: Badges & Early Bird Streak Showcase (`JN-14`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi (data milik user sendiri)
* **Menu:** Sidebar → **Penghargaan** → Lencana & Streak
* **Halaman:** `app/pages/BadgesPage.tsx`
* **Route:** `/badges`

## 2. Tujuan Halaman
Menampilkan lencana prestasi yang sudah diraih dan syarat lencana berikutnya, plus ringkasan streak dan **Early Bird streak** (FR-5.4, Pilar 5).

## 3. Components
* `features/badges/components`: `BadgesPanel.tsx` (state + daftar), `StreakCard.tsx`, `BadgeCard.tsx`, `BadgeIcon.tsx` (pemetaan `icon_name` ke ikon; tidak dikenal → ikon Award)
* `shared/components/layout/PageTemplate`, `shared/components/ui/StatePanel`

## 4. API
* `GET /api/v1/badges/me` — **belum ada di PRD §8 maupun `backend/routes/api.php`**; path adalah usulan frontend.
  * Data: `{ streak: { current_streak, longest_streak, early_bird_streak }, badges: [{ id, code, name, description | null, icon_name, awarded_at | null }] }`
  * `badges` berisi **seluruh master lencana** perusahaan (`badges`); `awarded_at` berasal dari `user_badges` (null bila belum diraih).
  * **Catatan kontrak untuk backend (Rizam):** definisi *Early Bird* diasumsikan "hari berturut-turut menyelesaikan tugas sebelum batas Pull-Ahead 15:00 WIB". Mohon konfirmasi dengan PRD/HRD. Bila berbeda, ubah teks di `constants/badges-messages.ts`.

## 5. Technical Flow
1. Halaman memuat `GET /badges/me`.
2. Lencana dibagi dua: diraih (terbaru dulu) dan belum diraih (ikon gembok, label "Belum diraih").
3. Tanggal diraih diformat `Asia/Jakarta`.

## 6. State Management
* **Server State:** TanStack Query (`useMyBadges`), key `QUERY_KEYS.badges.mine`
* **Local UI State:** tidak ada

## 7. Metadata
Judul tab: "Lencana & Streak — {BRAND.name}".

## 8. Permission
Di dalam `ProtectedRoute` tanpa batas role. Backend hanya mengembalikan lencana milik user yang login.

## 9. Loading Strategy
`StatePanel` varian loading.

## 10. Error Strategy
* Gagal memuat: "Lencana belum bisa ditampilkan" + **Muat Ulang Data**
* Master lencana kosong: "Belum ada lencana"
* Belum ada yang diraih: kalimat dorongan, daftar lencana terkunci tetap tampil. Tidak ada data dummy.

## 11. Catatan Implementasi
* Status diraih/belum dibedakan dengan teks, ikon, dan garis putus-putus (bukan warna saja).
* Menu sidebar memakai grup sendiri agar tidak bentrok dengan PR JN-13, JN-15, JN-16 saat merge.

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 2026-12-29 | Versi awal JN-14 |
