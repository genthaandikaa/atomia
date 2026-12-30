import type { NotificationChannel } from '@/features/notification-preferences/types/notification-preferences.type';

export const NOTIFICATION_CHANNELS: readonly { key: NotificationChannel; label: string }[] = [
  { key: 'in_app', label: 'In-App' },
  { key: 'email', label: 'Email' },
  { key: 'telegram', label: 'Telegram Bot' },
  { key: 'whatsapp', label: 'WA Bot' },
];

export const NOTIFICATION_CATEGORIES: Readonly<
  Record<string, { label: string; description: string }>
> = {
  task_assigned: { label: 'Tugas baru', description: 'Penugasan dan perubahan tugas harianmu.' },
  report_decision: {
    label: 'Keputusan laporan',
    description: 'Hasil tinjauan laporan: disetujui, perlu revisi, atau ditolak.',
  },
  violation_notice: {
    label: 'Poin pelanggaran',
    description: 'Pemberitahuan privat saat poin pelanggaran dicatat.',
  },
  warning_letter: {
    label: 'Surat peringatan',
    description: 'Penerbitan surat peringatan yang perlu kamu akui.',
  },
  dispute_update: { label: 'Status banding', description: 'Perkembangan banding yang kamu ajukan.' },
  announcement: { label: 'Pengumuman', description: 'Pengumuman dari HRD dan perusahaan.' },
};
