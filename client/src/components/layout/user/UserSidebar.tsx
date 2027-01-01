"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { ADMIN_NAV_ITEMS, DASHBOARD_NAV_ITEM } from "@/components/layout/user/userNavItems";
import { isSystemAdmin } from "@/lib/roles";

interface Props {
  onNavigate?: () => void;
}

const UserSidebar = ({ onNavigate }: Props) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isAdmin = isSystemAdmin(session?.user?.roles);
  const navItems = isAdmin
    ? [{ ...DASHBOARD_NAV_ITEM, title: "Dashboard" }, ...ADMIN_NAV_ITEMS]
    : [DASHBOARD_NAV_ITEM];

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-6">
        <Link href="/" className="text-lg font-semibold">
          Pharma Restock
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ title, href, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default UserSidebar;
