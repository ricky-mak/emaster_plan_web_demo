"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchStyle } from "./strapi";

export function useStyle() {
  return useQuery({
    queryKey: ["map-style"],
    queryFn: fetchStyle,
    staleTime: 5 * 60_000,
  });
}
