import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Copy, Download, Hash, Sparkles, Image as ImageIcon, Save, CalendarClock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { PageHeader } from "@/components/layout/PageHeader";
import { useState } from "react";
import { toast } from "sonner";
import { useBrands } from "@/context/BrandsContext";
import { ActiveBrandPill } from "@/components/layout/ActiveBrandPill";

const suggestedTags = ["#coffeelover", "#cafelife", "#thirdwavecoffee", "#mumbaifoodie", "#smallbusiness", "#coldbrewseason"];

export default function Studio() {
  const { activeBrand } = useBrands();
  const [caption, setCaption] = useState(
    "Mondays don't deserve mediocre coffee ☕\n\nSlide in for the smoothest cold brew in town — first 20 customers get a free pastry on us.\n\nSee you at 8am sharp ✨"
  );
  const [improving, setImproving] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [time, setTime] = useState("09:00");

  const handle = activeBrand.id.replace(/-/g, "");

  const improve = () => {
    setImproving(true);
    setTimeout(() => {
      setCaption((c) => c + "\n\n☕ Tag a friend who needs this Monday boost!");
      setImproving(false);
      toast.success("Caption improved with AI");
    }, 900);
  };
  const insertTag = (t: string) => {
    setCaption((c) => (c.includes(t) ? c : c + " " + t));
    toast.success(`Added ${t}`);
  };
  const exportPost = () => {
    const blob = new Blob([caption], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${activeBrand.id}-caption.txt`; a.click();
    URL.revokeObjectURL(url);
    toast.success("Caption exported");
  };
  const saveDraft = () => toast.success("Draft saved");
  const confirmSchedule = () => {
    setScheduleOpen(false);
    toast.success(`Scheduled for ${date} at ${time}`);
  };
  const copyCaption = () => { navigator.clipboard.writeText(caption); toast.success("Caption copied"); };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Post studio"
        subtitle={`Editing for ${activeBrand.name}.`}
        actions={
          <>
            <ActiveBrandPill />
            <Button onClick={saveDraft} variant="outline" className="h-10 rounded-xl">
              <Save className="mr-2 h-4 w-4" /> Save draft
            </Button>
            <Button onClick={exportPost} variant="outline" className="h-10 rounded-xl">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
            <Popover open={scheduleOpen} onOpenChange={setScheduleOpen}>
              <PopoverTrigger asChild>
                <Button className="h-10 rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:opacity-90">
                  <CalendarClock className="mr-2 h-4 w-4" /> Schedule post
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-72 rounded-xl p-4">
                <p className="mb-3 text-sm font-semibold">Schedule post</p>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs">Date</Label>
                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 h-9 rounded-lg" />
                  </div>
                  <div>
                    <Label className="text-xs">Time</Label>
                    <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1.5 h-9 rounded-lg" />
                  </div>
                  <Button onClick={confirmSchedule} className="h-9 w-full rounded-lg bg-gradient-primary text-primary-foreground hover:opacity-90">
                    Confirm schedule
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card className="rounded-2xl border-border/70 p-6 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Caption</h3>
              <span className="text-xs text-muted-foreground">{caption.length} / 2200</span>
            </div>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={9}
              className="resize-none rounded-xl text-sm leading-relaxed"
            />
            <div className="mt-3 flex items-center justify-between">
              <Button onClick={improve} disabled={improving} size="sm" variant="ghost" className="h-8 text-xs">
                <Sparkles className="mr-1.5 h-3 w-3 text-primary" /> {improving ? "Improving…" : "Improve with AI"}
              </Button>
              <Button size="sm" variant="ghost" onClick={copyCaption} className="h-8 text-xs">
                <Copy className="mr-1.5 h-3 w-3" /> Copy
              </Button>
            </div>
          </Card>

          <Card className="rounded-2xl border-border/70 p-6 shadow-card">
            <div className="mb-3 flex items-center gap-2">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold">Hashtag suggestions</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {suggestedTags.map((t) => (
                <Badge
                  key={t}
                  onClick={() => insertTag(t)}
                  variant="secondary"
                  className="cursor-pointer rounded-md bg-muted text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  {t}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24 overflow-hidden rounded-2xl border-border/70 shadow-elegant">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${activeBrand.color}`} />
                <div className="text-xs">
                  <p className="font-semibold leading-none">{handle}</p>
                  <p className="mt-0.5 text-muted-foreground">{activeBrand.industry}</p>
                </div>
              </div>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="aspect-square bg-gradient-soft">
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <ImageIcon className="h-12 w-12 opacity-30" />
              </div>
            </div>
            <div className="px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5" />
                  <MessageCircle className="h-5 w-5" />
                  <Send className="h-5 w-5" />
                </div>
                <Bookmark className="h-5 w-5" />
              </div>
              <p className="mt-2 text-xs font-semibold">2,148 likes</p>
              <p className="mt-1 whitespace-pre-line text-xs leading-relaxed">
                <span className="font-semibold">{handle}</span> {caption}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">2 hours ago</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}