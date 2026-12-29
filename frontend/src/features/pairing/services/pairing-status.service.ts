import { PairingStatus, type PairingStatusValue } from '@/features/pairing/constants/pairing-channels';
import { PAIRING_PENDING_PREFIX } from '@/features/pairing/constants/pairing-messages';
import type { ChannelIdentity } from '@/features/pairing/types/pairing.type';

export function resolvePairingStatus(identity: ChannelIdentity | undefined): PairingStatusValue {
  if (!identity) return PairingStatus.NotConnected;
  if (identity.verified_at) return PairingStatus.Verified;
  if (identity.pairing_code) return PairingStatus.Pending;
  return PairingStatus.NotConnected;
}

export function isSixDigitCode(code: string): boolean {
  return /^\d{6}$/.test(code);
}

export function isPendingPlaceholder(externalIdentifier: string): boolean {
  return externalIdentifier.startsWith(PAIRING_PENDING_PREFIX);
}

export function selectOwnIdentities(
  identities: readonly ChannelIdentity[],
  userId: number | undefined,
): ChannelIdentity[] {
  if (userId === undefined) return [];
  return identities.filter((item) => item.user_id === userId);
}
