import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Sparkles, CalendarDays, PenSquare, BarChart3, Settings, Building2, Sparkle,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import { useBrands } from "@/context/BrandsContext";

const workspace = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Brands", url: "/brands", icon: Building2 },
];

const brandWork = [
  { title: "Generator", url: "/generate", icon: Sparkles },
  { title: "Calendar", url: "/calendar", icon: CalendarDays },
  { title: "Post Studio", url: "/studio", icon: PenSquare },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const account = [{ title: "Settings", url: "/settings", icon: Settings }];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();
  const { activeBrand } = useBrands();
  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  const renderItem = (item: { title: string; url: string; icon: any }) => (
    <SidebarMenuItem key={item.title}>
      <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
        <NavLink to={item.url} end={item.url === "/"} className="flex items-center gap-3">
          <item.icon className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && <span className="text-sm font-medium">{item.title}</span>}
        </NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-elegant">
            <Sparkle className="h-4 w-4 text-primary-foreground" fill="currentColor" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight">Postora</span>
              <span className="text-[10px] text-muted-foreground">Admin Console</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{workspace.map(renderItem)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>
            {collapsed ? "Brand" : `${activeBrand.name}`}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{brandWork.map(renderItem)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Admin</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{account.map(renderItem)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {!collapsed && (
        <SidebarFooter className="border-t border-sidebar-border p-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3">
            <div className="flex items-center gap-2">
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${activeBrand.color} text-[11px] font-bold text-white`}>
                {activeBrand.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">{activeBrand.name}</p>
                <p className="text-[10px] text-muted-foreground">{activeBrand.status} · {activeBrand.platforms.length} channels</p>
              </div>
            </div>
          </div>
        </SidebarFooter>
      )}
    </Sidebar>
  );
}
