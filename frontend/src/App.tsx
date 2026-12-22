import { useEffect, useState } from 'react';
import { Activity, Bot, CheckCircle2, Clock, GitBranch, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/config/brand.config';
import { fetchApiHealth, type HealthResponse } from '@/services/api';
import { HrisSection } from '@/features/hris/HrisSection';

type ConnectionState =
  | { status: 'checking' }
  | { status: 'online'; payload: HealthResponse }
  | { status: 'offline' };

const CORE_PILLARS = [
  {
    code: '04:00',
    title: 'Auto-Dispatch & Briefing',
    detail: 'Task harian dikirim otomatis ke Web, Telegram Bot, dan WhatsApp Bot dengan proteksi cuti/libur.',
    icon: Clock,
  },
  {
    code: '12:00',
    title: 'Zero-Penalty Pull-Ahead',
    detail: 'Selesai lebih awal membuka task hari besok tanpa risiko poin pelanggaran jika belum tuntas hari ini.',
    icon: CheckCircle2,
  },
  {
    code: '17:00',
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

export function App() {
  const [apiState, setApiState] = useState<ConnectionState>({ status: 'checking' });

  useEffect(() => {
    let active = true;

    fetchApiHealth()
      .then((payload) => {
        if (active) setApiState({ status: 'online', payload });
      })
      .catch(() => {
        if (active) setApiState({ status: 'offline' });
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand font-mono text-sm font-semibold text-white">
              CD
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-ink">{BRAND.name}</p>
              <p className="text-xs text-ink-secondary">{BRAND.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-canvas px-3 py-1.5 font-mono text-xs text-ink-secondary">
              <GitBranch className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              main · develop · dev/frontend · dev/backend · dev/ai-agents
            </span>

            {apiState.status === 'online' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-ok-soft px-3 py-1.5 text-xs font-medium text-ok">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                API Online ({apiState.payload.version})
              </span>
            )}
            {apiState.status === 'checking' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-medium text-brand">
                Memeriksa API...
              </span>
            )}
            {apiState.status === 'offline' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-warn-soft px-3 py-1.5 text-xs font-medium text-warn">
                API Lokal Belum Jalan (port 8000)
              </span>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-10 border-b border-border pb-10">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-brand">
            Foundation Ready • React 19 TSX + Laravel 13 API + MySQL
          </p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Workspace Operasional Perusahaan Berbasis Multi-Agent AI
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Struktur frontend dan backend {BRAND.name} sudah terkonfigurasi dengan sistem desain
            anti-slop, strict TypeScript, Laravel Sanctum, dan pembagian 5 branch tim.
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
      </main>
    </div>
  );
}

export default App;
