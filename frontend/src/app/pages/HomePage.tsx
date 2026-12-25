import { HrisSection } from '@/features/hris';
import { HomeOverview } from '@/shared/components/ui/HomeOverview';
import { BRAND } from '@/shared/config/brand.config';

export function HomePage() {
  return (
    <>
      <title>{`${BRAND.name} — ${BRAND.tagline}`}</title>
      <meta
        name="description"
        content="Platform manajemen operasional perusahaan dengan pembagian tugas harian 04:00, pengambilan tugas lebih awal, dan peninjauan HRD."
      />
      <meta property="og:title" content={`${BRAND.name} — ${BRAND.tagline}`} />
      <meta
        property="og:description"
        content="Pembagian tugas harian 04:00 WIB, pengambilan tugas lebih awal, dan persetujuan HRD."
      />
      <HomeOverview />
      <HrisSection />
    </>
  );
}
