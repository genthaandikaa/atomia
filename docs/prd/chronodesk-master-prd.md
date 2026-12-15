---
title: ChronoDesk — Enterprise Autonomous Workforce OS (Master PRD v2.1)
status: ready-for-build
author: ChronoDesk Team
created: 2026-12-15
updated: 2026-12-15
stack: React 19 (TSX + Vite + Tailwind v4) + Laravel 12 API (PHP 8.4) + MySQL InnoDB (phpMyAdmin, 51 Domain Tables) + 9Router Multi-LLM (6 Agents) + Native Omnichannel Bot (Telegram/WhatsApp) & GitHub/GitLab Sync
---

# ChronoDesk — Master Product Requirements Document (PRD v2.1 Enterprise)

> **Single Source of Truth:** Dokumen ini menyatukan seluruh spesifikasi produk, 4 flowchart standar industri (Fase 1–9), arsitektur sistem, 6 AI Agent (**9Router**), modul **Omnichannel Bot (Telegram, WhatsApp, Email)**, sinkronisasi **GitHub / GitLab Issues & PR**, skema **51 tabel MySQL (phpMyAdmin)**, kontrak REST API, sistem desain UI/UX Anti-Slop, matriks *edge-case*, dan roadmap implementasi ChronoDesk.
> **Catatan Brand:** `ChronoDesk` adalah nama *dummy* sementara yang dikelola terpusat di `brand.config.ts` dan `.env` agar mudah diganti ke nama final lomba kapan saja.

---

## 1. Executive Summary

**ChronoDesk** adalah **Enterprise Autonomous Workforce & HR Operations OS** berbasis **Multi-Agent AI (9Router)** yang terintegrasi langsung dengan ekosistem kerja nyata perusahaan (**GitHub / GitLab**, **Bot Telegram**, **Bot WhatsApp**, dan **Email**). Sistem ini menyelesaikan akar keterlambatan proyek — PM yang telat mendistribusikan tugas harian, laporan sore yang subjektif, *idle time* karyawan yang selesai lebih awal, hingga lemahnya tata kelola disiplin dan *burnout* — melalui otomatisasi siklus kerja dari pukul **04:00 pagi** hingga evaluasi sore.

ChronoDesk memadukan **HRIS lengkap berstandar perusahaan** (multi-cabang, shift kerja, kalender libur, saldo & pengajuan cuti, lembur, matriks skill, RBAC granular, SP1–SP3) dengan **6 Spesialis AI Agent** yang memiliki *prompt versioning* dan *long-term memory*, **Zero-Penalty Pull-Ahead Engine**, **Human-in-the-Loop Governance** di tangan HRD/Atasan, distribusi task otomatis ke **GitHub/GitLab Issues** (untuk tim teknis) maupun **Bot Telegram/WhatsApp** (untuk seluruh karyawan), serta verifikasi bukti kerja objektif langsung dari commit/PR dan lampiran laporan.

---

## 2. Problem Statement

1. **PM Assignment Bottleneck:** Karyawan siap kerja pagi hari, tetapi sering menunggu berjam-jam karena PM telat memecah target bulanan menjadi tugas harian yang terukur.
2. **Task Terpisah dari Kanal Kerja Sehari-hari:** Penugasan yang hanya diam di satu web sering terlambat dibaca; tim *engineering* bekerja di **GitHub/GitLab**, sementara tim operasional/bisnis lebih responsif di **Telegram/WhatsApp**.
3. **Laporan Harian Subjektif & Tanpa Bukti Nyata:** Laporan akhir hari sering formalitas tanpa *Acceptance Criteria* dan tanpa verifikasi commit kode/PR atau bukti deliverable nyata.
4. **Zero-Incentive untuk Pekerja Cepat:** Pekerja yang selesai pukul 12:00 siang sering menganggur atau ragu mengambil tugas besok karena takut kena penalti jika belum tuntas di hari yang sama.
5. **Risiko Ketidakadilan "Full-AI Judge":** Menyerahkan poin pelanggaran 100% ke AI tanpa pengawasan HRD dan tanpa membaca data HRIS (cuti, sakit, hari libur, shift, blocker) tidak adil dan tidak layak untuk perusahaan nyata.

---

## 3. Goals & Measurable Success Metrics (KPI)

| # | Goal | Target Terukur | Mekanisme Pengukuran |
|---|---|---|---|
| G-1 | Menghilangkan keterlambatan distribusi task oleh PM | **100%** karyawan aktif (non-cuti, non-libur, sesuai shift) menerima task harian ≤ pukul **04:05 WIB** di Web, Telegram/WA Bot, & GitHub/GitLab | `ai_agent_logs` & `integration_webhook_logs` |
| G-2 | Audit laporan sore berbasis bukti & *Acceptance Criteria* | Evaluasi AI selesai **< 15 detik/laporan** dengan pemetaan tiap kriteria (`task_acceptance_criteria`), diff GitHub/GitLab, & *Confidence Score* | `ai_agent_logs.latency_ms` & `daily_reports.ai_audited_at` |
| G-3 | Akselerasi produktivitas bebas risiko (*Pull-Ahead*) | Penyelesaian task wajib < pukul 15:00 otomatis membuka task besok dalam **< 5 detik** dengan **0 poin pelanggaran** jika belum tuntas hari itu | State invariant pada `tasks` & evaluasi 17:00 |
| G-4 | Tata kelola adil (*Human-in-the-Loop*) | **100%** poin pelanggaran, penerbitan SP1–SP3, dan resolusi banding wajib melalui konfirmasi/override HRD/Atasan | `hrd_approvals`, `point_ledgers`, `warning_letters`, `security_audit_logs` |
| G-5 | Pengiriman Omnichannel & Sinkronisasi Git Andal | **≥ 99%** delivery Telegram/WA Bot & sync Issue/PR GitHub/GitLab tercatat dengan mekanisme retry & 1-klik replay | `integration_webhook_logs` & `external_task_links` |
| G-6 | Kesiapan presentasi & penjurian lomba | Seluruh siklus (04:00 Dispatch → Sync GitHub/Telegram → 12:00 Pull-Ahead → 17:00 Audit → HRD Override) dapat didemokan utuh dalam **≤ 3 menit** | Demo Time-Travel Simulator |

---

## 4. User Personas & Granular RBAC

ChronoDesk menerapkan **Granular RBAC** (`roles`, `permissions`, `role_permissions`) dengan 5 peran bawaan yang dapat dikustomisasi Super Admin:

| Role | Fokus Operasional | Kewenangan Kunci |
|---|---|---|
| **Super Admin** | Infrastruktur perusahaan, keamanan, AI & integrasi kanal | Kelola cabang/departemen/jabatan, RBAC Matrix, **9Router Multi-LLM Center**, **Prompt Versioning**, **Omnichannel Bot & GitHub/GitLab Hub**, Security Audit Log, Demo Simulator |
| **HRD / Manager** | SDM, absensi, cuti, disiplin, approval akhir, SP, KPI | **Human-in-the-Loop Approval Queue**, atur `violation_rules`, approval cuti/lembur, kelola **Banding (Dispute)**, terbitkan **SP1–SP3**, lihat & export KPI bulanan |
| **Department Head** | Pengawasan lintas proyek & kesehatan divisi | Review *burnout alert*, setujui *workload rebalancing* antar tim di divisinya, pantau performa cabang/divisi |
| **Project Manager (PM)** | Perencanaan proyek 30 hari, Git sync, dependensi & eksekusi | Buat proyek & milestone, jalankan **AI 30-Day WBS Generator**, aktifkan **Auto-Sync ke GitHub/GitLab Issues**, atur dependensi task, review blocker, terapkan rekomendasi rebalancing |
| **Employee** | Eksekusi task harian & pengembangan diri | Hubungkan akun Telegram/WA & GitHub/GitLab, absensi check-in/out, ajukan cuti/lembur, kerjakan task hari ini & **Pull-Ahead**, submit laporan + multi-bukti, lapor blocker/banding, pantau streak/badge/KPI pribadi |

---

## 5. Comprehensive Enterprise Modules (7 Pilar, 51 Tabel)

### Pilar 1 — Enterprise Organization, Multi-Branch & Granular Security (9 Tabel)
* **FR-1.1 (Multi-Branch & Company Policy):** Pengaturan `companies` dan `branches` (zona waktu, geofence absensi, jam dispatch `04:00`, cutoff pull-ahead `15:00`, deadline laporan `17:00`).
* **FR-1.2 (Hirarki Departemen & Jabatan):** Departemen bertingkat (`parent_id`) dan master `positions` (*grade level* & standar jam kerja harian).
* **FR-1.3 (Granular RBAC Matrix):** `roles`, `permissions`, `role_permissions` untuk kontrol izin detail per fitur.
* **FR-1.4 (Immutable Security Audit Log):** `security_audit_logs` mencatat setiap aksi sensitif (login, ubah role, override HRD, terbitkan SP, ubah config 9Router/Bot/GitHub, IP, before/after JSON).

---

### Pilar 2 — Full HRIS: Shift, Attendance, Holiday, Leave & Overtime (AI-Aware) (8 Tabel)
* **FR-2.1 (Shift-Aware AI Scheduling):** `work_shifts` & `employee_shift_assignments` — waktu dispatch dan deadline AI otomatis mengikuti shift aktif karyawan.
* **FR-2.2 (Kalender Hari Libur Perusahaan):** `company_holidays` — Scheduler 04:00 otomatis melewati hari libur tanpa penalti.
* **FR-2.3 (Absensi Harian & Verifikasi):** `attendances` mencatat check-in/out (bisa lewat Web maupun perintah cepat `/checkin` Bot Telegram/WA!), mode (`office`/`remote`/`field`), koordinat opsional, dan keterlambatan.
* **FR-2.4 (Kuota Cuti & Pengajuan AI-Aware):** `leave_types`, `leave_balances`, `leave_requests`. Ketika cuti/sakit berstatus `approved`, Scheduler 04:00 **otomatis melewati karyawan tersebut**, menjamin **0 penalti**, dan **menggeser jadwal task 30 hari berikutnya** + memberi tahu PM.
* **FR-2.5 (Manajemen Lembur — Burnout Signal):** `overtime_requests` menjadi sinyal masukan bagi **Analyst Agent** untuk deteksi *burnout*.

---

### Pilar 3 — Skill Matrix, Project Portfolio, Milestones & 30-Day AI WBS Engine (9 Tabel)
* **FR-3.1 (Employee Skill Matrix):** `skills` & `user_skills` (level 1–5) menjadi acuan **Planner Agent** dan **Analyst Agent** dalam pembagian & pemindahan task.
* **FR-3.2 (Project, Members & Weekly Milestones):** `projects`, `project_members` (termasuk konfigurasi target repo GitHub/GitLab per proyek!), dan `project_milestones` (Minggu 1–4).
* **FR-3.3 (AI Smart 30-Day WBS Generator — Planner Agent):**
  * PM memasukkan brief proyek 1 bulan + opsi `skip_weekends` + opsi `sync_to_git_provider` (`none`, `github`, `gitlab`).
  * **Planner Agent** (via 9Router) memecah proyek menjadi 30 micro-task harian berbeda, lengkap dengan baris ternormalisasi `task_acceptance_criteria` (bobot % & `is_mandatory`) serta `task_dependencies`.
  * Setelah PM menekan **Publish Schedule**, untuk proyek teknis yang terhubung repo, sistem otomatis membuat **GitHub Issues / GitLab Issues** lengkap dengan Milestone, Label prioritas, checklist *Acceptance Criteria*, dan Assignee akun GitHub/GitLab karyawan (tersimpan di `external_task_links`).
* **FR-3.4 (04:00 AM Autonomous Dispatcher — Multi-Channel):**
  * Laravel Scheduler (`04:00 WIB`, idempoten + `withoutOverlapping`) mempromosikan task *Pull-Ahead* kemarin yang berlanjut atau mengaktifkan task terjadwal hari ini.
  * **Messenger Agent** menyusun *AI Morning Briefing* personal dan mengirimkannya serentak ke:
    1. **Web Dashboard & In-App Inbox**
    2. **Bot Telegram** (pesan terformat + tombol cepat *Lihat Kriteria / Lapor Blocker*)
    3. **Bot WhatsApp** (jika diaktifkan pada preferensi karyawan)
    4. **Email (SMTP)** + link langsung ke **GitHub/GitLab Issue** untuk task teknis!
* **FR-3.5 (Zero-Penalty Pull-Ahead Engine):**
  * Karyawan selesai lebih awal (< pukul 15:00, contoh pukul 12:00) → kirim laporan + bukti → lulus audit **Auditor Agent** → sistem langsung membuka task hari berikutnya (`day_sequence + 1`) berstatus `pull_ahead_active` (`is_pull_ahead = true`), membuat/membuka Issue GitHub/GitLab terkait, dan mengirim ucapan apresiasi via **Bot Telegram/WA & Web**.
  * **Zero-Penalty Invariant:** Pada evaluasi pukul 17:00 WIB, jika task `pull_ahead_active` belum selesai, sistem **menjamin 0 poin pelanggaran** dan menyimpan progres untuk dilanjutkan besok sebagai task utama.

---

### Pilar 4 — Evidence Vault, GitHub/GitLab Auto-Proof, AI Audit & Human-in-the-Loop (5 Tabel)
* **FR-4.1 (Laporan Harian & Multi-Evidence Vault):**
  * Karyawan mengirim `daily_reports` (lewat Web atau ringkas lewat Bot Telegram/WA) + ceklis `task_acceptance_criteria` + multi-lampiran `report_evidences` (PR/MR, Commit URL, Figma, Docs, Screenshot ≤ 5 MB).
  * **Auto-Evidence dari GitHub/GitLab Webhook:** Ketika karyawan melakukan *push commit* atau membuka **Pull Request (GitHub)** / **Merge Request (GitLab)** yang menyebut kode task (mis. `[CD-104]` atau `#issue`), webhook inbound Laravel otomatis menangkap daftar file berubah, jumlah baris diff, status CI, dan URL PR/MR lalu melampirkannya ke `report_evidences`!
* **FR-4.2 (Evidence-Based Verification — Auditor Agent):**
  * **Auditor Agent** memverifikasi bukti (termasuk ringkasan diff PR/MR GitHub/GitLab nyata!) terhadap setiap baris `task_acceptance_criteria` (`met`/`partial`/`missing`), menghasilkan `ai_confidence_score` (0–100) & rekomendasi aksi (`approve`, `request_revision`, `issue_violation`).
* **FR-4.3 (Human-in-the-Loop HRD Approval Queue):**
  * Semua rekomendasi pelanggaran & evaluasi final masuk ke `hrd_approvals`. HRD/Atasan melakukan **Approve**, **Override keputusan/poin**, atau **Minta Revisi**.
  * Setelah diputuskan HRD, **Messenger Agent** menyampaikan keputusan resmi tersebut ke karyawan melalui **In-App Inbox + Bot Telegram / Bot WhatsApp / Email**.
* **FR-4.4 (Mid-Day Blocker Escalation):** Karyawan bisa melapor *blocker* dari Web maupun perintah `/blocker` di Bot Telegram/WA → menandai `task_blockers`, mengirim alert instan ke PM & HRD, dan melindungi dari penalti sore.
* **FR-4.5 (Fairness Dispute / Banding — Dispute Mediator Agent):** Karyawan mengajukan banding dalam 48 jam (`violation_disputes`). **Dispute Mediator Agent** menyusun kronologi objektif (absensi, commit Git, blocker, laporan) untuk keputusan final HRD (pertahankan atau *revoke* poin).

---

### Pilar 5 — Discipline (SP1–SP3), Balanced Points, Badges & KPI Snapshots (6 Tabel)
* **FR-5.1 (Configurable Violation Rules):** HRD mengatur aturan & bobot pelanggaran di `violation_rules`.
* **FR-5.2 (Immutable Point Ledger):** `point_ledgers` mencatat seluruh poin positif (`achievement`) & negatif (`violation`/`dispute_revocation`) beserta saldo berjalan per bulan.
* **FR-5.3 (Warning Letters SP1–SP3 — SP Drafter Agent):** Ambang bulanan `0–15 Aman`, `16–30 Notice`, `31–50 SP1`, `51–75 SP2`, `> 75 SP3`. **SP Drafter Agent** membuat draf formal (`warning_letters`), HRD meninjau & menerbitkan, lalu dikirim via Web + Email + notifikasi privat Bot Telegram/WA hingga karyawan melakukan *Acknowledge*.
* **FR-5.4 (Gamification & Positive Recognition):** `badges`, `user_badges`, dan **Positive Leaderboard** (poin pelanggaran & SP 100% privat).
* **FR-5.5 (Monthly KPI Snapshots & Executive Export):** `monthly_kpi_snapshots` (On-Time 40%, AI Quality 30%, Pull-Ahead & Streak 20%, Attendance 10%, dikurangi penalti terkonfirmasi) + Export CSV/PDF.

---

### Pilar 6 — 9Router Multi-LLM Hub, Prompt Versioning, Memory & Burnout AI (6 Tabel)
* **FR-6.1 (Multi-Provider & 9Router Management):** `ai_providers` menyimpan endpoint OpenAI-compatible **9Router**, status koneksi, dan sinkronisasi katalog model (`GET /v1/models`).
* **FR-6.2 (6 Specialized AI Agents Routing):** `ai_agent_configs` memetakan Primary Model + Fallback Model + Temperature + Timeout untuk 6 agen:
  1. **`planner`** — Breakdown 30 hari + Criteria + Dependencies + Issue Payload
  2. **`auditor`** — Audit bukti laporan & GitHub/GitLab diff per kriteria
  3. **`messenger`** — Briefing 04:00 & penyampaian keputusan HRD ke Web/Telegram/WA/Email
  4. **`analyst`** — Deteksi burnout & saran rebalancing beban kerja berbasis skill
  5. **`mediator`** — Ringkasan kronologi kasus banding (*Dispute*)
  6. **`sp_drafter`** — Penyusun draf surat pembinaan / SP1–SP3 formal
* **FR-6.3 (Prompt Versioning & Long-Term Memory):** `ai_prompt_templates` (versioning & rollback) + `ai_agent_memories` (konteks kerja jangka panjang per karyawan/proyek) + `ai_agent_logs` (telemetry latency/token/biaya/fallback) + `workload_recommendations`.

---

### Pilar 7 — Omnichannel Bot Hub (Telegram/WhatsApp), GitHub/GitLab Sync & Comms (8 Tabel)
* **FR-7.1 (Native Integration Channel Manager):** `integration_channels` mengelola konfigurasi konektor aktif per perusahaan:
  * **Telegram Bot API** (Token di `.env`, webhook secret token, perintah interaktif: `/start <kode_pairing>`, `/today`, `/checkin`, `/checkout`, `/blocker`, `/status`)
  * **WhatsApp Bot Gateway** (Mendukung Cloud API resmi Meta maupun gateway self-hosted/HTTP seperti WAHA/Fonnte via adapter tunggal di Laravel!)
  * **GitHub Connector** (Personal Access Token / GitHub App + HMAC `X-Hub-Signature-256` webhook untuk Issue Sync & PR/Commit auto-evidence)
  * **GitLab Connector** (Project/Group Access Token + `X-Gitlab-Token` webhook untuk Issue Sync & Merge Request/Commit auto-evidence)
  * **SMTP Mail / Slack Webhook** (opsi kanal perusahaan tambahan)
* **FR-7.2 (Employee Channel Pairing):** `user_channel_identities` menghubungkan setiap karyawan ke `telegram_chat_id`, `whatsapp_number`, `github_username`, dan `gitlab_username` dengan verifikasi pairing code 6 digit.
* **FR-7.3 (Bi-Directional Git Issue & PR Mapping):** `external_task_links` menyimpan pemetaan antara `tasks.id` ChronoDesk dengan `repo_full_name`, `external_issue_number`, `external_issue_url`, `linked_pr_url`, `last_commit_sha`, dan `sync_status`.
* **FR-7.4 (Webhook & Bot Delivery Inspector):** `integration_webhook_logs` mencatat setiap pesan keluar/masuk (Telegram, WA, GitHub, GitLab) lengkap dengan status HTTP, payload JSON, latency, dan tombol **1-Klik Retry/Replay**.
* **FR-7.5 (Notifications, Preferences & Announcements):** `notifications`, `notification_preferences`, `announcements`, dan `announcement_reads`.
* **FR-7.6 (Demo Time-Travel Simulator):** Panel khusus presentasi lomba untuk memicu `04:00 Dispatch (Web + Bot + Git)`, `12:00 Early Finish & Pull-Ahead`, `17:00 Audit & Escalation`, `Simulasi Webhook GitHub PR`, `Burnout Scan`, dan `Reset Demo`.

---

## 6. Master System Flowcharts (Standar Industri — Fase 1 s.d. 9)

### Flowchart 01 — Perencanaan 30 Hari, Sync GitHub/GitLab & Auto-Dispatch 04:00 WIB

```mermaid
flowchart LR
    startAuth(["Login & Verifikasi RBAC"])

    subgraph setupPhase ["1. Setup Proyek 30 Hari & Channel Sync"]
        createProj[/"PM Buat Proyek 1 Bulan"/]
        assignTeam["Pilih Karyawan, Skill & Repo Git"]
        plannerAi[["Planner Agent (9Router)"]]
        genTasks["Generate 30 Task + Criteria"]
        pmReview{"PM Setuju?"}
        publishPlan["Publish Jadwal & Milestones"]
        gitSync{"Proyek Terhubung GitHub/GitLab?"}
        createIssues["Auto-Create GitHub / GitLab Issues"]
    end

    subgraph dispatchPhase ["2. Auto-Dispatch 04:00 WIB (Omnichannel)"]
        cronStart(("Scheduler 04:00 WIB"))
        checkOff{"Libur atau Cuti?"}
        skipShift["Skip & Geser Jadwal (+1 Hari)"]
        checkPull{"Ada Pull-Ahead Kemarin?"}
        promotePull["Promosi Jadi Task Utama"]
        activateToday["Aktifkan Task Terjadwal"]
        sendBrief[["Messenger Agent: Morning Briefing"]]
        fanOut(["Kirim ke Web, Telegram Bot, WA Bot & Issue Link"])
    end

    startAuth --> createProj
    createProj --> assignTeam
    assignTeam --> plannerAi
    plannerAi --> genTasks
    genTasks --> pmReview
    pmReview -->|"Edit"| createProj
    pmReview ==>|"Publish"| publishPlan

    publishPlan --> gitSync
    gitSync -->|"Ya"| createIssues
    gitSync -->|"Tidak"| cronStart
    createIssues ==> cronStart

    cronStart --> checkOff
    checkOff -->|"Ya"| skipShift
    checkOff -->|"Tidak"| checkPull
    checkPull -->|"Ya"| promotePull
    checkPull -->|"Tidak"| activateToday
    promotePull --> sendBrief
    activateToday --> sendBrief
    sendBrief ==> fanOut
```

### Flowchart 02 — Eksekusi Harian, GitHub/GitLab Auto-Proof, Pull-Ahead & Audit 17:00 WIB

```mermaid
flowchart LR
    startDay(["Check-In (Web / Bot Telegram / WA)"])

    subgraph workPhase ["3. Eksekusi Harian & Blocker"]
        openTask["Kerjakan Task (Web / GitHub / GitLab)"]
        blockerCheck{"Terhambat Blocker?"}
        logBlocker["Lapor Blocker (Web / Bot)"]
        alertPm["Alert PM via Bot & Proteksi Penalti"]
        gitWebhook["Webhook Commit / PR GitHub-GitLab"]
        submitRep[/"Kirim Laporan + Multi-Bukti"/]
    end

    subgraph auditPhase ["4. Audit AI & Zero-Penalty Pull-Ahead"]
        auditorAi[["Auditor Agent (9Router)"]]
        scoreCalc["Evaluasi Criteria & Diff PR + Confidence"]
        earlyPass{"Selesai < 15:00 & Lulus?"}
        unlockNext["Unlock Task Besok (Pull-Ahead) + Info Bot"]
        sendHrdQueue(["Kirim ke HRD Approval Queue"])
    end

    subgraph eodPhase ["5. Evaluasi Deadline 17:00 WIB"]
        cronEod(("Scheduler 17:00 WIB"))
        isPull{"Task Berstatus Pull-Ahead?"}
        safeNextDay(["Aman 0 Penalti, Lanjut Besok"])
        isMissed{"Task Wajib Belum Lapor?"}
        escalateHrd["Eskalasi Pelanggaran ke HRD"]
    end

    startDay --> openTask
    openTask --> blockerCheck
    blockerCheck -->|"Ya"| logBlocker
    logBlocker --> alertPm
    alertPm -.-> sendHrdQueue
    blockerCheck -->|"Tidak"| submitRep
    openTask -.->|"Push Commit / PR"| gitWebhook
    gitWebhook -.->|"Auto-Lampiran Bukti"| submitRep

    submitRep --> auditorAi
    auditorAi --> scoreCalc
    scoreCalc --> earlyPass
    earlyPass ==>|"Ya"| unlockNext
    earlyPass -->|"Tidak"| sendHrdQueue

    unlockNext -.->|"Cek Sore"| cronEod
    openTask -.->|"Belum Submit"| cronEod
    cronEod --> isPull
    isPull ==>|"Ya"| safeNextDay
    isPull -->|"Tidak"| isMissed
    isMissed -->|"Ya"| escalateHrd
    escalateHrd --> sendHrdQueue
    isMissed -->|"Tidak"| safeNextDay
```

### Flowchart 03 — Human-in-the-Loop HRD, Disiplin SP1–SP3, Banding & KPI/Rebalancing

```mermaid
flowchart LR
    hrdStart(["HRD Buka Approval Queue"])

    subgraph govPhase ["6. Human-in-the-Loop HRD Review"]
        inspectAudit["Tinjau Bukti, PR Diff & Skor AI"]
        hrdChoice{"Keputusan HRD?"}
        askRev["Minta Revisi Karyawan"]
        overrideDec["Override Keputusan & Poin"]
        approveDec["Setujui Rekomendasi AI"]
    end

    subgraph spPhase ["7. Point Ledger & Disiplin SP1-SP3"]
        saveLedger[("Simpan Point Ledger & Audit Log")]
        checkSp{"Poin > Ambang SP?"}
        draftSp[["SP Drafter Agent (9Router)"]]
        issueSp["HRD Review & Terbitkan SP"]
        empSignSp["Karyawan Acknowledge SP"]
    end

    subgraph disputePhase ["8. Penyampaian Omnichannel & Banding"]
        msgAgent[["Messenger Agent (Web, Telegram, WA, Email)"]]
        wantAppeal{"Ajukan Banding?"}
        fileAppeal[/"Kirim Banding (< 48 Jam)"/]
        mediatorAi[["Dispute Mediator Agent"]]
        finalHrd{"Putusan Final HRD?"}
        revokePt["Batalkan (Revoke) Poin"]
    end

    subgraph kpiPhase ["9. KPI Bulanan & Rebalancing AI"]
        analystAi[["Analyst Agent: Burnout & Skill"]]
        rebalance["Rekomendasi Pindah Task ke PM"]
        kpiSnap[("Hitung Monthly KPI & Badges")]
        exportKpi(["Leaderboard Positif & Export PDF/CSV"])
    end

    hrdStart --> inspectAudit
    inspectAudit --> hrdChoice
    hrdChoice -->|"Revisi"| askRev
    hrdChoice -->|"Override"| overrideDec
    hrdChoice ==>|"Approve"| approveDec

    askRev --> msgAgent
    overrideDec --> saveLedger
    approveDec --> saveLedger

    saveLedger --> checkSp
    checkSp -->|"Tidak"| msgAgent
    checkSp ==>|"Ya"| draftSp
    draftSp --> issueSp
    issueSp --> empSignSp
    issueSp -.-> msgAgent

    msgAgent --> wantAppeal
    wantAppeal -->|"Tidak"| analystAi
    wantAppeal -->|"Ya"| fileAppeal
    fileAppeal --> mediatorAi
    mediatorAi --> finalHrd
    finalHrd -->|"Diterima"| revokePt
    finalHrd -->|"Ditolak"| analystAi
    revokePt --> analystAi

    analystAi --> rebalance
    rebalance --> kpiSnap
    kpiSnap --> exportKpi
```

### Flowchart 04 — Arsitektur Sistem ChronoDesk

```mermaid
flowchart LR
    subgraph client ["Client Layer"]
        reactSpa["React 19 TSX SPA"]
    end

    subgraph gateway ["API & Webhook Gateway"]
        laravelApi["Laravel 12 API (Sanctum, RBAC & Signature Guard)"]
    end

    subgraph service ["Application Services"]
        coreSvc["HRIS, Project & Task Service"]
        queueWorker["Laravel Scheduler & Queue Worker"]
        aiOrchestrator["AI Orchestrator (6 Agents)"]
        channelHub["Omnichannel Bot & Git Sync Service"]
    end

    subgraph datastore ["Data Layer"]
        mysqlDb["MySQL InnoDB (51 Domain Tables)"]
    end

    subgraph async ["Async Processing"]
        jobQueue["Laravel Job Queue"]
    end

    subgraph external ["External Integrations"]
        nineRouter["9Router Multi-LLM Server"]
        gitProviders["GitHub & GitLab API / Webhooks"]
        botChannels["Telegram Bot, WhatsApp Bot & SMTP Mail"]
    end

    reactSpa -->|"HTTPS JSON"| laravelApi
    laravelApi -->|"REST API"| coreSvc
    laravelApi -->|"AI Admin & Sync"| aiOrchestrator
    laravelApi -->|"Inbound Webhooks"| channelHub
    coreSvc -->|"Reads Writes"| mysqlDb
    aiOrchestrator -->|"Configs, Memory, Logs"| mysqlDb
    queueWorker -->|"Updates Tasks & Audits"| mysqlDb
    channelHub -->|"Task Links & Bot Logs"| mysqlDb
    coreSvc -.->|"Dispatches Jobs"| jobQueue
    jobQueue -.->|"Consumes Jobs"| queueWorker
    queueWorker -->|"Invokes 6 Agents"| aiOrchestrator
    queueWorker -->|"Dispatches Sync & Alerts"| channelHub
    aiOrchestrator -.->|"9Router: Primary & Fallback"| nineRouter
    channelHub -.->|"GitHub/GitLab: Issues & PR Diff"| gitProviders
    channelHub -.->|"Bots: Briefing, Alerts & Commands"| botChannels
```

---

## 7. Complete MySQL Database Schema (51 Domain Tables — phpMyAdmin Ready)

Seluruh tabel menggunakan engine **`InnoDB`**, charset **`utf8mb4_unicode_ci`**, primary key `BIGINT UNSIGNED AUTO_INCREMENT`, Foreign Key constraints eksplisit, dan composite indexes teroptimasi untuk query bebas N+1.

### Kelompok 1: Organisasi, Multi-Cabang & Keamanan (9 Tabel)
1. `companies` — Profil perusahaan, timezone, kebijakan jam dispatch (`04:00`), pull-ahead cutoff (`15:00`), deadline laporan (`17:00`).
2. `branches` — Multi-cabang, alamat, koordinat geofence & radius absensi.
3. `departments` — Divisi bertingkat (`parent_id`), `head_user_id`.
4. `positions` — Jabatan, grade level, standar jam kerja harian, profil bobot KPI.
5. `roles` — Master peran RBAC.
6. `permissions` — Master izin granular per modul.
7. `role_permissions` — Pivot relasi peran ↔ izin.
8. `users` — Profil karyawan, hirarki atasan (`manager_id`), streak, status kerja.
9. `security_audit_logs` — Jejak audit keamanan (*immutable* + diff JSON).

### Kelompok 2: HRIS, Shift, Absensi, Cuti & Lembur (8 Tabel)
10. `work_shifts` — Jadwal shift kerja & jam dispatch/deadline per shift.
11. `employee_shift_assignments` — Penugasan shift aktif per karyawan.
12. `company_holidays` — Kalender libur nasional & perusahaan (AI auto-skip).
13. `attendances` — Kehadiran harian (Web / Bot Telegram / WA, koordinat, mode kerja).
14. `leave_types` — Jenis cuti/sakit/izin & flag `auto_shift_tasks`.
15. `leave_balances` — Saldo cuti tahunan per karyawan.
16. `leave_requests` — Pengajuan cuti/sakit + approval HRD + flag `ai_schedule_shifted`.
17. `overtime_requests` — Pengajuan lembur + sinyal *burnout* AI.

### Kelompok 3: Matriks Skill, Proyek, Milestones & 30-Day Task Engine (9 Tabel)
18. `skills` — Katalog kompetensi perusahaan.
19. `user_skills` — Matrix keahlian tiap karyawan (`proficiency_level` 1–5).
20. `projects` — Portfolio proyek 30 hari, opsi `skip_weekends`, konfigurasi `git_provider` & `git_repo_slug`.
21. `project_members` — Anggota proyek, peran, & persentase alokasi.
22. `project_milestones` — Tonggak capaian mingguan (Week 1–4) + sync Git Milestone ID.
23. `tasks` — Unit micro-task harian (`day_sequence`, `scheduled_date`, `status`, `is_pull_ahead`, `ai_morning_briefing`).
24. `task_acceptance_criteria` — Kriteria lulus ternormalisasi per baris (`weight_percent`, `is_mandatory`, `employee_checked`, `ai_status`, `ai_note`).
25. `task_dependencies` — Ketergantungan lintas task/divisi (`finish_to_start`).
26. `task_comments` — Thread kolaborasi Employee, PM, HRD, & AI Agent (serta komentar sync dari GitHub/GitLab).

### Kelompok 4: Laporan Harian, Bukti, Blocker, Approval & Banding (5 Tabel)
27. `daily_reports` — Laporan harian, durasi kerja, `ai_confidence_score`, `ai_recommended_action`, status HRD.
28. `report_evidences` — Multi-lampiran bukti (`github_pr`, `gitlab_mr`, `commit_url`, `figma`, `document`, `screenshot`) + payload diff/metadata otomatis dari GitHub/GitLab.
29. `task_blockers` — Eskalasi hambatan tengah hari (Web/Bot) & flag `protects_from_penalty`.
30. `hrd_approvals` — Keputusan Human-in-the-Loop HRD/Atasan (`approved`/`overridden`/`revision`) + pesan resmi AI Messenger.
31. `violation_disputes` — Banding poin pelanggaran + ringkasan kronologi **Dispute Mediator Agent**.

### Kelompok 5: Disiplin (SP1–SP3), Poin, Gamifikasi & KPI (6 Tabel)
32. `violation_rules` — Master jenis & bobot pelanggaran yang dikonfigurasi HRD.
33. `point_ledgers` — Buku besar transaksi poin (`achievement` vs `violation`) & saldo berjalan.
34. `warning_letters` — Surat Peringatan (**Notice / SP1–SP3**) dengan draf **SP Drafter Agent**, penerbitan HRD, & *acknowledge* karyawan.
35. `badges` — Master lencana prestasi.
36. `user_badges` — Penghargaan yang diraih karyawan.
37. `monthly_kpi_snapshots` — Rekap KPI bulanan permanen + *AI Executive Summary* untuk export CSV/PDF.

### Kelompok 6: 9Router Multi-LLM Hub, Prompt Governance & AI Memory (6 Tabel)
38. `ai_providers` — Konfigurasi koneksi server **9Router** & katalog model aktif.
39. `ai_agent_configs` — Routing Primary & Fallback Model untuk **6 Spesialis Agen** (`planner`, `auditor`, `messenger`, `analyst`, `mediator`, `sp_drafter`).
40. `ai_prompt_templates` — Versioning & rollback prompt per agen.
41. `ai_agent_logs` — Telemetry eksekusi AI (model, fallback, latency ms, token, biaya, status).
42. `ai_agent_memories` — Memori konteks kerja jangka panjang per karyawan/proyek.
43. `workload_recommendations` — Saran rebalancing beban kerja berbasis *burnout risk* & `user_skills`.

### Kelompok 7: Omnichannel Bot Hub, GitHub/GitLab Sync & Komunikasi (8 Tabel)
44. `integration_channels` — Master konfigurasi kanal perusahaan (`telegram_bot`, `whatsapp_bot`, `github`, `gitlab`, `smtp_mail`, `slack`), status aktif, webhook endpoint, & `secret_env_var`.
45. `user_channel_identities` — Pairing akun karyawan ke `telegram_chat_id`, `whatsapp_number`, `github_username`, `gitlab_username`, `pairing_code`, & `verified_at`.
46. `external_task_links` — Pemetaan bi-directional `tasks.id` ↔ GitHub/GitLab `repo_full_name`, `external_issue_number`, `external_issue_url`, `linked_pr_url`, `last_commit_sha`, `sync_status`, & `last_synced_at`.
47. `integration_webhook_logs` — Log lengkap outbound & inbound event (Telegram, WA, GitHub, GitLab) dengan `idempotency_key`, HTTP status, payload JSON, latency, & tombol **1-Klik Replay**.
48. `notifications` — In-App Notification & AI Official Inbox.
49. `notification_preferences` — Preferensi kanal per kategori event (`in_app`, `email`, `telegram`, `whatsapp`, `slack`).
50. `announcements` — Pengumuman resmi perusahaan/cabang/divisi.
51. `announcement_reads` — Bukti baca pengumuman wajib karyawan.

> **Total Skema Bisnis:** **51 Tabel Domain MySQL** (+ 5 tabel sistem Laravel = 56 tabel penuh di phpMyAdmin — 100% 3NF, berelasi ketat, tanpa tabel pajangan).

---

## 8. REST API & Webhook Contract (`/api/v1`)

| Domain | Endpoints Kunci | Auth & Guard |
|---|---|---|
| **Auth & Security** | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `GET/PUT /roles`, `GET /permissions`, `GET /audit-logs` | Sanctum + RBAC Middleware |
| **Organization & HRIS** | `CRUD /branches`, `CRUD /departments`, `CRUD /positions`, `CRUD /employees`, `CRUD /skills`, `CRUD /shifts`, `POST /attendances/check-{in\|out}`, `CRUD /holidays`, `CRUD /leaves`, `PATCH /leaves/{id}/review`, `CRUD /overtimes` | RBAC / Scoped per user |
| **Projects & Tasks** | `CRUD /projects`, `POST /projects/{id}/ai-breakdown`, `POST /projects/{id}/publish`, `POST /projects/{id}/sync-git`, `GET /tasks/my-today`, `CRUD /tasks`, `POST /tasks/{id}/comments`, `POST /tasks/{id}/blocker` | `manage_projects` / Assignee |
| **Reports & Approvals** | `POST /tasks/{id}/reports`, `POST /reports/{id}/evidences`, `GET /approvals/queue`, `POST /approvals/{reportId}/decide`, `GET/POST /disputes`, `PATCH /disputes/{id}/resolve` | Employee / `approve_reports` |
| **Discipline & KPI** | `CRUD /violation-rules`, `GET /points/ledger`, `GET/POST /warning-letters`, `PATCH /warning-letters/{id}/{issue\|acknowledge}`, `GET /kpi/snapshots`, `GET /kpi/leaderboard`, `GET /kpi/export` | Privasi ketat: violation/SP hanya ybs + HRD |
| **9Router AI Center** | `GET/PUT /ai/providers`, `POST /ai/providers/{id}/sync-models`, `GET/PUT /ai/configs`, `GET/POST /ai/prompts`, `PATCH /ai/prompts/{id}/activate`, `GET /ai/logs`, `GET /ai/memories`, `POST /ai/rebalance/scan`, `PATCH /ai/rebalance/{id}` | `manage_ai` |
| **Bot & Git Hub** | `GET/PUT /integrations/channels`, `POST /integrations/channels/{id}/test`, `POST /integrations/pairing-code`, `GET /integrations/identities`, `GET /integrations/logs`, `POST /integrations/logs/{id}/replay` | `manage_integrations` / User pairing |
| **Inbound Webhooks** | `POST /webhooks/telegram`, `POST /webhooks/whatsapp`, `POST /webhooks/github`, `POST /webhooks/gitlab` | Signature Guard (`X-Telegram-Bot-Api-Secret-Token`, `X-Hub-Signature-256`, `X-Gitlab-Token`) |
| **Comms & Demo** | `GET /notifications`, `PUT /notification-preferences`, `CRUD /announcements`, `POST /demo/simulate-{0400\|1200\|1700\|git-pr\|burnout\|reset}` | Authenticated / `demo_mode` |

---

## 9. Anti-Slop UI/UX Design System & Navigation Map

Mengacu penuh pada **`design-taste-frontend` (tasteskill 2.5.1)**, **`web-design-guidelines` (WCAG 2.2 AA)**, dan **`tailwind-best-practices`**:

* **Aesthetic Direction:** *Precision Swiss Editorial Enterprise* — bersih, tenang, otoritatif, bebas violet neon AI cliché, bebas *glowing blob*, maksimal kedalaman nesting 2 kotak, kontras teks ≥ 4.5:1.
* **Color Tokens:** Canvas `#F8F7F4` (Warm Alabaster), Surface `#FFFFFF`, Hairline `#E5E3DC`, Primary Ink `#14171A`, Brand Primary `#0F4C5C` (Deep Petrol Teal), Approved `#157347`, Pull-Ahead `#0369A1`, Warning `#B45309`, Violation `#B91C1C`.
* **Typography:** `Plus Jakarta Sans` + `JetBrains Mono` (`tabular-nums` untuk jam `04:00`/`17:00`, kode issue GitHub/GitLab `#104`, skor KPI, latency ms).
* **Navigasi Sidebar Terkelompok:**
  1. **Workspace:** `/dashboard`, `/my-tasks` (termasuk link Issue GitHub/GitLab + slot Pull-Ahead), `/inbox`
  2. **Project & Execution:** `/projects` (termasuk **AI 30-Day WBS Studio + Auto-Sync GitHub/GitLab**), `/rebalancing`
  3. **Governance & HRD:** `/approvals` (Split-Pane Bukti + PR Diff + AI Scorecard + Approve/Override), `/disputes`, `/warning-letters`
  4. **HRIS & People:** `/hris/attendance`, `/hris/leaves`, `/hris/organization` (Cabang, Divisi, Direktori, Skill Matrix)
  5. **Performance:** `/performance` (KPI, Streak, Badges, Positive Leaderboard, Export CSV/PDF)
  6. **AI & Integrations Admin:** `/ai-center` (9Router 6 Agents, Prompt Versioning, Memory, Telemetry), `/integrations` (**Telegram Bot, WhatsApp Bot, GitHub & GitLab Sync Center + Pairing + Webhook Replay**), `/settings/security` (RBAC Matrix, Violation Rules, Audit Log)
  7. **Topbar Utility:** Global Search (`Ctrl+K`), Role Switcher (Demo), dan **Demo Time-Travel Simulator Drawer**.

---

## 10. Phased Implementation Roadmap (6 Fase)

* **Fase 1 — Foundation, 51 MySQL Tables & Enterprise Shell:** Setup Laravel 12 API + React 19 Vite TSX + Tailwind v4, seluruh **51 migrasi MySQL InnoDB** + relasi & index (siap dicek di phpMyAdmin), Seeder data perusahaan realistis, Auth Sanctum + Granular RBAC, dan AppShell UI Anti-Slop.
* **Fase 2 — Core HRIS & Organization:** Multi-cabang, Departemen, Jabatan, Direktori, Skill Matrix, Shift, Absensi, Kalender Libur, Cuti/Sakit AI-Aware, Lembur, Pengumuman, & Security Audit Log.
* **Fase 3 — 9Router Multi-LLM Hub & AI 30-Day WBS Studio:** `NineRouterClient` + `AiOrchestratorService` (6 agen + fallback + prompt versioning + memory + telemetry), Project Portfolio, Milestones, AI 30-Day Breakdown, Criteria, & Dependencies.
* **Fase 4 — Daily Autonomous Loop & Human-in-the-Loop Governance:** Scheduler 04:00 AM Dispatch, Zero-Penalty Pull-Ahead, Multi-Evidence Report, Auditor Agent, HRD Approval Queue, Messenger Agent, Blocker Escalation, & Dispute Mediator.
* **Fase 5 — Omnichannel Bot (Telegram/WhatsApp), GitHub/GitLab Sync, SP1–SP3 & KPI:** Telegram Bot & WhatsApp Bot adapter + interactive commands (`/today`, `/checkin`, `/blocker`), GitHub/GitLab Issue Sync & PR/MR Webhook Auto-Evidence, Warning Letters (SP1–SP3), Badges/Leaderboard, Monthly KPI Snapshots + Export, & Burnout Rebalancing.
* **Fase 6 — Demo Time-Travel Simulator & Anti-Slop QA Audit:** Simulator end-to-end (termasuk simulasi webhook GitHub PR & pesan Bot), uji semua role, audit `code-slop`, `technical-debt`, `web-design-guidelines` (WCAG), dan visual check `design-taste-frontend`.
