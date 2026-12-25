# Microcopy Atomia: Empty State, Pesan Error Validasi, dan Tooltip (JN-03)

Versi: 1.0 · Penyusun: Juna · Reviewer: Gentha

Dokumen ini melengkapi `copywriting.md` (JN-02). Nama menu, tombol, dan istilah mengikuti dokumen itu.

## 1. Aturan penulisan

1. Pesan error = **apa yang perlu diperbaiki** + **cara memperbaikinya**. Maksimal 2 kalimat, usahakan di bawah 90 karakter.
2. Tulis perintah atau fakta, jangan menyalahkan. Pakai `Pilih lokasi kerja.`, bukan `Kamu lupa memilih lokasi kerja.`
3. Tanpa kode teknis, tanpa tanda seru, tanpa HURUF KAPITAL SEMUA, tanpa kata `Ups` atau `Oops`.
4. Jangan menjanjikan hal yang belum pasti (misalnya `Datamu aman`).
5. Empty state = judul (maksimal 5 kata) + 1 kalimat penjelas + 1 tombol. Tombol memakai label dari JN-02.
6. Tooltip = 1 kalimat, maksimal 80 karakter, menjelaskan fungsi atau aturan, bukan mengulang label.
7. Nilai yang berubah ditulis dengan penanda kurung kurawal, misalnya `{n}`, `{jam}`, `{tanggal}`.
8. Sapaan memakai `kamu`, konsisten dengan JN-02.
9. Tidak memakai kata dari daftar anti-slop di `copywriting.md` bagian 8.

## 2. Empty state

| Lokasi | Judul | Isi | Tombol |
|---|---|---|---|
| Beranda | Belum ada aktivitas hari ini | Tugas, absensi, dan pengajuanmu akan muncul di sini. | Catat Jam Masuk |
| Riwayat Absensi | Belum ada catatan absensi | Catatan muncul setelah kamu mencatat jam masuk pertama. | Catat Jam Masuk |
| Cuti | Belum ada pengajuan cuti | Pengajuan yang kamu buat akan tampil di sini. | Ajukan Cuti |
| Lembur | Belum ada pengajuan lembur | Ajukan lembur agar jam kerjamu tercatat. | Ajukan Lembur |
| Blocker | Tidak ada blocker aktif | Laporkan jika ada hambatan yang menahan pekerjaanmu. | Laporkan Blocker |
| Banding | Belum ada banding | Banding yang kamu ajukan akan muncul di sini. | Ajukan Banding |
| Pairing | GitHub belum terhubung | Hubungkan akun agar bot bisa bekerja di repositorimu. | Hubungkan Akun GitHub |
| Pairing, langkah pilih repositori | Belum ada repositori | Akun GitHub ini belum punya repositori yang bisa dipilih. | Muat Ulang Data |
| Hasil pencarian atau filter | Tidak ada hasil | Ubah kata kunci atau filter yang dipakai. | Hapus Filter |
| Pilihan orang (Butuh bantuan dari) | Orang tidak ditemukan | Periksa ejaan nama, lalu coba lagi. | - |

## 3. Pesan error validasi form

### Form Catat Absensi
| Field | Kondisi | Pesan |
|---|---|---|
| Lokasi kerja | Belum dipilih | Pilih lokasi kerja. |
| Catatan | Lebih dari 200 karakter | Catatan maksimal 200 karakter. Kurangi {n} karakter. |
| Catat Jam Masuk | Sudah tercatat hari ini | Jam masuk hari ini sudah tercatat pukul {jam}. |
| Catat Jam Pulang | Belum ada jam masuk | Catat jam masuk dulu sebelum mencatat jam pulang. |
| Catat Jam Pulang | Sudah tercatat hari ini | Jam pulang hari ini sudah tercatat pukul {jam}. |

### Form Ajukan Cuti
| Field | Kondisi | Pesan |
|---|---|---|
| Jenis cuti | Belum dipilih | Pilih jenis cuti. |
| Tanggal mulai | Kosong | Pilih tanggal mulai. |
| Tanggal selesai | Kosong | Pilih tanggal selesai. |
| Tanggal selesai | Sebelum tanggal mulai | Tanggal selesai harus sama dengan atau setelah tanggal mulai. |
| Rentang tanggal | Melebihi sisa cuti | Sisa cuti tidak cukup. Kamu mengajukan {n} hari, sisa {m} hari. |
| Rentang tanggal | Bertabrakan dengan pengajuan lain | Tanggal ini bertabrakan dengan pengajuan lain pada {tanggal}. |
| Alasan | Kosong atau kurang dari 10 karakter | Tulis alasan minimal 10 karakter. |
| Lampiran | Wajib untuk cuti sakit, belum diunggah | Lampirkan surat dokter untuk cuti sakit. |
| Lampiran | Format atau ukuran tidak sesuai | Gunakan file PDF, JPG, atau PNG, maksimal {5 MB}. |

### Form Ajukan Lembur
| Field | Kondisi | Pesan |
|---|---|---|
| Tanggal lembur | Kosong | Pilih tanggal lembur. |
| Jam mulai | Kosong | Isi jam mulai. |
| Jam selesai | Kosong | Isi jam selesai. |
| Jam selesai | Sama dengan atau sebelum jam mulai | Jam selesai harus setelah jam mulai. |
| Total jam | Melebihi batas harian | Lembur maksimal {n} jam per hari. Kurangi durasinya. |
| Jam lembur | Bertabrakan dengan lembur lain | Jam ini bertabrakan dengan lembur lain pada {tanggal}. |
| Tugas terkait | Belum dipilih | Pilih tugas yang dikerjakan saat lembur. |
| Alasan | Kosong atau kurang dari 10 karakter | Tulis alasan minimal 10 karakter. |

### Form Laporkan Blocker
| Field | Kondisi | Pesan |
|---|---|---|
| Judul | Kosong | Tulis judul blocker. |
| Judul | Lebih dari 100 karakter | Judul maksimal 100 karakter. Persingkat {n} karakter. |
| Tugas terkait | Belum dipilih | Pilih tugas yang terhambat. |
| Deskripsi | Kurang dari 20 karakter | Jelaskan hambatannya minimal 20 karakter. |
| Dampak | Belum dipilih | Pilih tingkat dampak. |
| Butuh bantuan dari | Belum dipilih | Pilih orang yang bisa membantu. |
| Lampiran | Format atau ukuran tidak sesuai | Gunakan file PDF, JPG, atau PNG, maksimal {5 MB}. |

### Form Ajukan Banding
| Field | Kondisi | Pesan |
|---|---|---|
| Alasan banding | Kosong atau kurang dari 30 karakter | Tulis alasan banding minimal 30 karakter. |
| Bukti pendukung | Tautan tidak valid | Tautan tidak valid. Awali dengan https://. |
| Bukti pendukung | File tidak sesuai | Gunakan file PDF, JPG, atau PNG, maksimal {5 MB}. |
| Banding | Lewat batas waktu | Batas pengajuan banding sudah lewat pada {tanggal}. |
| Banding | Sudah pernah diajukan | Banding untuk penilaian ini sudah diajukan. |

### Form Hubungkan Bot dan GitHub
| Field | Kondisi | Pesan |
|---|---|---|
| Username GitHub | Kosong | Masukkan username GitHub. |
| Username GitHub | Tidak ditemukan | Username GitHub tidak ditemukan. Periksa penulisannya. |
| Izin GitHub | Belum disetujui | Izin GitHub belum disetujui. Hubungkan lagi dan setujui izin yang diminta. |
| Repositori | Belum dipilih | Pilih minimal satu repositori. |
| Akun GitHub | Sudah dipakai pengguna lain | Akun GitHub ini sudah terhubung ke pengguna lain. |
| Koneksi | Bot gagal terhubung | Bot belum bisa terhubung ke repositori. Periksa izin akses, lalu coba lagi. |
| Koneksi | Sudah kedaluwarsa | Koneksi GitHub berakhir. Hubungkan ulang akunmu. |

## 4. Pesan error umum dan sistem

| Kondisi | Pesan | Tombol |
|---|---|---|
| Tidak ada jaringan saat mengirim | Pengajuan belum terkirim. Periksa koneksi internetmu, lalu kirim lagi. | Kirim Pengajuan |
| Gangguan sistem | Terjadi gangguan di sistem. Coba lagi beberapa saat lagi. | Muat Ulang Data |
| Data gagal dimuat | Data belum bisa ditampilkan. Muat ulang untuk mencoba lagi. | Muat Ulang Data |
| Sesi berakhir | Sesimu sudah berakhir. Masuk lagi untuk melanjutkan. | Masuk ke Akun |
| Tidak punya akses | Kamu tidak punya akses ke halaman ini. Hubungi admin jika ini keliru. | Kembali ke Beranda |
| Halaman tidak ditemukan | Halaman yang kamu cari tidak ada atau sudah dipindahkan. | Kembali ke Beranda |

## 5. Tooltip bantuan

| Lokasi | Elemen | Tooltip |
|---|---|---|
| Catat Absensi | Ikon info di samping jam | Jam dicatat sesuai waktu server, bukan jam perangkatmu. |
| Catat Absensi | Lokasi kerja | Pilih tempat kamu bekerja hari ini. |
| Ajukan Cuti | Jenis cuti | Cuti sakit wajib melampirkan surat dokter. |
| Ajukan Cuti | Sisa cuti | Jumlah hari cuti yang masih bisa kamu ambil. |
| Ajukan Cuti | Jumlah hari | Dihitung otomatis dari rentang tanggal yang kamu pilih. |
| Ajukan Cuti | Lampiran | Format PDF, JPG, atau PNG, maksimal {5 MB}. |
| Ajukan Lembur | Total jam | Dihitung otomatis dari jam mulai dan jam selesai. |
| Ajukan Lembur | Tugas terkait | Pilih tugas yang dikerjakan saat lembur. |
| Laporkan Blocker | Dampak: Rendah | Pekerjaan tetap jalan, tapi lebih lambat. |
| Laporkan Blocker | Dampak: Sedang | Sebagian pekerjaan tertahan. |
| Laporkan Blocker | Dampak: Tinggi | Pekerjaan berhenti total. |
| Laporkan Blocker | Butuh bantuan dari | Orang yang akan diberi tahu tentang blocker ini. |
| Laporkan Blocker | Tandai Blocker Selesai | Tandai jika hambatan sudah teratasi. |
| Ajukan Banding | Batas waktu | Banding hanya bisa diajukan sebelum batas waktu yang tertera. |
| Ajukan Banding | Bukti pendukung | Tempel tautan atau lampirkan file yang mendukung alasanmu. |
| Ajukan Banding | Tarik Banding | Banding yang ditarik tidak bisa dibuka kembali. |
| Pairing | Judul langkah | Pairing menghubungkan bot dengan akun GitHub-mu. |
| Pairing | Pilih repositori | Pilih repositori yang boleh diakses bot. |
| Pairing | Putuskan Koneksi | Bot berhenti bekerja di GitHub-mu. Kamu bisa menghubungkan lagi kapan saja. |
| Semua daftar | Status Menunggu Tinjauan | Pengajuan belum ditinjau atasan. |
| Semua daftar | Status Ditolak | Buka detail untuk melihat alasan penolakan. |
| Semua daftar | Status Dibatalkan | Pengajuan ini ditarik sebelum ditinjau. |

## 6. Pesan berhasil

| Aksi | Pesan |
|---|---|
| Catat Jam Masuk | Jam masuk tercatat pukul {jam}. |
| Catat Jam Pulang | Jam pulang tercatat pukul {jam}. Durasi kerja {durasi}. |
| Kirim pengajuan cuti | Pengajuan cuti terkirim. Atasan akan meninjau. |
| Kirim pengajuan lembur | Pengajuan lembur terkirim. Atasan akan meninjau. |
| Kirim laporan blocker | Blocker terlaporkan. {nama} sudah diberi tahu. |
| Kirim banding | Banding terkirim. Hasil tinjauan muncul di halaman Banding. |
| Selesaikan pairing | GitHub terhubung sebagai {username}. |
| Putuskan koneksi | Koneksi GitHub diputus. |
| Batalkan pengajuan | Pengajuan dibatalkan. |

## 7. Tombol baru yang dipakai di dokumen ini

Tombol ini belum ada di `copywriting.md` dan perlu ditambahkan ke daftar tombol umum:

| Tombol | Dipakai di |
|---|---|
| Hapus Filter | Hasil pencarian atau filter kosong |
| Masuk ke Akun | Sesi berakhir |
| Kembali ke Beranda | Tidak punya akses, halaman tidak ditemukan |

## 8. Catatan angka dan aturan

Angka berikut adalah usulan awal dan perlu disesuaikan dengan aturan tim:

- Batas karakter: catatan 200, judul blocker 100, alasan cuti dan lembur 10, deskripsi blocker 20, alasan banding 30.
- Ukuran dan format lampiran: PDF, JPG, PNG, maksimal {5 MB}.
- Aturan cuti sakit wajib surat dokter, batas jam lembur per hari, dan batas waktu banding.

Penanda dalam kurung kurawal diganti nilai nyata oleh sistem saat pesan tampil.

## 9. Checklist sebelum diserahkan ke reviewer

- [ ] Setiap form (6) punya pesan error untuk field wajib, format, dan aturan bisnis
- [ ] Setiap halaman daftar punya empty state dengan 1 tombol
- [ ] Semua pesan error berisi cara memperbaiki, bukan hanya "salah"
- [ ] Tidak ada tanda seru, kata `Ups`, atau kode teknis
- [ ] Tidak ada kata dari daftar anti-slop
- [ ] Kontras teks di Figma lolos AA (plugin Contrast, 0 issue)
