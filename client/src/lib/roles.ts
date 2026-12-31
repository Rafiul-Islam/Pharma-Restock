import { Role } from "@/types/auth";

export const SYSTEM_ADMIN_ROLES = ["SUPER_ADMIN", "ADMIN"];

export const isSystemAdmin = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => SYSTEM_ADMIN_ROLES.includes(role.name));

export const isSuperAdmin = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => role.name === "SUPER_ADMIN");
