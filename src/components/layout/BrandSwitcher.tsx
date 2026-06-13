import { Check, ChevronsUpDown, Plus, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useBrands } from "@/context/BrandsContext";
import { PlatformList } from "@/components/PlatformIcon";

export function BrandSwitcher() {
  const { brands, activeBrand, setActiveBrandId } = useBrands();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const filtered = brands.filter((b) => b.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-2.5 text-left text-sm font-medium shadow-sm transition-smooth hover:bg-muted/40"
          aria-label="Switch brand"
        >
          <span className={`flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br ${activeBrand.color} text-[10px] font-bold text-white`}>
            {activeBrand.initials}
          </span>
          <span className="hidden max-w-[140px] truncate sm:inline">{activeBrand.name}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[320px] rounded-xl p-0">
        <div className="border-b border-border p-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find brand…" className="h-8 rounded-lg border-0 bg-muted/50 pl-8 text-sm" />
          </div>
        </div>
        <div className="max-h-72 overflow-y-auto p-1.5">
          {filtered.map((b) => {
            const active = b.id === activeBrand.id;
            return (
              <button
                key={b.id}
                onClick={() => { setActiveBrandId(b.id); setOpen(false); navigate(`/brands/${b.id}`); }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-smooth hover:bg-muted/60 ${active ? "bg-accent/60" : ""}`}
              >
                <span className={`flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br ${b.color} text-[10px] font-bold text-white`}>{b.initials}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium leading-none">{b.name}</p>
                  <p className="mt-1 truncate text-[11px] text-muted-foreground">{b.industry}</p>
                </div>
                <PlatformList platforms={b.platforms} />
                {active && <Check className="ml-1 h-4 w-4 text-primary" />}
              </button>
            );
          })}
          {filtered.length === 0 && <p className="px-2 py-6 text-center text-xs text-muted-foreground">No brands found</p>}
        </div>
        <div className="border-t border-border p-1.5">
          <button
            onClick={() => { setOpen(false); navigate("/brands"); }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-primary transition-smooth hover:bg-accent/60"
          >
            <Plus className="h-4 w-4" /> Manage brands
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
