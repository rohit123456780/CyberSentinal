"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Siren,
  ShieldAlert,
  Crosshair,
  FileText,
  Settings,
  CircleUser,
  Monitor,
} from "lucide-react";
import { Icons } from "@/components/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/system-overview", icon: Monitor, label: "System Overview" },
  { href: "/alerts", icon: Siren, label: "Alerts" },
  { href: "/incidents", icon: ShieldAlert, label: "Incidents" },
  { href: "/threat-intel", icon: Crosshair, label: "Threat Intel" },
  { href: "/reporting", icon: FileText, label: "Reporting" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="icon"
      className="group/sidebar"
      style={{ "--sidebar-width": "17.5rem" } as React.CSSProperties}
    >
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="w-8 h-8 text-primary" />
          <span className="font-bold text-lg text-foreground group-data-[collapsible=icon]/sidebar:hidden">
            CyberSentinal
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={
                  pathname.startsWith(item.href) &&
                  (item.href === "/" ? pathname === "/" : true)
                }
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-start p-2 h-auto"
            >
              <div className="flex items-center gap-2 w-full">
                <CircleUser className="h-8 w-8 shrink-0" />
                <div className="text-left group-data-[collapsible=icon]/sidebar:hidden flex-1 overflow-hidden">
                  <p className="text-sm font-medium text-foreground truncate">
                    SOC Manager
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    admin@cybersentinal.io
                  </p>
                </div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 mb-2" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">SOC Manager</p>
                <p className="text-xs leading-none text-muted-foreground">
                  admin@cybersentinal.io
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
