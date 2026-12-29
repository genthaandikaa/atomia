import type { PairingChannelValue } from '@/features/pairing/constants/pairing-channels';

export interface ChannelIdentity {
  id: number;
  user_id: number;
  channel_type: string;
  external_identifier: string;
  pairing_code: string | null;
  verified_at: string | null;
}

export interface GeneratePairingCodePayload {
  channel_type: PairingChannelValue;
  external_identifier?: string;
}

export interface PairingCodeResult {
  channel_type: string;
  pairing_code: string;
  external_identifier: string;
}
