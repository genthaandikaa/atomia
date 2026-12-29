import { BRAND } from '@/shared/config/brand.config';

export const PairingChannel = {
  Telegram: 'telegram_bot',
  WhatsApp: 'whatsapp_bot',
  GitHub: 'github',
  GitLab: 'gitlab',
} as const;

export type PairingChannelValue = (typeof PairingChannel)[keyof typeof PairingChannel];

export const PairingMode = {
  BotCode: 'bot_code',
  DirectUsername: 'direct_username',
} as const;

export type PairingModeValue = (typeof PairingMode)[keyof typeof PairingMode];

export interface PairingChannelConfig {
  type: PairingChannelValue;
  label: string;
  mode: PairingModeValue;
  description: string;
  codeInstruction?: string;
  usernameLabel?: string;
  usernameHint?: string;
  usernamePattern?: RegExp;
  usernameInvalidMessage?: string;
}

export const PAIRING_CHANNELS: readonly PairingChannelConfig[] = [
  {
    type: PairingChannel.Telegram,
    label: 'Telegram',
    mode: PairingMode.BotCode,
    description: 'Buat kode, lalu kirim ke bot. Chat ID terisi otomatis oleh sistem.',
    codeInstruction: `Kirim /start diikuti kode ini ke bot Telegram ${BRAND.name}.`,
  },
  {
    type: PairingChannel.WhatsApp,
    label: 'WhatsApp',
    mode: PairingMode.BotCode,
    description: 'Buat kode, lalu kirim ke bot. Nomor terisi otomatis oleh sistem.',
    codeInstruction: `Kirim kode ini ke bot WhatsApp ${BRAND.name}.`,
  },
  {
    type: PairingChannel.GitHub,
    label: 'GitHub',
    mode: PairingMode.DirectUsername,
    description: 'Simpan username agar tugas dan commit terhubung ke akunmu.',
    usernameLabel: 'Username GitHub',
    usernameHint: 'Username akun GitHub-mu, tanpa tanda @.',
    usernamePattern: /^[A-Za-z0-9](?:[A-Za-z0-9._-]{0,38})$/,
    usernameInvalidMessage: 'Username GitHub tidak valid. Periksa penulisannya.',
  },
  {
    type: PairingChannel.GitLab,
    label: 'GitLab',
    mode: PairingMode.DirectUsername,
    description: 'Simpan username agar tugas dan merge request terhubung ke akunmu.',
    usernameLabel: 'Username GitLab',
    usernameHint: 'Username akun GitLab-mu, tanpa tanda @.',
    usernamePattern: /^[A-Za-z0-9](?:[A-Za-z0-9._-]{0,254})$/,
    usernameInvalidMessage: 'Username GitLab tidak valid. Periksa penulisannya.',
  },
];

export const PairingStatus = {
  NotConnected: 'not_connected',
  Pending: 'pending',
  Verified: 'verified',
} as const;

export type PairingStatusValue = (typeof PairingStatus)[keyof typeof PairingStatus];

export const PAIRING_STATUS_LABEL: Record<PairingStatusValue, string> = {
  not_connected: 'Belum Terhubung',
  pending: 'Menunggu Verifikasi',
  verified: 'Terverifikasi',
};

export const PAIRING_STATUS_CLASS: Record<PairingStatusValue, string> = {
  not_connected: 'border-border bg-canvas text-ink-secondary',
  pending: 'border-warn bg-warn-soft text-ink',
  verified: 'border-ok bg-ok-soft text-ink',
};
