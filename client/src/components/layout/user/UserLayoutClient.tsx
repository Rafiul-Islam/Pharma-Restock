"use client";

import { PropsWithChildren, useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import UserSidebar from "@/components/layout/user/UserSidebar";
import UserTopNavbar from "@/components/layout/user/UserTopNavbar";

const UserLayoutClient = ({ children }: PropsWithChildren) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="hidden w-64 shrink-0 border-r bg-background md:sticky md:top-0 md:block md:h-screen md:overflow-y-auto print:hidden">
        <UserSidebar />
      </aside>

      <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <UserSidebar onNavigate={() => setSidebarOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-h-screen flex-1 flex-col">
        <div className="sticky top-0 z-20 print:hidden">
          <UserTopNavbar onMenuClick={() => setSidebarOpen(true)} />
        </div>

        <main className="flex-1 p-4 md:p-6">
          <div className="container mx-auto max-w-screen-xl">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default UserLayoutClient;
