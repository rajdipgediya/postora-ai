import { ChevronLeft, ChevronRight, Sparkles, Plus, Instagram, Music2, Linkedin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useBrands } from "@/context/BrandsContext";
import { ActiveBrandPill } from "@/components/layout/ActiveBrandPill";

type Status = "Draft" | "Scheduled" | "Posted";
const statusStyle: Record<Status, string> = {
  Draft: "bg-muted text-muted-foreground",
  Scheduled: "bg-secondary/10 text-secondary",
  Posted: "bg-success/10 text-success",
};
const platformIcon = { ig: Instagram, tt: Music2, li: Linkedin };

const events: Record<number, { title: string; status: Status; platform: keyof typeof platformIcon }[]> = {
  3: [{ title: "Cold brew launch", status: "Posted", platform: "ig" }],
  5: [{ title: "Behind the bar reel", status: "Posted", platform: "tt" }],
  9: [
    { title: "Customer story", status: "Scheduled", platform: "ig" },
    { title: "Hiring post", status: "Draft", platform: "li" },
  ],
  12: [{ title: "Weekend specials", status: "Scheduled", platform: "ig" }],
  14: [{ title: "Founder Q&A", status: "Draft", platform: "li" }],
  18: [{ title: "Recipe carousel", status: "Scheduled", platform: "ig" }],
  21: [
    { title: "Reel: latte art", status: "Scheduled", platform: "tt" },
    { title: "Quote post", status: "Draft", platform: "ig" },
  ],
  25: [{ title: "Monthly recap", status: "Draft", platform: "li" }],
  28: [{ title: "New menu reveal", status: "Scheduled", platform: "ig" }],
};

export default function CalendarPage() {
  const { activeBrand } = useBrands();
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const today = new Date();
  const [monthIdx, setMonthIdx] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const navigate = useNavigate();

  const firstWeekday = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const days = Array.from({ length: totalCells }, (_, i) => {
    const d = i - firstWeekday + 1;
    return d >= 1 && d <= daysInMonth ? d : 0;
  });
  const isToday = (d: number) =>
    d === today.getDate() && monthIdx === today.getMonth() && year === today.getFullYear();

  const goToday = () => { setMonthIdx(today.getMonth()); setYear(today.getFullYear()); };
  const newPostOn = (d: number) => {
    const iso = new Date(year, monthIdx, d).toISOString().slice(0, 10);
    toast.success(`New post for ${iso}`);
    navigate("/studio");
  };

  const prevMonth = () => {
    if (monthIdx === 0) { setMonthIdx(11); setYear(year - 1); } else setMonthIdx(monthIdx - 1);
  };
  const nextMonth = () => {
    if (monthIdx === 11) { setMonthIdx(0); setYear(year + 1); } else setMonthIdx(monthIdx + 1);
  };
  const autoPlan = () => {
    toast.loading("Auto-planning 30 days…", { id: "auto" });
    setTimeout(() => toast.success("Calendar filled with 30 days of posts", { id: "auto" }), 1300);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Content calendar"
        subtitle={`Plan & schedule posts for ${activeBrand.name}.`}
        actions={
          <>
            <ActiveBrandPill />
            <Button onClick={() => navigate("/studio")} variant="outline" className="h-10 rounded-xl">
              <Plus className="mr-2 h-4 w-4" /> New post
            </Button>
            <Button onClick={autoPlan} className="h-10 rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:opacity-90">
              <Sparkles className="mr-2 h-4 w-4" /> Auto-plan 30 days
            </Button>
          </>
        }
      />

      <Card className="overflow-hidden rounded-2xl border-border/70 shadow-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Button onClick={prevMonth} size="icon" variant="ghost" className="h-8 w-8">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="text-base font-semibold">{months[monthIdx]} {year}</h3>
            <Button onClick={nextMonth} size="icon" variant="ghost" className="h-8 w-8">
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button onClick={goToday} size="sm" variant="ghost" className="ml-2 h-8 rounded-lg text-xs">Today</Button>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <LegendDot color="bg-muted-foreground/40" label="Draft" />
            <LegendDot color="bg-secondary" label="Scheduled" />
            <LegendDot color="bg-success" label="Posted" />
          </div>
        </div>

        <div className="grid grid-cols-7 border-b border-border bg-muted/30">
          {weekdays.map((d) => (
            <div key={d} className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {days.map((d, i) => {
            const valid = d > 0;
            const dayEvents = valid ? events[d] || [] : [];
            return (
              <div
                key={i}
                className={`group relative min-h-[110px] border-b border-r border-border p-2 transition-smooth hover:bg-muted/30 ${
                  !valid ? "bg-muted/20" : ""
                }`}
              >
                {valid && (
                  <>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                          isToday(d) ? "bg-primary text-primary-foreground" : "text-foreground"
                        }`}
                      >
                        {d}
                      </span>
                      <button
                        onClick={() => newPostOn(d)}
                        className="hidden h-5 w-5 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground group-hover:flex"
                        aria-label="New post"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="space-y-1">
                      {dayEvents.map((e, j) => {
                        const Icon = platformIcon[e.platform];
                        return (
                          <div
                            key={j}
                            onClick={() => navigate("/studio")}
                            className="cursor-pointer rounded-md bg-background p-1.5 text-[11px] shadow-sm ring-1 ring-border transition-smooth hover:shadow-card"
                          >
                            <div className="flex items-center gap-1">
                              <Icon className="h-3 w-3 text-muted-foreground" />
                              <span className="truncate font-medium">{e.title}</span>
                            </div>
                            <Badge className={`mt-1 rounded px-1.5 py-0 text-[9px] font-medium ${statusStyle[e.status]}`} variant="secondary">
                              {e.status}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-muted-foreground">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {label}
    </div>
  );
}