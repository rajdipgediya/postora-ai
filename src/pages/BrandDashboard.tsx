import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Sparkles, ArrowUpRight, Users, Heart, BarChart3, CalendarDays, PenSquare, Image, Video, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { useBrands } from "@/context/BrandsContext";
import { PlatformList } from "@/components/PlatformIcon";

const fmt = (n: number) => n >= 1000 ? `${(n/1000).toFixed(1)}K` : `${n}`;

const recent = [
  { type: "Reel", title: "5 morning habits that boosted our weekday sales", icon: Video, time: "2h", status: "Posted" },
  { type: "Carousel", title: "Behind the bar — making cold brew in 60 seconds", icon: Image, time: "5h", status: "Scheduled" },
  { type: "Caption", title: "Open studio this Saturday — here's what's inside…", icon: FileText, time: "1d", status: "Draft" },
  { type: "Reel", title: "POV: you finally found a quiet study café", icon: Video, time: "2d", status: "Posted" },
];
const days = ["M","T","W","T","F","S","S"];
const counts = [2,1,3,0,2,1,0];

export default function BrandDashboard() {
  const { id } = useParams();
  const { brands, activeBrand, setActiveBrandId } = useBrands();
  const navigate = useNavigate();

  useEffect(() => { if (id && brands.find(b=>b.id===id)) setActiveBrandId(id); }, [id]);
  const brand = brands.find((b) => b.id === id);

  if (!brand) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center py-24 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
          <Sparkles className="h-6 w-6 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-semibold">Brand not found</h2>
        <p className="mt-1 text-sm text-muted-foreground">This brand may have been removed or the link is incorrect.</p>
        <Button onClick={() => navigate("/brands")} className="mt-5 h-10 rounded-xl bg-gradient-primary text-primary-foreground hover:opacity-90">
          Back to brands
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${brand.color} text-lg font-bold text-white shadow-elegant`}>
            {brand.initials}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{brand.name}</h1>
              <Badge variant="secondary" className="rounded-md bg-success/10 text-[10px] font-semibold text-success hover:bg-success/10">{brand.status}</Badge>
            </div>
            <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
              <span>{brand.industry}</span>
              <span>·</span>
              <PlatformList platforms={brand.platforms} className="!gap-1.5" />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" className="h-10 rounded-xl"><Link to="/calendar"><CalendarDays className="mr-2 h-4 w-4" /> Calendar</Link></Button>
          <Button asChild className="h-10 rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant hover:opacity-90">
            <Link to="/generate"><Sparkles className="mr-2 h-4 w-4" /> Generate content</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <Stat icon={Users} label="Followers" value={fmt(brand.followers)} delta="+8.2%" />
        <Stat icon={Heart} label="Engagement" value={`${brand.engagement}%`} delta="+1.2%" />
        <Stat icon={Sparkles} label="Posts (30d)" value={String(brand.postsThisMonth)} delta={`${brand.scheduled} scheduled`} />
        <Stat icon={BarChart3} label="Reach (30d)" value="92.4K" delta="+24%" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="rounded-2xl border-border/70 p-6 shadow-card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold">Recent posts</h3>
              <p className="text-xs text-muted-foreground">Latest activity for {brand.name}</p>
            </div>
            <Button variant="ghost" size="sm" asChild className="text-xs">
              <Link to="/studio">Studio <ArrowUpRight className="ml-1 h-3 w-3" /></Link>
            </Button>
          </div>
          <div className="space-y-1">
            {recent.map((p, i) => (
              <div key={i} onClick={() => navigate("/studio")} className="group flex cursor-pointer items-center gap-4 rounded-xl px-3 py-3 transition-smooth hover:bg-muted/50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-soft">
                  <p.icon className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{p.type} · {p.time} ago</p>
                </div>
                <Badge variant="secondary" className={`rounded-md text-[10px] font-medium ${
                  p.status === "Posted" ? "bg-success/10 text-success hover:bg-success/10"
                  : p.status === "Scheduled" ? "bg-secondary/10 text-secondary hover:bg-secondary/10"
                  : "bg-muted text-muted-foreground"
                }`}>{p.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-2xl border-border/70 p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold">This week</h3>
              <p className="text-xs text-muted-foreground">Scheduled per day</p>
            </div>
            <Button variant="ghost" size="sm" asChild className="text-xs"><Link to="/calendar">Open <ArrowUpRight className="ml-1 h-3 w-3" /></Link></Button>
          </div>
          <div className="space-y-2">
            {days.map((d, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-5 text-xs font-medium text-muted-foreground">{d}</span>
                <div className="flex flex-1 gap-1">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={j} className={`h-2 flex-1 rounded-full ${j < counts[i] ? (j === 0 ? "bg-primary" : j === 1 ? "bg-secondary" : "bg-primary-glow") : "bg-muted"}`} />
                  ))}
                </div>
                <span className="w-5 text-right text-xs font-semibold tabular-nums">{counts[i]}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button asChild size="sm" variant="outline" className="h-9 rounded-lg"><Link to="/studio"><PenSquare className="mr-1.5 h-3.5 w-3.5" /> Studio</Link></Button>
            <Button asChild size="sm" className="h-9 rounded-lg bg-foreground text-background hover:bg-foreground/90"><Link to="/generate"><Sparkles className="mr-1.5 h-3.5 w-3.5" /> AI Plan</Link></Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, delta }: { icon: any; label: string; value: string; delta: string }) {
  return (
    <Card className="rounded-2xl border-border/70 p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
          <Icon className="h-4 w-4 text-accent-foreground" />
        </div>
        <Badge variant="secondary" className="rounded-md bg-success/10 text-[10px] font-semibold text-success hover:bg-success/10">{delta}</Badge>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </Card>
  );
}
