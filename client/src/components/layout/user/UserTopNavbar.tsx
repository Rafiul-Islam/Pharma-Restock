"use client";

import { ChevronDown, CircleUserRound, KeyRound, LogOut, Menu, UserRound } from "lucide-react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { doLogout } from "@/app/actions/authActions";
import Link from "next/link";
import { USER_ROUTES } from "@/constants/user";

interface Props {
  onMenuClick: () => void;
}

const UserTopNavbar = ({ onMenuClick }: Props) => {
  const { data: session } = useSession();
  const name = session?.user?.name || "";
  const email = session?.user?.email || "";

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="hidden md:block" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-full p-1 pr-2 outline-none transition-colors hover:bg-accent focus:outline-none focus-visible:outline-none">
            <Avatar className="h-9 w-9 ring-2 ring-primary/20">
              <AvatarFallback className="bg-primary/10">
                <CircleUserRound className="h-6 w-6 text-primary" strokeWidth={1.5} />
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="hidden h-4 w-4 text-muted-foreground md:block" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={10} className="w-64 rounded-xl p-2">
          <div className="flex items-center gap-3 rounded-lg p-2">
            <Avatar className="h-11 w-11">
              <AvatarFallback className="bg-primary/10">
                <CircleUserRound className="h-7 w-7 text-primary" strokeWidth={1.5} />
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold leading-tight">{name || "My Account"}</p>
              {email && <p className="truncate text-xs text-muted-foreground">{email}</p>}
            </div>
          </div>

          <DropdownMenuSeparator className="my-2" />

          <DropdownMenuItem asChild className="cursor-pointer gap-2 rounded-md py-2">
            <Link href={USER_ROUTES.PROFILE}>
              <UserRound className="h-4 w-4 text-muted-foreground" />
              Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="cursor-pointer gap-2 rounded-md py-2">
            <Link href={USER_ROUTES.CHANGE_PASSWORD}>
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              Change Password
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="my-2" />

          <DropdownMenuItem
            onClick={doLogout}
            className="cursor-pointer gap-2 rounded-md py-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
};

export default UserTopNavbar;
