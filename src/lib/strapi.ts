import type { MapStyle, Plan, Plot, StrapiListResponse } from "./types";
import { DEFAULT_STYLE } from "./types";

// Base URL of the Strapi REST API.
// - Demo/mock: empty string => same-origin `/api/plots` served by the mock route.
// - Production: set NEXT_PUBLIC_STRAPI_URL to the deployed Strapi service.
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "";

export async function fetchPlots(projectId?: string): Promise<Plot[]> {
  const query = projectId ? `?project=${encodeURIComponent(projectId)}` : "";
  const res = await fetch(`${STRAPI_URL}/api/plots${query}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to load plots: ${res.status} ${res.statusText}`);
  }
  const json = (await res.json()) as StrapiListResponse<Plot>;
  return json.data;
}

export interface ProjectSummary {
  documentId: string;
  name: string;
  plan: Plan | null;
}

/** List all projects with their master-plan backdrop. Empty in mock mode. */
export async function fetchProjects(): Promise<ProjectSummary[]> {
  if (!STRAPI_URL) return [];
  const res = await fetch(
    `${STRAPI_URL}/api/projects?populate=masterPlan&pagination[pageSize]=100&sort=id:asc`,
    { headers: { Accept: "application/json" } },
  );
  if (!res.ok) return [];
  const json = await res.json();
  return (json?.data ?? []).map((p: any) => {
    const m = p.masterPlan;
    const plan: Plan | null =
      m?.url && m?.width && m?.height
        ? {
            imageUrl: m.url.startsWith("http") ? m.url : `${STRAPI_URL}${m.url}`,
            width: m.width,
            height: m.height,
          }
        : null;
    return { documentId: p.documentId, name: p.name, plan };
  });
}

/**
 * Load the master-plan backdrop from the first project's uploaded `masterPlan`.
 * Returns null in mock mode (no Strapi) so the caller uses DEFAULT_PLAN.
 */
export async function fetchPlan(): Promise<Plan | null> {
  if (!STRAPI_URL) return null;
  const res = await fetch(
    `${STRAPI_URL}/api/projects?populate=masterPlan&pagination[pageSize]=1&sort=id:asc`,
    { headers: { Accept: "application/json" } },
  );
  if (!res.ok) throw new Error(`Failed to load project: ${res.status}`);
  const json = await res.json();
  const media = json?.data?.[0]?.masterPlan;
  if (!media?.url || !media?.width || !media?.height) return null;
  return {
    imageUrl: media.url.startsWith("http") ? media.url : `${STRAPI_URL}${media.url}`,
    width: media.width,
    height: media.height,
  };
}

/**
 * Load polygon styling from the CMS "Map Style" single type. Returns null in
 * mock mode (no Strapi) or on any error, so the caller uses DEFAULT_STYLE —
 * the map always renders (softened) even if the CMS is unreachable.
 */
export async function fetchStyle(): Promise<MapStyle | null> {
  if (!STRAPI_URL) return null;
  try {
    const res = await fetch(`${STRAPI_URL}/api/map-style`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const d = (await res.json())?.data;
    if (!d) return null;
    const fo = Number(d.fillOpacity);
    const bw = Number(d.borderWeight);
    return {
      fillOpacity: Number.isFinite(fo) ? fo : DEFAULT_STYLE.fillOpacity,
      borderWeight: Number.isFinite(bw) ? bw : DEFAULT_STYLE.borderWeight,
      colors: {
        available: {
          color: d.availableBorder || DEFAULT_STYLE.colors.available.color,
          fillColor: d.availableFill || DEFAULT_STYLE.colors.available.fillColor,
        },
        reserved: {
          color: d.reservedBorder || DEFAULT_STYLE.colors.reserved.color,
          fillColor: d.reservedFill || DEFAULT_STYLE.colors.reserved.fillColor,
        },
        sold: {
          color: d.soldBorder || DEFAULT_STYLE.colors.sold.color,
          fillColor: d.soldFill || DEFAULT_STYLE.colors.sold.fillColor,
        },
      },
    };
  } catch {
    return null;
  }
}
