import { MapPin } from "lucide-react";

export function MapPlaceholder() {
  return (
    <div
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface-2 bg-dot-grid sm:h-full sm:min-h-[216px]"
      role="img"
      aria-label="Map placeholder showing the ANAAVI office location"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
      <div className="relative flex flex-col items-center gap-2 text-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-[14px] font-medium sm:text-[15px]">San Francisco, CA</p>
        <p className="text-[12px] text-muted sm:text-[13px]">Map preview coming soon</p>
      </div>
    </div>
  );
}
