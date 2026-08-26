"use client";

import type { MapStyle, PlotStatus } from "@/lib/types";

const LABELS: Record<PlotStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

interface Props {
  active: Set<PlotStatus>;
  counts: Record<PlotStatus, number>;
  onToggle: (status: PlotStatus) => void;
  style: MapStyle;
}

export function StatusFilter({ active, counts, onToggle, style }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {(Object.keys(LABELS) as PlotStatus[]).map((status) => {
        const on = active.has(status);
        return (
          <button
            key={status}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(status)}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
              on
                ? "border-slate-300 bg-white text-slate-800 shadow-sm"
                : "border-slate-200 bg-slate-100 text-slate-400"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: style.colors[status].fillColor, opacity: on ? 1 : 0.4 }}
            />
            {LABELS[status]}
            <span className="tabular-nums text-slate-400">{counts[status]}</span>
          </button>
        );
      })}
    </div>
  );
}
