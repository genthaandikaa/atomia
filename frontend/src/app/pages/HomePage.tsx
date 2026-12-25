import { Bot, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { HrisSection } from '@/features/hris';
import { BRAND } from '@/shared/config/brand.config';

const CORE_PILLARS = [
  {
    code: BRAND.dispatchTime,
    title: 'Auto-Dispatch & Briefing',
    detail: 'Task harian dikirim otomatis ke Web, Telegram Bot, dan WhatsApp Bot dengan proteksi cuti/libur.',
    icon: Clock,
  },
  {
    code: '12:00 WIB',
    title: 'Zero-Penalty Pull-Ahead',
    detail: 'Selesai lebih awal membuka task hari besok tanpa risiko poin pelanggaran jika belum tuntas hari ini.',
    icon: CheckCircle2,
  },
  {
    code: BRAND.reportDeadline,
    title: 'Human-in-the-Loop Audit',
    detail: 'Auditor Agent memeriksa bukti & diff GitHub/GitLab, lalu HRD memegang keputusan akhir approval dan poin.',
    icon: ShieldCheck,
  },
  {
    code: '6 Agents',
    title: '9Router Multi-LLM & Git Sync',
    detail: 'Routing model per spesialis agen dengan fallback otomatis, Issue sync, dan webhook PR terverifikasi.',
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
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-brand">
          SOP Architecture Ready • React 19 TSX + TanStack Query + RHF/Zod + Laravel 13 API
        </p>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Workspace Operasional Perusahaan Berbasis Multi-Agent AI
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Struktur frontend dan backend {BRAND.name} sudah terstandarisasi penuh sesuai SOP tim:
          Feature-Based React, Service-Repository Laravel, strict TypeScript, dan sistem desain anti-slop.
        </p>
      </section>

      <section aria-labelledby="pillars-heading">
        <h2 id="pillars-heading" className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
          Siklus Kerja Inti Sistem
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {CORE_PILLARS.map((pillar) => {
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
