import type { MapStyle, PlotStatus } from "@/lib/types";

const ITEMS: { label: string; status: PlotStatus }[] = [
  { label: "Available", status: "available" },
  { label: "Reserved", status: "reserved" },
  { label: "Sold", status: "sold" },
];

export function Legend({ style }: { style: MapStyle }) {
  return (
    <div className="pointer-events-none absolute bottom-3 left-3 z-[1000] rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs shadow-sm backdrop-blur">
      <div className="mb-1 font-semibold text-slate-600">Status</div>
      <div className="flex flex-col gap-1">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-sm"
              style={{ background: style.colors[item.status].fillColor }}
            />
            <span className="text-slate-600">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
