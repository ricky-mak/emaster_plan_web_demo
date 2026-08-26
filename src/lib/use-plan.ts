"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPlan } from "./strapi";

export function usePlan() {
  return useQuery({
    queryKey: ["plan"],
    queryFn: fetchPlan,
    staleTime: 5 * 60_000,
  });
}
