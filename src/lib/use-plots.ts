"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPlots } from "./strapi";

export function usePlots(projectId?: string | null) {
  return useQuery({
    queryKey: ["plots", projectId ?? "all"],
    queryFn: () => fetchPlots(projectId ?? undefined),
    staleTime: 60_000,
  });
}
