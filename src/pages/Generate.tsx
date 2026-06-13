import { useState } from "react";
import { Sparkles, Copy, RefreshCw, Instagram, Music2, Linkedin, Wand2, Hash, Lightbulb, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { toast } from "sonner";
import { useBrands } from "@/context/BrandsContext";
import { ActiveBrandPill } from "@/components/layout/ActiveBrandPill";

const platforms = [
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "tiktok", label: "TikTok", icon: Music2 },
  { id: "linkedin", label: "LinkedIn", icon: Linkedin },
];
const types = ["Post", "Reel", "Story", "Carousel"];

const sampleCaptions = [
  "Mondays don't deserve mediocre coffee ☕ Slide in for the smoothest cold brew in town — first 20 customers get a free pastry on us.",
  "Behind every great morning is a barista who remembers your order. Tag the one who knows yours by heart.",
  "Tiny ritual, big mood. Pull up, take a sip, breathe out. We've got your seat ready.",
];
const sampleHooks = [
  "I tried 17 coffee shops in 30 days. This one made me quit the rest.",
  "POV: you finally found a café that's actually quiet on a Sunday.",
  "Stop scrolling — your new favourite latte is 5 minutes away.",
];
const sampleHashtags = ["#coffeelover", "#thirdwavecoffee", "#cafelife", "#mumbaifoodie", "#smallbusiness", "#coldbrewseason", "#latteart", "#mondaymood"];
const sampleReels = [
  "Day-in-the-life of a barista — speed-up edit with trending audio",
  "Before/after of our new seasonal menu reveal",
  "Customer reaction taste test, on-camera, raw audio",
];

export default function Generate() {
  const { activeBrand } = useBrands();
  const [platform, setPlatform] = useState("instagram");
  const [type, setType] = useState("Post");
  const [loading, setLoading] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [brief, setBrief] = useState("A cozy specialty coffee shop in Bandra serving cold brews & pastries");
  const [audience, setAudience] = useState("22–35, urban professionals, weekend creatives");

  const generate = () => {
    if (!brief.trim()) { toast.error("Add a brand description first"); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setHasResult(true);
      toast.success(`Generated ${type.toLowerCase()} ideas for ${platform}`);
    }, 1100);
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="AI Content Generator"
        subtitle={`Generating for ${activeBrand.name} — ${activeBrand.industry}.`}
        actions={<ActiveBrandPill />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Input panel */}
        <Card className="rounded-2xl border-border/70 p-6 shadow-card lg:col-span-2 lg:sticky lg:top-24 lg:self-start">
          <div className="mb-5 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <Wand2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <h3 className="text-base font-semibold">Brief</h3>
          </div>

          <div className="space-y-5">
            <div>
              <Label className="text-xs font-medium">Brand description</Label>
              <Textarea
                rows={3}
                placeholder="A cozy specialty coffee shop in Bandra serving cold brews & pastries…"
                className="mt-1.5 rounded-xl resize-none"
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
              />
            </div>
            <div>
              <Label className="text-xs font-medium">Target audience</Label>
              <Input
                placeholder="e.g. 22–35, urban professionals, weekend creatives"
                className="mt-1.5 h-10 rounded-xl"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
              />
            </div>

            <div>
              <Label className="text-xs font-medium">Platform</Label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {platforms.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-xs font-medium transition-smooth ${
                      platform === p.id
                        ? "border-primary bg-accent text-accent-foreground shadow-sm"
                        : "border-border bg-background hover:bg-muted/50"
                    }`}
                  >
                    <p.icon className="h-4 w-4" />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium">Content type</Label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {types.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-smooth ${
                      type === t
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:bg-muted/70"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={generate}
              disabled={loading}
              className="h-11 w-full rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:opacity-90"
            >
              {loading ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate content
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Output */}
        <div className="space-y-5 lg:col-span-3">
          {loading ? (
            <SkeletonResults />
          ) : hasResult ? (
            <>
              <ResultGroup
                icon={Quote}
                title="Captions"
                accent="primary"
                items={sampleCaptions}
                onCopy={copy}
                onRegenerate={generate}
              />
              <ResultGroup
                icon={Lightbulb}
                title="Hooks"
                accent="secondary"
                items={sampleHooks}
                onCopy={copy}
                onRegenerate={generate}
              />

              <Card className="rounded-2xl border-border/70 p-6 shadow-card">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent">
                      <Hash className="h-3.5 w-3.5 text-accent-foreground" />
                    </div>
                    <h3 className="text-sm font-semibold">Hashtags</h3>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => copy(sampleHashtags.join(" "))} className="h-8 text-xs">
                    <Copy className="mr-1 h-3 w-3" /> Copy all
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sampleHashtags.map((h) => (
                    <Badge
                      key={h}
                      variant="secondary"
                      className="cursor-pointer rounded-md bg-muted text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
                      onClick={() => copy(h)}
                    >
                      {h}
                    </Badge>
                  ))}
                </div>
              </Card>

              <ResultGroup
                icon={Sparkles}
                title="Reel ideas"
                accent="primary"
                items={sampleReels}
                onCopy={copy}
                onRegenerate={generate}
                compact
              />
            </>
          ) : (
            <Card className="rounded-2xl border-border/70 p-12 text-center shadow-card">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent">
                <Sparkles className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="text-base font-semibold">Ready when you are</h3>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                Fill in your brief on the left and hit "Generate content" to see AI-crafted captions, hooks and hashtags appear here.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultGroup({
  icon: Icon,
  title,
  items,
  onCopy,
  onRegenerate,
  accent,
  compact,
}: {
  icon: any;
  title: string;
  items: string[];
  onCopy: (s: string) => void;
  onRegenerate: () => void;
  accent: "primary" | "secondary";
  compact?: boolean;
}) {
  return (
    <Card className="rounded-2xl border-border/70 p-6 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${accent === "primary" ? "bg-accent" : "bg-secondary/10"}`}>
            <Icon className={`h-3.5 w-3.5 ${accent === "primary" ? "text-accent-foreground" : "text-secondary"}`} />
          </div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <Badge variant="secondary" className="rounded-md bg-muted text-[10px] font-medium text-muted-foreground">
            {items.length}
          </Badge>
        </div>
        <Button size="sm" variant="ghost" onClick={onRegenerate} className="h-8 text-xs">
          <RefreshCw className="mr-1 h-3 w-3" /> Regenerate
        </Button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="group flex items-start gap-3 rounded-xl border border-transparent bg-muted/40 p-4 transition-smooth hover:border-border hover:bg-background"
          >
            <p className={`flex-1 text-sm leading-relaxed text-foreground ${compact ? "" : ""}`}>{item}</p>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onCopy(item)}
              className="h-7 w-7 shrink-0 opacity-0 transition-smooth group-hover:opacity-100"
            >
              <Copy className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function SkeletonResults() {
  return (
    <div className="space-y-5">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="rounded-2xl border-border/70 p-6 shadow-card">
          <div className="mb-4 h-5 w-32 animate-pulse rounded bg-muted" />
          <div className="space-y-2">
            {[1, 2, 3].map((j) => (
              <div key={j} className="h-16 animate-pulse rounded-xl bg-muted/60" />
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}