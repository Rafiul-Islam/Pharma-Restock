import { LayoutDashboard, Store, User, Users } from "lucide-react";
import { USER_ROUTES } from "@/constants/user";

export const USER_NAV_ITEMS = [
  { title: "Dashboard", href: USER_ROUTES.DASHBOARD, icon: LayoutDashboard },
];

export const ADMIN_NAV_ITEMS = [
  { title: "Shops", href: USER_ROUTES.ADMIN_SHOPS, icon: Store },
  { title: "System Members", href: USER_ROUTES.ADMIN_MEMBERS, icon: Users },
  { title: "Shop Owners", href: USER_ROUTES.ADMIN_USERS, icon: User },
];
