import type {
  GeneratePairingCodePayload,
  PairingCodeResult,
} from '@/features/pairing/types/pairing.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function generatePairingCode(
  payload: GeneratePairingCodePayload,
): Promise<PairingCodeResult> {
  const response = await apiClient.post<ApiSuccessResponse<PairingCodeResult>>(
    '/integrations/pairing-code',
    payload,
  );
  return response.data.data;
}
