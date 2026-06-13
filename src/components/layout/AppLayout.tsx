import { Outlet, useNavigate } from "react-router-dom";
import { Bell, Command, Search, Sparkles, CalendarDays, CheckCircle2 } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BrandSwitcher } from "./BrandSwitcher";
import { BrandsProvider, useBrands } from "@/context/BrandsContext";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useEffect, useRef, useState } from "react";

function HeaderInner() {
  const navigate = useNavigate();
  const { brands, setActiveBrandId } = useBrands();
  const [q, setQ] = useState("");
  const [openSearch, setOpenSearch] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [unread, setUnread] = useState(3);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpenSearch(true);
      }
      if (e.key === "Escape") setOpenSearch(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const matches = q.trim()
    ? brands.filter((b) => `${b.name} ${b.industry}`.toLowerCase().includes(q.toLowerCase())).slice(0, 6)
    : [];

  const jump = (id: string) => {
    setActiveBrandId(id);
    setOpenSearch(false);
    setQ("");
    navigate(`/brands/${id}`);
  };

  const notifications = [
    { id: 1, icon: Sparkles, title: "Auto-plan finished", text: "30 days planned for Brew & Beam", time: "2m" },
    { id: 2, icon: CheckCircle2, title: "Post published", text: "Cold brew launch went live on Instagram", time: "1h" },
    { id: 3, icon: CalendarDays, title: "Schedule reminder", text: "5 posts queued for tomorrow", time: "3h" },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/85 px-3 backdrop-blur-md md:px-5">
      <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
      <div className="mx-1 h-5 w-px bg-border" />
      <BrandSwitcher />

      <div className="relative ml-3 hidden max-w-sm flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpenSearch(true); }}
          onFocus={() => setOpenSearch(true)}
          onBlur={() => setTimeout(() => setOpenSearch(false), 150)}
          placeholder="Search brands, posts, drafts…"
          className="h-9 rounded-lg border-border bg-muted/40 pl-9 pr-14 text-sm"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-flex">
          <Command className="h-2.5 w-2.5" />K
        </kbd>

        {openSearch && q.trim() && (
          <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-xl border border-border bg-popover shadow-elegant">
            {matches.length === 0 ? (
              <p className="px-3 py-4 text-center text-xs text-muted-foreground">No matches for "{q}"</p>
            ) : (
              <div className="max-h-72 overflow-y-auto p-1.5">
                {matches.map((b) => (
                  <button
                    key={b.id}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => jump(b.id)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-smooth hover:bg-muted/60"
                  >
                    <span className={`flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br ${b.color} text-[10px] font-bold text-white`}>{b.initials}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium leading-none">{b.name}</p>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">{b.industry}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <Popover open={notifOpen} onOpenChange={(o) => { setNotifOpen(o); if (o) setUnread(0); }}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-lg" aria-label="Notifications">
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-destructive-foreground">
                  {unread}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[320px] rounded-xl p-0">
            <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
              <p className="text-sm font-semibold">Notifications</p>
              <button onClick={() => setNotifOpen(false)} className="text-[11px] text-muted-foreground hover:text-foreground">Close</button>
            </div>
            <div className="max-h-80 overflow-y-auto p-1.5">
              {notifications.map((n) => (
                <div key={n.id} className="flex items-start gap-2.5 rounded-lg px-2 py-2.5 transition-smooth hover:bg-muted/60">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent">
                    <n.icon className="h-3.5 w-3.5 text-accent-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold">{n.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{n.text}</p>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{n.time}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-1.5">
              <button onClick={() => { setNotifOpen(false); navigate("/settings"); }} className="w-full rounded-lg px-2 py-2 text-xs font-medium text-primary hover:bg-accent/60">
                Notification settings
              </button>
            </div>
          </PopoverContent>
        </Popover>
        <Avatar onClick={() => navigate("/settings")} className="h-8 w-8 cursor-pointer border border-border">
          <AvatarFallback className="bg-gradient-primary text-[11px] font-semibold text-primary-foreground">AD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

export default function AppLayout() {
  return (
    <BrandsProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background">
          <AppSidebar />
          <div className="flex flex-1 flex-col">
            <HeaderInner />
            <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
              <Outlet />
            </main>
          </div>
        </div>
      </SidebarProvider>
    </BrandsProvider>
  );
}
