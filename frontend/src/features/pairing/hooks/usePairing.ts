import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { generatePairingCode } from '@/features/pairing/api/generatePairingCode.api';
import { getChannelIdentities } from '@/features/pairing/api/getChannelIdentities.api';
import {
  PAIRING_CODE_CREATED_MESSAGE,
  PAIRING_USERNAME_SAVED_MESSAGE,
} from '@/features/pairing/constants/pairing-messages';
import type { ChannelIdentity } from '@/features/pairing/types/pairing.type';
import { selectOwnIdentities } from '@/features/pairing/services/pairing-status.service';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { useAuthContext } from '@/shared/hooks/useAuthContext';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';

export function useOwnChannelIdentities() {
  const { user } = useAuthContext();
  const userId = user?.id;

  return useQuery({
    queryKey: QUERY_KEYS.integrations.identities,
    queryFn: getChannelIdentities,
    select: (items: ChannelIdentity[]) => selectOwnIdentities(items, userId),
  });
}

export function useGeneratePairingCode() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: generatePairingCode,
    onSuccess: (_result, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.integrations.identities });
      const isDirectSave = variables.external_identifier !== undefined;
      pushToast(
        isDirectSave ? PAIRING_USERNAME_SAVED_MESSAGE : PAIRING_CODE_CREATED_MESSAGE,
        ToastVariant.Success,
      );
    },
  });
}
