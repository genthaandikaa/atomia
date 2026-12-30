# Dokumentasi Halaman: Preferensi Notifikasi Karyawan (`JN-16`)

Dokumen ini mengikuti struktur wajib 12 bagian sesuai `README.md` §7.13.

## 1. Informasi
* **Role:** Semua peran terautentikasi
* **Menu:** Sidebar → **Preferensi** → Notifikasi
* **Halaman:** `app/pages/NotificationPreferencesPage.tsx`
* **Route:** `/settings/notifications`

## 2. Tujuan Halaman
Karyawan memilih kanal penerimaan untuk setiap jenis notifikasi: **In-App, Email, Telegram Bot, WA Bot** (FR-7.5). Perubahan toggle langsung tersimpan ke `notification_preferences`.

## 3. Components
* `features/notification-preferences/components`: `PreferencesPanel.tsx` (state + kartu per kategori), `PreferenceSwitch.tsx` (tombol `role="switch"`)
* `shared/components/layout/PageTemplate`, `shared/components/ui/StatePanel`

## 4. API
* `GET /api/v1/notification-preferences` — data: `[{ category, in_app, email, telegram, whatsapp }]` (satu baris per kategori untuk user yang login).
* `PUT /api/v1/notification-preferences` — body: `{ category, channel: "in_app"|"email"|"telegram"|"whatsapp", enabled: boolean }`. Respons sukses tidak dipakai klien (daftar dimuat ulang).
* Kedua endpoint ada di PRD §8 (Comms & Demo) tetapi **belum ada di `backend/routes/api.php`**.
* **Catatan kontrak untuk backend (Rizam):** bentuk body/response adalah usulan frontend. Tabel `notification_preferences` menyimpan satu baris per (user, kategori, kanal); backend boleh memetakan ke bentuk baris-per-kategori di atas. Kategori yang dikenal frontend: `task_assigned`, `report_decision`, `violation_notice`, `warning_letter`, `dispute_update`, `announcement` (kategori lain tampil dengan nama kuncinya).

## 5. Technical Flow
1. Halaman memuat daftar preferensi.
2. Menekan sebuah toggle mengirim `PUT` untuk satu kanal pada satu kategori; toggle tersebut nonaktif selama menyimpan.
3. Sukses: daftar dimuat ulang dari server (tampilan = data tersimpan) + toast "Preferensi tersimpan."
4. Gagal: toggle kembali ke nilai server dan toast galat tampil.

## 6. State Management
* **Server State:** TanStack Query (`useNotificationPreferences`, `useUpdateNotificationPreference`), key `QUERY_KEYS.notificationPreferences.list`
* **Local UI State:** toggle yang sedang menyimpan (`savingKey`)

## 7. Metadata
Judul tab: "Preferensi Notifikasi — {BRAND.name}".

## 8. Permission
Di dalam `ProtectedRoute` tanpa batas role; data milik user yang login.

## 9. Loading Strategy
`StatePanel` loading saat awal; toggle yang sedang disimpan `disabled`.

## 10. Error Strategy
* Gagal memuat: "Preferensi belum bisa ditampilkan" + **Muat Ulang Data**
* Kosong: "Belum ada jenis notifikasi"
* Gagal menyimpan: toast galat; nilai tidak berubah. Tidak ada data dummy.

## 11. Catatan Implementasi
* Toggle memakai `role="switch"` + `aria-checked` + label teks, dapat dioperasikan keyboard (Tab, Space/Enter).
* Telegram/WA hanya terkirim bila akun sudah dipairing (JN-12); halaman memberi petunjuk teks, tanpa tautan lintas fitur.
* Tidak memakai optimistic update agar tampilan selalu sama dengan data tersimpan.

## 12. Changelog
| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 2026-12-29 | Versi awal JN-16 |
