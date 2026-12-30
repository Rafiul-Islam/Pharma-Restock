import { LayoutDashboard, KeyRound, UserRound } from "lucide-react";
import { USER_ROUTES } from "@/constants/user";

export const USER_NAV_ITEMS = [
  { title: "Dashboard", href: USER_ROUTES.DASHBOARD, icon: LayoutDashboard },
  { title: "Profile", href: USER_ROUTES.PROFILE, icon: UserRound },
  { title: "Change Password", href: USER_ROUTES.CHANGE_PASSWORD, icon: KeyRound },
];
