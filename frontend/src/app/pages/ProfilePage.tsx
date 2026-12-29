import { ROLE_PANEL_MAP, isValidUserRole } from '@/features/auth';
import { PairingPanel } from '@/features/pairing';
import { PageTemplate } from '@/shared/components/layout/PageTemplate';
import { useAuthContext } from '@/shared/hooks/useAuthContext';

export function ProfilePage() {
  const { user } = useAuthContext();
  const roleLabel = isValidUserRole(user?.role) ? ROLE_PANEL_MAP[user.role].label : undefined;
  const identity = user ? `${user.name}${roleLabel ? ` · ${roleLabel}` : ''}` : 'Profil karyawan';

  return (
    <PageTemplate
      title="Profil"
      subtitle={`${identity}. Hubungkan kanal Telegram, WhatsApp, GitHub, dan GitLab ke akunmu.`}
    >
      <PairingPanel />
    </PageTemplate>
  );
}
