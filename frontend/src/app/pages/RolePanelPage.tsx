import { ROLE_PANEL_MAP, RolePanelView, type RolePanelPageProps } from '@/features/auth';
import { BlockerSection } from '@/features/blocker';
import { DisputeSection } from '@/features/dispute';
import { HrisSection } from '@/features/hris';
import { BRAND } from '@/shared/config/brand.config';

export function RolePanelPage({ role }: RolePanelPageProps) {
  const meta = ROLE_PANEL_MAP[role];

  return (
    <>
      <title>{`${meta.panelTitle} — ${BRAND.name}`}</title>
      <meta name="description" content={meta.panelSubtitle} />
      <RolePanelView role={role} />
      <HrisSection />
      <BlockerSection />
      <DisputeSection />
    </>
  );
}
