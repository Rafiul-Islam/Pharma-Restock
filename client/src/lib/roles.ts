import { Role } from "@/types/auth";
import { ROLES } from "@/constants/role";

export const SYSTEM_ADMIN_ROLES: string[] = [ROLES.SUPER_ADMIN, ROLES.ADMIN];

export const isSystemAdmin = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => SYSTEM_ADMIN_ROLES.includes(role.name));

export const isSuperAdmin = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => role.name === ROLES.SUPER_ADMIN);

export const isShopSalesperson = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => role.name === ROLES.SHOP_SALESPERSON);

export const isShopOwner = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => role.name === ROLES.SHOP_OWNER);

export const isShopManager = (roles: Role[] | undefined): boolean =>
  !!roles?.some((role) => role.name === ROLES.SHOP_MANAGER);

export const canCreateShop = (roles: Role[] | undefined): boolean =>
  isShopOwner(roles) || isSystemAdmin(roles);

export const canApproveOrder = (roles: Role[] | undefined): boolean =>
  isShopOwner(roles) || isShopManager(roles) || isSystemAdmin(roles);
