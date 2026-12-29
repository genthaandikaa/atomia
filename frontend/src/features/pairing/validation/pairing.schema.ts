import { z } from 'zod';
import type { PairingChannelConfig } from '@/features/pairing/constants/pairing-channels';
import { PAIRING_USERNAME_REQUIRED_MESSAGE } from '@/features/pairing/constants/pairing-messages';

export function createUsernameSchema(channel: PairingChannelConfig) {
  return z.object({
    username: z
      .string()
      .refine((val) => val.trim().length > 0, { message: PAIRING_USERNAME_REQUIRED_MESSAGE })
      .refine(
        (val) =>
          val.trim().length === 0 ||
          channel.usernamePattern === undefined ||
          channel.usernamePattern.test(val.trim()),
        { message: channel.usernameInvalidMessage ?? 'Username tidak valid.' },
      ),
  });
}

export type UsernameFormValues = z.infer<ReturnType<typeof createUsernameSchema>>;
