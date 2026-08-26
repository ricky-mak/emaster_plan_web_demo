"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { usePlots } from "@/lib/use-plots";
import { useProjects } from "@/lib/use-projects";
import { useStyle } from "@/lib/use-style";
import { DEFAULT_PLAN, DEFAULT_STYLE } from "@/lib/types";
import type { PlotStatus } from "@/lib/types";
import { StatusFilter } from "./StatusFilter";
import { Legend } from "./Legend";
import { PlotDetailsPanel } from "./PlotDetailsPanel";

// Leaflet reads `window` at import time, so the map must never render on the
// server. `next/dynamic` with `ssr: false` is only allowed inside a Client
// Component — this wrapper is exactly that.
const EMasterPlanMap = dynamic(
  () => import("./EMasterPlanMap").then((m) => m.EMasterPlanMap),
  {
    ssr: false,
    loading: () => <MapPlaceholder label="Loading map…" />,
  },
);

const ALL_STATUSES: PlotStatus[] = ["available", "reserved", "sold"];

export function EMasterPlan() {
  // Projects come from Strapi (empty in mock mode). The selected project drives
  // both the backdrop image and which plots are shown.
  const { data: projects } = useProjects();
  const [projectId, setProjectId] = useState<string | null>(null);
  useEffect(() => {
    if (projects && projects.length > 0 && !projectId) {
      setProjectId(projects[0].documentId);
    }
  }, [projects, projectId]);

  const { data: plots, isLoading, isError, error, refetch } = usePlots(projectId);
  const selectedProject = projects?.find((p) => p.documentId === projectId) ?? null;
  const plan = selectedProject?.plan ?? DEFAULT_PLAN;
  // Polygon colors/opacity/border come from the CMS "Map Style" single type;
  // falls back to softened defaults in mock mode or if the CMS is unreachable.
  const { data: styleData } = useStyle();
  const style = styleData ?? DEFAULT_STYLE;

  const [active, setActive] = useState<Set<PlotStatus>>(
    () => new Set(ALL_STATUSES),
  );
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const counts = useMemo(() => {
    const c: Record<PlotStatus, number> = { available: 0, reserved: 0, sold: 0 };
    for (const p of plots ?? []) c[p.status] += 1;
    return c;
  }, [plots]);

  const selected = useMemo(
    () => (plots ?? []).find((p) => p.id === selectedId) ?? null,
    [plots, selectedId],
  );

  function toggle(status: PlotStatus) {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(status)) next.delete(status);
      else next.add(status);
      return next;
    });
  }

  if (isLoading) return <MapPlaceholder label="Fetching plots from the API…" />;
  if (isError) {
    return (
      <div className="flex h-[520px] flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
        <span>{(error as Error).message}</span>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-md bg-red-600 px-3 py-1.5 font-medium text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  const title = selectedProject
    ? `${selectedProject.name} — Interactive E-Master Plan`
    : "Interactive E-Master Plan";

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-slate-800 md:text-2xl">{title}</h1>
        <p className="text-sm text-slate-500">
          Click a lot on the plan to see its status, price and details.
        </p>
      </header>
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-3">
        {projects && projects.length > 0 ? (
          <div className="flex items-center gap-2">
            <label htmlFor="project" className="text-sm font-medium text-slate-600">
              Project
            </label>
            <select
              id="project"
              value={projectId ?? ""}
              onChange={(e) => {
                setProjectId(e.target.value);
                setSelectedId(null);
              }}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 shadow-sm"
            >
              {projects.map((p) => (
                <option key={p.documentId} value={p.documentId}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        <StatusFilter active={active} counts={counts} onToggle={toggle} style={style} />
        <div className="relative h-[520px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
          <EMasterPlanMap
            plan={plan}
            style={style}
            plots={plots ?? []}
            activeStatuses={active}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <Legend style={style} />
        </div>
      </div>
      <PlotDetailsPanel plot={selected} />
      </div>
    </div>
  );
}

function MapPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-[520px] w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sm text-slate-400">
      {label}
    </div>
  );
}
