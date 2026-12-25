import { UserRole, type RolePanelMeta, type UserRoleType } from '@/features/auth/types/auth.type';
import { ROUTES } from '@/shared/constants/routes';

export { UserRole };

export const ROLE_PANEL_MAP: Record<UserRoleType, RolePanelMeta> = {
  [UserRole.Employee]: {
    role: UserRole.Employee,
    label: 'Karyawan',
    panelTitle: 'Panel Karyawan',
    panelSubtitle: 'Catat kehadiran harian, ajukan cuti atau lembur, dan pantau tugas harianmu.',
    route: ROUTES.panelEmployee,
    focusModules: ['Absensi Harian', 'Pengajuan Cuti', 'Pengajuan Lembur', 'Tugas Hari Ini'],
  },
  [UserRole.Pm]: {
    role: UserRole.Pm,
    label: 'Project Manager',
    panelTitle: 'Panel Project Manager',
    panelSubtitle: 'Kelola rencana kerja 30 hari proyek serta gunakan fitur kehadiran tim.',
    route: ROUTES.panelPm,
    focusModules: ['Absensi Harian', 'Pengajuan Cuti', 'Pengajuan Lembur', 'Rencana Proyek 30 Hari'],
  },
  [UserRole.Hrd]: {
    role: UserRole.Hrd,
    label: 'HRD',
    panelTitle: 'Panel HRD',
    panelSubtitle: 'Kelola tinjauan kehadiran, cuti, lembur, dan keputusan resmi organisasi.',
    route: ROUTES.panelHrd,
    focusModules: ['Absensi Harian', 'Pengajuan Cuti', 'Pengajuan Lembur', 'Antrean Tinjauan HRD'],
  },
  [UserRole.DeptHead]: {
    role: UserRole.DeptHead,
    label: 'Kepala Departemen',
    panelTitle: 'Panel Kepala Departemen',
    panelSubtitle: 'Pantau kapasitas departemen serta kelola kehadiran dan pengajuan kerja.',
    route: ROUTES.panelDeptHead,
    focusModules: ['Absensi Harian', 'Pengajuan Cuti', 'Pengajuan Lembur', 'Ringkasan Departemen'],
  },
  [UserRole.SuperAdmin]: {
    role: UserRole.SuperAdmin,
    label: 'Super Admin',
    panelTitle: 'Panel Super Admin',
    panelSubtitle: 'Akses penuh pengaturan sistem, konfigurasi akun, serta fitur kehadiran aktif.',
    route: ROUTES.panelAdmin,
    focusModules: ['Absensi Harian', 'Pengajuan Cuti', 'Pengajuan Lembur', 'Pengaturan Sistem'],
  },
};

export const ALL_ROLE_LIST: readonly UserRoleType[] = [
  UserRole.Employee,
  UserRole.Pm,
  UserRole.Hrd,
  UserRole.DeptHead,
  UserRole.SuperAdmin,
];

export function isValidUserRole(role?: string): role is UserRoleType {
  return role !== undefined && role in ROLE_PANEL_MAP;
}

export function resolveRoleHomeRoute(role?: string): string {
  if (isValidUserRole(role)) {
    return ROLE_PANEL_MAP[role].route;
  }
  return ROUTES.panelEmployee;
}
