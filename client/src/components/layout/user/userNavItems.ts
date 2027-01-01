import { Building2, Pill, Store, User, Users } from "lucide-react";
import { USER_ROUTES } from "@/constants/user";

export const DASHBOARD_NAV_ITEM = { title: "Shops", href: USER_ROUTES.DASHBOARD, icon: Store };

export const USER_NAV_ITEMS = [DASHBOARD_NAV_ITEM];

export const ADMIN_NAV_ITEMS = [
  { title: "Shops", href: USER_ROUTES.ADMIN_SHOPS, icon: Store },
  { title: "System Members", href: USER_ROUTES.ADMIN_MEMBERS, icon: Users },
  { title: "Shop Owners", href: USER_ROUTES.ADMIN_USERS, icon: User },
  { title: "Medicine Company", href: USER_ROUTES.ADMIN_MEDICINE_COMPANIES, icon: Building2 },
  { title: "Medicine", href: USER_ROUTES.ADMIN_MEDICINES, icon: Pill },
];
