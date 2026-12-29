import { useState } from 'react';
import { PairingCodeDisplay } from '@/features/pairing/components/PairingCodeDisplay';
import { PairingStatus } from '@/features/pairing/constants/pairing-channels';
import { PAIRING_GENERATE_FAILED_MESSAGE } from '@/features/pairing/constants/pairing-messages';
import { useGeneratePairingCode } from '@/features/pairing/hooks/usePairing';
import {
  isPendingPlaceholder,
  isSixDigitCode,
  resolvePairingStatus,
} from '@/features/pairing/services/pairing-status.service';
import type { ChannelCardProps } from '@/features/pairing/types/pairing-components.type';
import { Button } from '@/shared/components/ui/Button';
import { handleApiError } from '@/shared/utils/error-handler';

export function BotPairingBody({ channel, identity }: ChannelCardProps) {
  const generateMutation = useGeneratePairingCode();
  const [generatedCode, setGeneratedCode] = useState<string>();
  const [submitError, setSubmitError] = useState<string>();

  const status = resolvePairingStatus(identity);
  const isVerified = status === PairingStatus.Verified;
  const visibleCode = generatedCode ?? identity?.pairing_code ?? undefined;
  const showCode = !isVerified && visibleCode !== undefined && isSixDigitCode(visibleCode);
  const connectedAs =
    isVerified && identity && !isPendingPlaceholder(identity.external_identifier)
      ? identity.external_identifier
      : undefined;

  async function handleGenerate() {
    setSubmitError(undefined);
    try {
      const result = await generateMutation.mutateAsync({ channel_type: channel.type });
      setGeneratedCode(result.pairing_code);
    } catch (error) {
      setSubmitError(handleApiError(error, PAIRING_GENERATE_FAILED_MESSAGE).message);
    }
  }

  return (
    <>
      <p className="mt-4 text-sm text-ink-secondary">{channel.description}</p>

      {connectedAs && (
        <p className="mt-3 text-sm text-ink-secondary">
          Terhubung sebagai <strong className="font-semibold text-ink">{connectedAs}</strong>
        </p>
      )}

      {submitError && (
        <p role="alert" className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
          {submitError}
        </p>
      )}

      {!isVerified && (
        <div className="mt-4">
          <Button onClick={() => void handleGenerate()} disabled={generateMutation.isPending}>
            {generateMutation.isPending
              ? 'Membuat kode...'
              : showCode
                ? 'Buat Ulang Kode'
                : 'Buat Kode Pairing'}
          </Button>
        </div>
      )}

      {showCode && channel.codeInstruction && (
        <PairingCodeDisplay code={visibleCode} instruction={channel.codeInstruction} />
      )}
    </>
  );
}
