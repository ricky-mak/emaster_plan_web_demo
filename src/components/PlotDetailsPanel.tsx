"use client";

import type { Plot, PlotStatus } from "@/lib/types";

const BADGE: Record<PlotStatus, string> = {
  available: "bg-green-100 text-green-800 ring-green-600/20",
  reserved: "bg-amber-100 text-amber-800 ring-amber-600/20",
  sold: "bg-slate-200 text-slate-700 ring-slate-500/20",
};

const money = (v: number) => "$" + v.toLocaleString("en-US");

export function PlotDetailsPanel({ plot }: { plot: Plot | null }) {
  if (!plot) {
    return (
      <aside className="flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-400">
        Select a plot on the map to see its details.
      </aside>
    );
  }

  return (
    <aside className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <div className="text-xs uppercase tracking-wide text-slate-400">Plot</div>
        <div className="text-2xl font-bold text-slate-800">{plot.code}</div>
      </div>

      <span
        className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset ${BADGE[plot.status]}`}
      >
        {plot.status}
      </span>

      <dl className="grid grid-cols-2 gap-y-3 text-sm">
        <Row k="Block" v={plot.block} />
        <Row k="House type" v={plot.houseType} />
        <Row k="Price" v={plot.status === "sold" ? "—" : money(plot.price)} />
        <Row k="Area" v={plot.area} />
        <Row k="Floors" v={String(plot.floors)} />
      </dl>

      <p className="border-t border-slate-100 pt-3 text-xs text-slate-400">
        Served from <code className="rounded bg-slate-100 px-1 py-0.5">GET /api/plots</code>{" "}
        · documentId{" "}
        <code className="rounded bg-slate-100 px-1 py-0.5">{plot.documentId}</code>
      </p>
    </aside>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-slate-400">{k}</dt>
      <dd className="font-medium text-slate-700">{v}</dd>
    </div>
  );
}
