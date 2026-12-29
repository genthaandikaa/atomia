import type { ChannelIdentity } from '@/features/pairing/types/pairing.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getChannelIdentities(): Promise<ChannelIdentity[]> {
  const response = await apiClient.get<ApiSuccessResponse<ChannelIdentity[]>>('/integrations/identities');
  return response.data.data;
}
