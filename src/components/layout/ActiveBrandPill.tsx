import { useBrands } from "@/context/BrandsContext";
import { PlatformList } from "@/components/PlatformIcon";
import { Link } from "react-router-dom";

export function ActiveBrandPill() {
  const { activeBrand } = useBrands();
  return (
    <Link
      to={`/brands/${activeBrand.id}`}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1 text-xs shadow-sm transition-smooth hover:bg-muted/50"
    >
      <span className={`flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br ${activeBrand.color} text-[9px] font-bold text-white`}>
        {activeBrand.initials}
      </span>
      <span className="font-medium">{activeBrand.name}</span>
      <span className="text-muted-foreground">·</span>
      <PlatformList platforms={activeBrand.platforms} className="!gap-1" />
    </Link>
  );
}
