import { Bot, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { HrisSection } from '@/features/hris';
import { BRAND } from '@/shared/config/brand.config';

const WORKFLOW_ITEMS = [
  {
    code: BRAND.dispatchTime,
    title: 'Pembagian Tugas dan Briefing',
    detail: 'Task harian dikirim otomatis ke Web, Bot Telegram, dan Bot WhatsApp dengan proteksi cuti dan hari libur.',
    icon: Clock,
  },
  {
    code: '12:00 WIB',
    title: 'Ambil Tugas Lebih Awal',
    detail: 'Tugas hari berikutnya terbuka jika pekerjaan hari ini selesai lebih cepat tanpa risiko poin pelanggaran.',
    icon: CheckCircle2,
  },
  {
    code: BRAND.reportDeadline,
    title: 'Pemeriksaan oleh Reviewer',
    detail: 'Bukti laporan dan diff GitHub/GitLab diperiksa terhadap kriteria tugas, lalu HRD menentukan persetujuan akhir.',
    icon: ShieldCheck,
  },
  {
    code: '6 Agen',
    title: 'Pilihan Model dan Sinkron Git',
    detail: 'Pengaturan model per agen dengan fallback otomatis, sinkronisasi issue, dan webhook pull request terverifikasi.',
    icon: Bot,
  },
] as const;

export function HomePage() {
  return (
    <>
      <title>{`${BRAND.name} — ${BRAND.tagline}`}</title>
      <meta
        name="description"
        content="Platform manajemen operasional perusahaan berbasis Multi-Agent AI dengan Auto-Dispatch 04:00, Zero-Penalty Pull-Ahead, dan Human-in-the-Loop HRD."
      />
      <meta property="og:title" content={`${BRAND.name} — ${BRAND.tagline}`} />
      <meta
        property="og:description"
        content="Auto-Dispatch 04:00 WIB, Zero-Penalty Pull-Ahead, Audit Bukti AI 9Router, dan Human-in-the-Loop HRD."
      />

      <section className="mb-10 border-b border-border pb-10">
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Ruang Kerja Operasional Tim
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Lihat ringkasan tugas harian, absensi, dan pengajuan tim {BRAND.name} dalam satu tempat.
        </p>
      </section>

      <section aria-labelledby="pillars-heading">
        <h2 id="pillars-heading" className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
          Alur Kerja Harian
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {WORKFLOW_ITEMS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="rounded-[10px] border border-border bg-surface p-6 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                    {pillar.code}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{pillar.detail}</p>
              </article>
            );
          })}
        </div>
      </section>

      <HrisSection />
    </>
  );
}
