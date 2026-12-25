import type { AuthUser } from '@/shared/types/store.type';

export const UserRole = {
  Employee: 'employee',
  Pm: 'pm',
  Hrd: 'hrd',
  DeptHead: 'dept_head',
  SuperAdmin: 'super_admin',
} as const;

export type UserRoleType = (typeof UserRole)[keyof typeof UserRole];

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface AuthSessionData {
  token: string;
  user: AuthUser;
}

export interface RolePanelMeta {
  role: UserRoleType;
  label: string;
  panelTitle: string;
  panelSubtitle: string;
  route: string;
  focusModules: readonly string[];
}

export interface RolePanelViewProps {
  role: UserRoleType;
}

export interface RolePanelPageProps {
  role: UserRoleType;
}
