import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Plus, Search, ArrowUpRight, MoreHorizontal, Pause, Play, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { PageHeader } from "@/components/layout/PageHeader";
import { useBrands } from "@/context/BrandsContext";
import { PlatformList } from "@/components/PlatformIcon";
import { toast } from "sonner";

const fmt = (n: number) => n >= 1000 ? `${(n/1000).toFixed(1)}K` : `${n}`;

export default function Brands() {
  const { brands, setActiveBrandId, addBrand, removeBrand, setBrandStatus } = useBrands();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");

  useEffect(() => {
    if (params.get("new") === "1") { setOpen(true); params.delete("new"); setParams(params, { replace: true }); }
  }, [params, setParams]);

  const filtered = brands.filter((b) => `${b.name} ${b.industry}`.toLowerCase().includes(q.toLowerCase()));

  const create = () => {
    if (!name.trim()) return toast.error("Brand name required");
    addBrand({ name: name.trim(), industry: industry.trim() || "—" });
    toast.success(`${name} added`);
    setName(""); setIndustry(""); setOpen(false);
  };

  const openBrand = (id: string) => { setActiveBrandId(id); navigate(`/brands/${id}`); };

  const togglePause = (id: string, current: string) => {
    const next = current === "Paused" ? "Active" : "Paused";
    setBrandStatus(id, next as any);
    toast.success(`Brand ${next === "Paused" ? "paused" : "reactivated"}`);
  };
  const remove = (id: string, name: string) => {
    removeBrand(id);
    toast.success(`${name} removed`);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Brands"
        subtitle="Every account you manage, in one place."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:opacity-90">
                <Plus className="mr-2 h-4 w-4" /> Add new brand
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl">
              <DialogHeader><DialogTitle>Add a new brand</DialogTitle></DialogHeader>
              <div className="space-y-4 py-2">
                <div><Label className="text-xs">Brand name</Label><Input value={name} onChange={(e)=>setName(e.target.value)} placeholder="e.g. Halo Skincare" className="mt-1.5 h-10 rounded-xl" autoFocus /></div>
                <div><Label className="text-xs">Industry</Label><Input value={industry} onChange={(e)=>setIndustry(e.target.value)} placeholder="e.g. Beauty" className="mt-1.5 h-10 rounded-xl" /></div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={()=>setOpen(false)} className="rounded-xl">Cancel</Button>
                <Button onClick={create} className="rounded-xl bg-gradient-primary text-primary-foreground hover:opacity-90">Create brand</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card className="rounded-2xl border-border/70 shadow-card">
        <div className="flex items-center justify-between gap-3 border-b border-border p-4">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search brands…" className="h-9 rounded-lg border-border bg-muted/40 pl-9 text-sm" />
          </div>
          <p className="text-xs text-muted-foreground">{filtered.length} of {brands.length} brands</p>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[260px]">Brand</TableHead>
              <TableHead>Platforms</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Followers</TableHead>
              <TableHead className="text-right">Engagement</TableHead>
              <TableHead>Last updated</TableHead>
              <TableHead className="w-[120px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((b) => (
              <TableRow key={b.id} className="cursor-pointer" onClick={() => openBrand(b.id)}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${b.color} text-xs font-bold text-white shadow-sm`}>{b.initials}</span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{b.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{b.industry}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell><PlatformList platforms={b.platforms} /></TableCell>
                <TableCell>
                  <Badge variant="secondary" className={`rounded-md text-[10px] font-medium ${
                    b.status === "Active" ? "bg-success/10 text-success hover:bg-success/10"
                    : b.status === "Paused" ? "bg-muted text-muted-foreground"
                    : "bg-warning/10 text-warning hover:bg-warning/10"
                  }`}>{b.status}</Badge>
                </TableCell>
                <TableCell className="text-right text-sm font-semibold tabular-nums">{fmt(b.followers)}</TableCell>
                <TableCell className="text-right text-sm font-semibold tabular-nums">{b.engagement}%</TableCell>
                <TableCell className="text-xs text-muted-foreground">{b.updatedAt}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1" onClick={(e)=>e.stopPropagation()}>
                    <Button asChild size="sm" variant="ghost" className="h-8 text-xs">
                      <Link to={`/brands/${b.id}`} onClick={() => setActiveBrandId(b.id)}>Open <ArrowUpRight className="ml-1 h-3 w-3" /></Link>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-8 w-8" aria-label="More">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem onClick={() => togglePause(b.id, b.status)}>
                          {b.status === "Paused"
                            ? (<><Play className="mr-2 h-3.5 w-3.5" /> Reactivate</>)
                            : (<><Pause className="mr-2 h-3.5 w-3.5" /> Pause brand</>)}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => remove(b.id, b.name)} className="text-destructive focus:text-destructive">
                          <Trash2 className="mr-2 h-3.5 w-3.5" /> Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-12 text-center text-sm text-muted-foreground">
                  No brands match "{q}". <button onClick={()=>setQ("")} className="text-primary hover:underline">Clear search</button>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
