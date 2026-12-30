import { UserRole, resolveRoleHomeRoute } from '@/features/auth';
import { ROUTES } from '@/shared/constants/routes';
import type { NavGroupConfig } from '@/shared/types/layout.type';
import type { AuthUser } from '@/shared/types/store.type';

export function buildSidebarNavigation(user: AuthUser): readonly NavGroupConfig[] {
  const homeRoute = resolveRoleHomeRoute(user.role);

  const rawGroups: readonly NavGroupConfig[] = [
    {
      items: [
        {
          label: 'Beranda',
          description: 'Ringkasan hari ini dan kehadiran',
          to: homeRoute,
        },
      ],
    },
    {
      groupLabel: 'Eksekusi Proyek',
      items: [
        {
          label: 'Panel Proyek',
          description: 'Rencana 30 hari dan penugasan',
          to: ROUTES.panelPm,
          allowedRoles: [UserRole.Pm, UserRole.SuperAdmin],
        },
        {
          label: 'Beban Divisi',
          description: 'Kapasitas tim dan pemerataan tugas',
          to: ROUTES.panelDeptHead,
          allowedRoles: [UserRole.DeptHead, UserRole.SuperAdmin],
        },
      ],
    },
    {
      groupLabel: 'Tata Kelola',
      items: [
        {
          label: 'Tinjauan HRD',
          description: 'Persetujuan laporan dan disiplin',
          to: ROUTES.panelHrd,
          allowedRoles: [UserRole.Hrd, UserRole.SuperAdmin],
        },
        {
          label: 'Ruang Karyawan',
          description: 'Tugas harian dan kehadiran pribadi',
          to: ROUTES.panelEmployee,
          allowedRoles: [UserRole.SuperAdmin],
        },
      ],
    },
    {
      groupLabel: 'Kinerja Pribadi',
      items: [
        {
          label: 'Performa Saya',
          description: 'Riwayat poin dan status peringatan privat',
          to: ROUTES.myPerformance,
        },
      ],
    },
    {
      groupLabel: 'Sistem & Kanal',
      items: [
        {
          label: 'Pusat Model',
          description: 'Konfigurasi 6 agen 9Router dan prompt',
          to: ROUTES.aiCenter,
          requiredPermission: 'manage_ai',
        },
        {
          label: 'Integrasi Kanal',
          description: 'Bot Telegram, WhatsApp, dan Git',
          to: ROUTES.integrations,
          requiredPermission: 'manage_integrations',
        },
        {
          label: 'Panel Admin',
          description: 'Pengaturan keamanan dan organisasi',
          to: ROUTES.panelAdmin,
          allowedRoles: [UserRole.SuperAdmin],
        },
      ],
    },
  ];

  const isSuperAdmin = user.role === UserRole.SuperAdmin;

  return rawGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        if (item.requiredPermission) {
          return isSuperAdmin || Boolean(user.permissions?.includes(item.requiredPermission));
        }
        if (item.allowedRoles) {
          return Boolean(user.role && item.allowedRoles.includes(user.role));
        }
        return true;
      }),
    }))
    .filter((group) => group.items.length > 0);
}
