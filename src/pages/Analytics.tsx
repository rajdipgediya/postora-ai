import { TrendingUp, Users, Heart, Eye, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { useBrands } from "@/context/BrandsContext";
import { ActiveBrandPill } from "@/components/layout/ActiveBrandPill";

const stats = [
  { label: "Followers", value: "12,482", delta: "+8.2%", icon: Users },
  { label: "Engagement", value: "6.4%", delta: "+1.2%", icon: Heart },
  { label: "Reach", value: "92.4K", delta: "+24%", icon: Eye },
  { label: "Profile visits", value: "3,210", delta: "+11%", icon: TrendingUp },
];
const followers = [12, 18, 22, 19, 28, 32, 30, 38, 45, 42, 50, 58];
const engagement = [3.2, 3.8, 4.1, 3.9, 4.6, 5.2, 5.0, 5.7, 6.1, 5.9, 6.3, 6.4];
const topPosts = [
  { title: "5 morning habits that doubled my coffee shop sales", reach: "24.1K", engagement: "9.8%" },
  { title: "POV: you finally found a quiet study café", reach: "18.6K", engagement: "8.4%" },
  { title: "Behind the bar — making cold brew in 60 seconds", reach: "14.2K", engagement: "7.1%" },
  { title: "Customer story: meet Riya, our regular for 3 years", reach: "10.8K", engagement: "6.7%" },
];

export default function Analytics() {
  const { activeBrand } = useBrands();
  const [range, setRange] = useState("30d");
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Analytics" subtitle={`Performance for ${activeBrand.name}.`} actions={
        <div className="flex items-center gap-2">
          <ActiveBrandPill />
          <div className="flex rounded-xl border border-border bg-background p-1">
          {["7d", "30d", "90d"].map((p) => (
            <button key={p} onClick={() => setRange(p)} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-smooth ${range === p ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>{p}</button>
          ))}
          </div>
        </div>
      } />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="rounded-2xl border-border/70 p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent"><s.icon className="h-4 w-4 text-accent-foreground" /></div>
              <Badge variant="secondary" className="rounded-md bg-success/10 text-[10px] font-semibold text-success hover:bg-success/10">{s.delta}</Badge>
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard title="Followers growth" subtitle="Last 12 weeks" data={followers} suffix="" color="primary" />
        <ChartCard title="Engagement rate" subtitle="Last 12 weeks" data={engagement} suffix="%" color="secondary" />
      </div>
      <Card className="mt-6 rounded-2xl border-border/70 p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between">
          <div><h3 className="text-base font-semibold">Top performing posts</h3><p className="text-xs text-muted-foreground">Sorted by engagement rate</p></div>
          <Button onClick={() => toast.info("Full report coming soon")} variant="ghost" size="sm" className="text-xs">View all <ArrowUpRight className="ml-1 h-3 w-3" /></Button>
        </div>
        <div className="space-y-1">
          {topPosts.map((p, i) => (
            <div key={i} className="flex items-center gap-4 rounded-xl px-3 py-3 transition-smooth hover:bg-muted/50">
              <span className="w-6 text-sm font-bold text-muted-foreground">{i + 1}</span>
              <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-soft" />
              <p className="min-w-0 flex-1 truncate text-sm font-medium">{p.title}</p>
              <div className="hidden text-right sm:block"><p className="text-sm font-semibold">{p.reach}</p><p className="text-[10px] text-muted-foreground">reach</p></div>
              <div className="text-right"><p className="text-sm font-semibold text-success">{p.engagement}</p><p className="text-[10px] text-muted-foreground">engagement</p></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ChartCard({ title, subtitle, data, suffix, color }: { title: string; subtitle: string; data: number[]; suffix: string; color: "primary" | "secondary" }) {
  const max = Math.max(...data); const min = Math.min(...data); const w = 100; const h = 40;
  const points = data.map((d, i) => { const x = (i / (data.length - 1)) * w; const y = h - ((d - min) / (max - min || 1)) * h; return `${x},${y}`; }).join(" ");
  const stroke = color === "primary" ? "hsl(var(--primary))" : "hsl(var(--secondary))";
  const fillId = `fill-${color}`;
  return (
    <Card className="rounded-2xl border-border/70 p-6 shadow-card">
      <div className="mb-4 flex items-end justify-between">
        <div><h3 className="text-sm font-semibold">{title}</h3><p className="text-xs text-muted-foreground">{subtitle}</p></div>
        <p className="text-2xl font-bold tracking-tight">{data[data.length - 1]}{suffix}</p>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-32 w-full" preserveAspectRatio="none">
        <defs><linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={stroke} stopOpacity="0.25" /><stop offset="100%" stopColor={stroke} stopOpacity="0" /></linearGradient></defs>
        <polygon points={`0,${h} ${points} ${w},${h}`} fill={`url(#${fillId})`} />
        <polyline points={points} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </Card>
  );
}
