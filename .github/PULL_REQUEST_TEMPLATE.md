## Ringkasan Perubahan
- **ID Task (Google Sheets):** `contoh: RD-10`
- **Track & Base Branch:** `dev/frontend` / `dev/backend` / `dev/ai-agents`
- **Apa yang dikerjakan:** Jelaskan singkat perubahan pada PR ini.

## Bukti / Screenshot (Wajib untuk Perubahan UI)
- Lampirkan screenshot desktop / mobile hasil build lokal.

## Checklist SOP & Definition of Done (README §7.12–7.14)
- [ ] Branch dibuat dari branch track terbaru (`dev/frontend`, `dev/backend`, atau `dev/ai-agents`), maksimal 50 file per PR
- [ ] Mematuhi SOP di `AGENTS.md` & `README.md` §7 (Frontend: Feature-Based + TanStack Query + RHF/Zod + `index.ts` barrel; Backend: FormRequest → Controller `try/catch` → Service → Repository → Resource → `ResponseHelper` + PHPDoc)
- [ ] Tidak ada file `.env`, API key, kredensial, `console.log`, `dd()`, `as any`, atau kode mati (*dead code*)
- [ ] `npm run build` & `npm run lint` (Frontend) lulus tanpa error/warning
- [ ] `php artisan test` (Backend) lulus jika ada perubahan di `backend/`
- [ ] Loading, Empty, Error, dan Success state tersedia serta UI responsif sudah dites
- [ ] Dokumentasi diperbarui (`docs/pages/*.md` 12 bagian bila menambah/mengubah halaman/fitur/API)
- [ ] Status task di Google Sheets sudah diubah menjadi `Review` & beri label `ready to check`
