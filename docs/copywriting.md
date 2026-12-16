# Copywriting Atomia: Label Menu, Judul Halaman, dan Tombol (JN-02)

Versi: 1.0 · Penyusun: Juna · Reviewer: Gentha

## 1. Aturan penulisan

1. Semua teks berbahasa Indonesia, ringkas, dan menjelaskan apa yang terjadi.
2. Tombol memakai pola **kata kerja + objek** (`Ajukan Cuti`, bukan `Submit`).
3. Menu memakai kata benda 1-2 kata.
4. Judul halaman menjawab "ini halaman apa", tanpa slogan.
5. Satu istilah dipakai untuk satu hal di seluruh aplikasi (selalu `Pengajuan`, jangan campur dengan `Permintaan`).
6. Dilarang memakai kata pada daftar anti-slop di bagian 8.

Pengecualian yang diizinkan (tanpa objek): `Tutup`, `Kembali`.

## 2. Menu sidebar

| Grup | Menu | Keterangan |
|---|---|---|
| (tanpa grup) | Beranda | Ringkasan hari ini |
| Kehadiran | Absensi | Catat jam masuk dan pulang |
| Kehadiran | Cuti | Pengajuan dan sisa cuti |
| Kehadiran | Lembur | Pengajuan jam lembur |
| Tata Kelola | Blocker | Laporan hambatan kerja |
| Tata Kelola | Banding | Banding atas hasil penilaian |
| Tata Kelola | Pairing | Hubungkan bot dengan akun GitHub |
| (bawah) | Pengaturan | Profil dan preferensi |

## 3. Judul dan subjudul halaman

| Halaman | Judul | Subjudul |
|---|---|---|
| Beranda | Ringkasan Hari Ini | Lihat tugas, kehadiran, dan pengajuanmu hari ini. |
| Absensi | Absensi Hari Ini | Catat jam masuk dan jam pulang. |
| Riwayat absensi | Riwayat Absensi | Lihat catatan kehadiran per tanggal. |
| Cuti | Pengajuan Cuti | Lihat sisa cuti dan status pengajuanmu. |
| Lembur | Pengajuan Lembur | Ajukan jam lembur untuk disetujui atasan. |
| Blocker | Laporan Blocker | Laporkan hambatan yang menahan pekerjaanmu. |
| Banding | Banding Penilaian | Ajukan banding atas hasil penilaian. |
| Pairing | Pairing Bot dan GitHub | Hubungkan akun GitHub agar bot bisa memantau repositori. |
| Pengaturan | Pengaturan | Atur profil dan preferensi akunmu. |

## 4. Judul modal

| Modal | Judul |
|---|---|
| Absensi | Catat Absensi |
| Cuti | Ajukan Cuti |
| Lembur | Ajukan Lembur |
| Blocker | Laporkan Blocker |
| Banding | Ajukan Banding |
| Pairing | Hubungkan Bot dan GitHub |

## 5. Tombol

### Umum
| Fungsi | Label |
|---|---|
| Kirim form | Kirim Pengajuan |
| Simpan perubahan | Simpan Perubahan |
| Batalkan form | Batalkan Pengajuan |
| Hapus data | Hapus Pengajuan |
| Tutup modal | Tutup |
| Mundur langkah | Kembali |
| Muat ulang saat gagal | Muat Ulang Data |
| Keluar akun | Keluar dari Akun |

### Per halaman
| Halaman | Tombol |
|---|---|
| Absensi | Catat Jam Masuk · Catat Jam Pulang · Lihat Riwayat Absensi |
| Cuti | Ajukan Cuti · Lihat Sisa Cuti · Batalkan Pengajuan |
| Lembur | Ajukan Lembur · Batalkan Pengajuan |
| Blocker | Laporkan Blocker · Kirim Laporan · Lihat Detail Blocker · Tandai Blocker Selesai |
| Banding | Ajukan Banding · Kirim Banding · Lihat Detail Banding · Tarik Banding |
| Pairing | Hubungkan Akun GitHub · Lanjut ke Pilih Repositori · Lanjut ke Konfirmasi · Selesaikan Pairing · Putuskan Koneksi |

## 6. Label status

| Konteks | Label |
|---|---|
| Pengajuan baru dikirim | Menunggu Tinjauan |
| Pengajuan diterima | Disetujui |
| Pengajuan tidak diterima | Ditolak |
| Pengajuan ditarik pengguna | Dibatalkan |
| Blocker masih terbuka | Aktif |
| Blocker beres | Selesai |
| GitHub tersambung | Terhubung |
| GitHub belum tersambung | Belum Terhubung |

## 7. Teks halaman landing yang sudah ada (perbaikan)

| Lokasi | Teks sekarang | Teks baru |
|---|---|---|
| Judul utama (h1) | Workspace Operasional Perusahaan Berbasis Multi-Agent AI | Ruang Kerja Operasional Tim |
| Judul bagian (h2) | Siklus Kerja Inti Sistem | Alur Kerja Harian |
| Judul kartu 1 | Auto-Dispatch & Briefing | Pembagian Tugas dan Briefing |
| Judul kartu 2 | Zero-Penalty Pull-Ahead | Ambil Tugas Lebih Awal |
| Judul kartu 3 | Human-in-the-Loop Audit | Pemeriksaan oleh Reviewer |
| Judul kartu 4 | 9Router Multi-LLM & Git Sync | Pilihan Model dan Sinkron Git |
| Tautan aksesibilitas | Lewati ke konten utama | Lewati ke Konten Utama |

Deskripsi di bawah tiap kartu mengikuti judul baru di atas dan ditulis ulang
dengan aturan yang sama (kalimat pendek, menyebut hasil nyata, tanpa jargon).

## 8. Daftar anti-slop (tidak boleh muncul)

- Jargon umum: seamless, revolusioner, inovatif, canggih, cerdas, terdepan, next-gen, game-changer, sinergi, ekosistem, transformasi digital, tanpa batas, end-to-end
- Klaim kosong: optimalkan, tingkatkan produktivitas, maksimalkan, powered by AI, berbasis AI
- Istilah Inggris yang punya padanan: submit, cancel, OK, dashboard (pakai `Beranda`), request (pakai `Pengajuan`)
- Istilah teknis internal di UI pengguna: multi-agent, auto-dispatch, human-in-the-loop, zero-penalty, pull-ahead, multi-LLM

## 9. Checklist sebelum diserahkan ke reviewer

- [ ] Semua tombol berpola kata kerja + objek (kecuali Tutup dan Kembali)
- [ ] Tidak ada kata dari daftar bagian 8
- [ ] Satu istilah dipakai konsisten (Pengajuan, Blocker, Banding, Pairing)
- [ ] Judul halaman tidak lebih dari 4 kata
- [ ] Label menu tidak lebih dari 2 kata
