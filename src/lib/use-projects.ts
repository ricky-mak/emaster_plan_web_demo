"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "./strapi";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    staleTime: 5 * 60_000,
  });
}
