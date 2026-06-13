import { ArrowUpRight, Sparkles, TrendingUp, Users, Heart, Building2, Plus, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { Link, useNavigate } from "react-router-dom";
import { useBrands } from "@/context/BrandsContext";
import { PlatformList } from "@/components/PlatformIcon";

const fmt = (n: number) => n >= 1000 ? `${(n/1000).toFixed(1)}K` : `${n}`;

export default function Dashboard() {
  const { brands, setActiveBrandId } = useBrands();
  const navigate = useNavigate();

  const totalBrands = brands.length;
  const totalFollowers = brands.reduce((s, b) => s + b.followers, 0);
  const totalPosts = brands.reduce((s, b) => s + b.postsThisMonth, 0);
  const totalScheduled = brands.reduce((s, b) => s + b.scheduled, 0);
  const avgEng = (brands.reduce((s, b) => s + b.engagement, 0) / brands.length).toFixed(1);
  const active = brands.filter((b) => b.status === "Active").length;

  const stats = [
    { label: "Brands managed", value: String(totalBrands), sub: `${active} active`, icon: Building2 },
    { label: "Posts (30d)", value: String(totalPosts), sub: `${totalScheduled} scheduled`, icon: Sparkles },
    { label: "Total followers", value: fmt(totalFollowers), sub: "+8.2% this month", icon: Users },
    { label: "Avg engagement", value: `${avgEng}%`, sub: "+0.6% vs last month", icon: Heart },
  ];

  const open = (id: string) => { setActiveBrandId(id); navigate(`/brands/${id}`); };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Welcome back, Admin"
        subtitle={`Managing ${totalBrands} brands across ${new Set(brands.flatMap(b=>b.platforms)).size} platforms.`}
        actions={
          <>
            <Button asChild variant="outline" className="h-10 rounded-xl">
              <Link to="/brands"><Building2 className="mr-2 h-4 w-4" /> All brands</Link>
            </Button>
            <Button onClick={() => navigate("/brands?new=1")} className="h-10 rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:opacity-90">
              <Plus className="mr-2 h-4 w-4" /> Add brand
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl border-border/70 p-5 shadow-card transition-smooth hover:shadow-elegant">
            <div className="flex items-start justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
                <s.icon className="h-4 w-4 text-accent-foreground" />
              </div>
              <Badge variant="secondary" className="rounded-md bg-success/10 text-[10px] font-semibold text-success hover:bg-success/10">
                <TrendingUp className="mr-0.5 h-3 w-3" /> live
              </Badge>
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-2 text-[11px] text-muted-foreground">{s.sub}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Brand portfolio</h2>
          <p className="text-xs text-muted-foreground">Click any brand to open its workspace.</p>
        </div>
        <Button asChild variant="ghost" size="sm" className="text-xs">
          <Link to="/brands">View as table <ArrowUpRight className="ml-1 h-3 w-3" /></Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((b) => (
          <Card key={b.id} className="group rounded-2xl border-border/70 p-5 shadow-card transition-smooth hover:-translate-y-0.5 hover:shadow-elegant">
            <div className="flex items-start gap-3">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${b.color} text-sm font-bold text-white shadow-sm`}>
                {b.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-sm font-semibold">{b.name}</h3>
                  <StatusDot status={b.status} />
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{b.industry}</p>
              </div>
              <PlatformList platforms={b.platforms} />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <Stat label="Followers" value={fmt(b.followers)} />
              <Stat label="Engage" value={`${b.engagement}%`} />
              <Stat label="Posts" value={String(b.postsThisMonth)} />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Activity className="h-3 w-3" /> {b.lastActivity}
              </span>
              <div className="flex items-center gap-1">
                <Button onClick={() => { open(b.id); navigate("/generate"); }} size="sm" variant="ghost" className="h-7 rounded-md px-2 text-xs">
                  <Sparkles className="mr-1 h-3 w-3" /> Generate
                </Button>
                <Button onClick={() => open(b.id)} size="sm" className="h-7 rounded-md bg-foreground px-2.5 text-xs text-background hover:bg-foreground/90">
                  Open
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/40 px-2 py-2">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums">{value}</p>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const tone =
    status === "Active" ? "bg-success" : status === "Paused" ? "bg-muted-foreground/50" : "bg-warning";
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
      <span className={`h-1.5 w-1.5 rounded-full ${tone}`} /> {status}
    </span>
  );
}
