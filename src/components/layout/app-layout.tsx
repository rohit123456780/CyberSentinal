"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/sidebar";
import { AppHeader } from "@/components/layout/header";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const getHeaderTitle = () => {
    if (pathname === "/") return "Dashboard";
    const segment = pathname.split("/").filter(Boolean)[0] || "";
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader title={getHeaderTitle()} />
        <main className="flex-1 p-4 md:p-6 bg-background">
          <div className="container mx-auto max-w-7xl">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
