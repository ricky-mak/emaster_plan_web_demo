// Domain types shared across the app. These mirror the shape of the Strapi
// `plot` collection type, so the same interfaces describe the mock API here
// and the real Strapi endpoint in production. Kept free of any `leaflet`
// import so they are safe to use on the server (API route) too.

/** The master-plan backdrop the plots are drawn on. */
export interface Plan {
  imageUrl: string;
  width: number;
  height: number;
}

/** Fallback plan (mock mode): the static render bundled in /public. */
export const DEFAULT_PLAN: Plan = {
  imageUrl: "/master-plan.jpg",
  width: 680,
  height: 435,
};

export type PlotStatus = "available" | "reserved" | "sold";

/** Polygon geometry stored in master-plan IMAGE pixel coordinates (top-left origin). */
export interface PlotGeometry {
  /** Ordered polygon vertices as [x, y] pixel pairs. */
  points: Array<[number, number]>;
}

/** One plot as returned by Strapi 5 (flattened entry — no `attributes` wrapper). */
export interface Plot {
  id: number;
  documentId: string;
  code: string;
  block: string;
  houseType: string;
  status: PlotStatus;
  price: number;
  area: string;
  floors: number;
  geometry: PlotGeometry;
}

/** Strapi 5 REST list envelope. */
export interface StrapiListResponse<T> {
  data: T[];
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

/** Border + fill color for one plot status. */
export interface StatusColor {
  color: string;
  fillColor: string;
}

/** Map polygon styling — editable in the CMS "Map Style" single type. */
export interface MapStyle {
  fillOpacity: number;
  borderWeight: number;
  colors: Record<PlotStatus, StatusColor>;
}

/** Softened fallback used in mock mode or if the CMS style is unreachable. */
export const DEFAULT_STYLE: MapStyle = {
  fillOpacity: 0.35,
  borderWeight: 2,
  colors: {
    available: { color: "#15803d", fillColor: "#22c55e" },
    reserved: { color: "#b45309", fillColor: "#f59e0b" },
    sold: { color: "#4b5563", fillColor: "#9ca3af" },
  },
};
