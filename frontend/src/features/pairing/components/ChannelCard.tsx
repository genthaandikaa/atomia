import { BotPairingBody } from '@/features/pairing/components/BotPairingBody';
import { PairingStatusBadge } from '@/features/pairing/components/PairingStatusBadge';
import { UsernamePairingBody } from '@/features/pairing/components/UsernamePairingBody';
import { PairingMode } from '@/features/pairing/constants/pairing-channels';
import { resolvePairingStatus } from '@/features/pairing/services/pairing-status.service';
import type { ChannelCardProps } from '@/features/pairing/types/pairing-components.type';

export function ChannelCard({ channel, identity }: ChannelCardProps) {
  return (
    <article className="rounded-[10px] border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-ink">{channel.label}</h3>
        <PairingStatusBadge status={resolvePairingStatus(identity)} />
      </div>

      {channel.mode === PairingMode.BotCode ? (
        <BotPairingBody channel={channel} identity={identity} />
      ) : (
        <UsernamePairingBody channel={channel} identity={identity} />
      )}
    </article>
  );
}
