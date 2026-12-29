# Dokumentasi Halaman: Profil & Panel Pairing Kanal (`JN-12`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi
* **Menu:** Header → **Profil**
* **Halaman:** `ProfilePage.tsx`
* **Route:** `/profile`

## 2. Tujuan Halaman
Karyawan menghubungkan kanal Telegram, WhatsApp, GitHub, dan GitLab ke akunnya (FR-7.2).
* **Telegram dan WhatsApp:** tombol **Buat Kode Pairing** menghasilkan kode 6 digit. Pengguna mengirim kode ke bot (`/start <kode>` untuk Telegram), lalu backend (webhook) mengisi Chat ID atau nomor dan menandai Terverifikasi. Pengguna tidak mengisi ID apa pun.
* **GitHub dan GitLab:** pengguna cukup menyimpan username. Backend langsung menandai Terverifikasi tanpa kode ke bot.
* Indikator status tiap kanal: Belum Terhubung, Menunggu Verifikasi, Terverifikasi.

## 3. Components
* `app/pages/ProfilePage.tsx` (memakai `PageTemplate`)
* `features/pairing/components`: `PairingPanel.tsx`, `ChannelCard.tsx`, `BotPairingBody.tsx` (Telegram, WhatsApp), `UsernamePairingBody.tsx` (GitHub, GitLab), `PairingCodeDisplay.tsx`, `PairingStatusBadge.tsx`
* Menu sidebar **Profil**: `shared/constants/navigation.ts` (AppShell tidak diubah)
* `shared/components/form/FormField`, `shared/components/ui/Button`, `StatePanel`

## 4. API
Endpoint sudah ada di backend (`IntegrationsController`).
* `GET /api/v1/integrations/identities` — data: `[{ id, user_id, channel_type, external_identifier, pairing_code, verified_at, ... }]`. Backend mengembalikan semua identitas bila user punya izin `manage_integrations`, jadi **frontend memfilter `user_id === user.id`** (`selectOwnIdentities`).
* `POST /api/v1/integrations/pairing-code` — body `{ channel_type, external_identifier? }`; data `{ channel_type, pairing_code, external_identifier }` (201)
  * Telegram/WhatsApp: kirim tanpa `external_identifier`. Backend menyimpan placeholder `pending:{userId}:{kode}` sampai bot memverifikasi.
  * GitHub/GitLab: kirim `external_identifier` (username). Backend langsung mengisi `verified_at`.
* `channel_type`: `telegram_bot | whatsapp_bot | github | gitlab`.
* Query key memakai `QUERY_KEYS.integrations.identities` yang sudah ada (dipakai bersama fitur Integrasi Kanal admin).

## 5. Technical Flow
1. `/profile` memuat `GET /integrations/identities` lalu memfilter milik user.
2. Status: `verified_at` terisi → Terverifikasi; `pairing_code` terisi → Menunggu Verifikasi; selain itu Belum Terhubung.
3. **Bot:** **Buat Kode Pairing** → `POST` tanpa identifier → kode 6 digit + petunjuk tampil. Pengguna mengirim kode ke bot. **Periksa Status** memuat ulang; setelah webhook memverifikasi, kartu menjadi Terverifikasi.
4. **Git:** isi username → **Simpan Username** → `POST` dengan identifier → langsung Terverifikasi.
5. Nilai `external_identifier` berawalan `pending:` dianggap placeholder dan **tidak** diisikan ke input.

## 6. State Management
* **Server State:** TanStack Query (`useOwnChannelIdentities`, `useGeneratePairingCode`)
* **Form State:** React Hook Form + Zod hanya untuk GitHub/GitLab (`createUsernameSchema`)
* **Local UI State:** kode yang baru dibuat dan pesan error per kartu

## 7. Metadata
`<title>Profil — {BRAND.name}</title>` dan `<meta name="description">` dari `PageTemplate`.

## 8. Permission
`ProtectedRoute` tanpa batas role (semua peran). Menu **Profil** tampil untuk semua pengguna.

## 9. Loading Strategy
`StatePanel variant="loading"`; tombol berubah "Membuat kode..." atau "Menyimpan..." dan nonaktif saat mutasi.

## 10. Error Strategy
* Gagal memuat: `StatePanel variant="error"` + **Muat Ulang Data**
* Username: wajib diisi dan sesuai pola per kanal; `422` dari server dipetakan ke field
* Gagal membuat kode/menyimpan: pesan di dalam kartu. Tidak ada data dummy.

## 11. Catatan Implementasi
* Teks petunjuk kode memakai `BRAND.name` (tidak ada nama brand hardcode).
* Kode ditampilkan besar dengan font mono dan `aria-label` yang membacakan digit satu per satu.
* Fitur putuskan koneksi belum dibuat (di luar acceptance JN-12).
* Branch ini berdiri sendiri dari `develop` (tidak ditumpuk di JN-10/JN-11).

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| v1.0 | 2026-12-27 | Halaman Profil + panel pairing 4 kanal (JN-12) |
| v1.1 | 2026-12-29 | Rebase ke AppShell baru, Chat ID Telegram otomatis, filter identitas per user, alur username GitHub/GitLab, brand dari `BRAND.name` |
