import { ChannelCard } from '@/features/pairing/components/ChannelCard';
import { PAIRING_CHANNELS } from '@/features/pairing/constants/pairing-channels';
import { PAIRING_INTRO } from '@/features/pairing/constants/pairing-messages';
import { useOwnChannelIdentities } from '@/features/pairing/hooks/usePairing';
import { Button } from '@/shared/components/ui/Button';
import { ButtonVariant } from '@/shared/components/ui/button-variants';
import { StatePanel } from '@/shared/components/ui/StatePanel';

export function PairingPanel() {
  const { data, isPending, isError, refetch } = useOwnChannelIdentities();

  return (
    <section aria-labelledby="pairing-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="pairing-heading" className="text-xl font-semibold tracking-tight text-ink">
            Pairing Bot dan Akun
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">{PAIRING_INTRO}</p>
        </div>
        {!isPending && !isError && (
          <Button variant={ButtonVariant.Secondary} onClick={() => void refetch()}>
            Periksa Status
          </Button>
        )}
      </div>

      <div className="mt-6">
        {isPending && <StatePanel variant="loading" title="Memuat status pairing..." />}
        {isError && <StatePanel variant="error" onAction={() => void refetch()} />}
        {!isPending && !isError && (
          <div className="grid gap-4 sm:grid-cols-2">
            {PAIRING_CHANNELS.map((channel) => (
              <ChannelCard
                key={channel.type}
                channel={channel}
                identity={data.find((item) => item.channel_type === channel.type)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
