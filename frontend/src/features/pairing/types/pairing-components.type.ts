import type {
  PairingChannelConfig,
  PairingStatusValue,
} from '@/features/pairing/constants/pairing-channels';
import type { ChannelIdentity } from '@/features/pairing/types/pairing.type';

export interface PairingStatusBadgeProps {
  status: PairingStatusValue;
}

export interface PairingCodeDisplayProps {
  code: string;
  instruction: string;
}

export interface ChannelCardProps {
  channel: PairingChannelConfig;
  identity: ChannelIdentity | undefined;
}
