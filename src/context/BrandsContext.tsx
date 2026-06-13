import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type Platform = "instagram" | "tiktok" | "linkedin" | "youtube" | "x";
export type BrandStatus = "Active" | "Paused" | "Onboarding";

export type Brand = {
  id: string;
  name: string;
  industry: string;
  initials: string;
  color: string;
  platforms: Platform[];
  status: BrandStatus;
  followers: number;
  engagement: number;
  postsThisMonth: number;
  scheduled: number;
  lastActivity: string;
  updatedAt: string;
};

const seed: Brand[] = [
  { id: "brew-beam", name: "Brew & Beam", industry: "Specialty café", initials: "BB", color: "from-amber-500 to-orange-600",
    platforms: ["instagram", "tiktok"], status: "Active", followers: 12482, engagement: 6.4, postsThisMonth: 18, scheduled: 6, lastActivity: "2h ago", updatedAt: "Apr 28" },
  { id: "ironhouse", name: "Ironhouse Gym", industry: "Fitness", initials: "IH", color: "from-rose-500 to-red-600",
    platforms: ["instagram", "youtube", "tiktok"], status: "Active", followers: 28310, engagement: 5.1, postsThisMonth: 22, scheduled: 9, lastActivity: "5h ago", updatedAt: "Apr 29" },
  { id: "northvine", name: "Northvine Realty", industry: "Real estate", initials: "NV", color: "from-emerald-500 to-teal-600",
    platforms: ["instagram", "linkedin"], status: "Active", followers: 4820, engagement: 3.8, postsThisMonth: 9, scheduled: 4, lastActivity: "Yesterday", updatedAt: "Apr 27" },
  { id: "lumen-studio", name: "Lumen Studio", industry: "Design agency", initials: "LS", color: "from-indigo-500 to-violet-600",
    platforms: ["instagram", "linkedin", "x"], status: "Active", followers: 9210, engagement: 4.6, postsThisMonth: 14, scheduled: 7, lastActivity: "1d ago", updatedAt: "Apr 26" },
  { id: "kettle-co", name: "Kettle & Co.", industry: "DTC kitchenware", initials: "KC", color: "from-sky-500 to-cyan-600",
    platforms: ["instagram", "tiktok", "youtube"], status: "Paused", followers: 6730, engagement: 2.9, postsThisMonth: 4, scheduled: 0, lastActivity: "5d ago", updatedAt: "Apr 21" },
  { id: "pawpark", name: "Paw Park", industry: "Pet services", initials: "PP", color: "from-fuchsia-500 to-pink-600",
    platforms: ["instagram", "tiktok"], status: "Onboarding", followers: 1240, engagement: 7.2, postsThisMonth: 2, scheduled: 3, lastActivity: "Just now", updatedAt: "Apr 30" },
  { id: "agrogrown", name: "AgroGrown", industry: "Agriculture · Moringa & turmeric powders", initials: "AG", color: "from-green-600 to-lime-600",
    platforms: ["instagram", "youtube", "linkedin"], status: "Active", followers: 5420, engagement: 5.8, postsThisMonth: 11, scheduled: 5, lastActivity: "1h ago", updatedAt: "May 1" },
];

type Ctx = {
  brands: Brand[];
  activeBrand: Brand;
  setActiveBrandId: (id: string) => void;
  addBrand: (b: Pick<Brand, "name" | "industry">) => void;
  removeBrand: (id: string) => void;
  setBrandStatus: (id: string, status: BrandStatus) => void;
};

const BrandsContext = createContext<Ctx | null>(null);

export function BrandsProvider({ children }: { children: ReactNode }) {
  const [brands, setBrands] = useState<Brand[]>(seed);
  const [activeId, setActiveId] = useState<string>(seed[0].id);
  const activeBrand = useMemo(() => brands.find((b) => b.id === activeId) ?? brands[0], [brands, activeId]);

  const addBrand: Ctx["addBrand"] = ({ name, industry }) => {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    const palette = ["from-amber-500 to-orange-600","from-rose-500 to-red-600","from-emerald-500 to-teal-600","from-indigo-500 to-violet-600","from-sky-500 to-cyan-600","from-fuchsia-500 to-pink-600"];
    const color = palette[brands.length % palette.length];
    const next: Brand = {
      id: id || `brand-${brands.length + 1}`,
      name, industry, initials, color,
      platforms: ["instagram"], status: "Onboarding",
      followers: 0, engagement: 0, postsThisMonth: 0, scheduled: 0,
      lastActivity: "Just now", updatedAt: "Today",
    };
    setBrands((arr) => [next, ...arr]);
    setActiveId(next.id);
  };

  const removeBrand: Ctx["removeBrand"] = (id) => {
    setBrands((arr) => {
      const next = arr.filter((b) => b.id !== id);
      if (id === activeId && next.length) setActiveId(next[0].id);
      return next;
    });
  };

  const setBrandStatus: Ctx["setBrandStatus"] = (id, status) => {
    setBrands((arr) => arr.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  return (
    <BrandsContext.Provider value={{ brands, activeBrand, setActiveBrandId: setActiveId, addBrand, removeBrand, setBrandStatus }}>
      {children}
    </BrandsContext.Provider>
  );
}

export function useBrands() {
  const ctx = useContext(BrandsContext);
  if (!ctx) throw new Error("useBrands must be used within BrandsProvider");
  return ctx;
}

export const platformLabel: Record<Platform, string> = {
  instagram: "Instagram", tiktok: "TikTok", linkedin: "LinkedIn", youtube: "YouTube", x: "X",
};
