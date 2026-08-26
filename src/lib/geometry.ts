import { CRS, type LatLngBoundsExpression, type LatLngExpression } from "leaflet";
import type { PlotGeometry } from "./types";

// This module imports leaflet's runtime `CRS`, which touches `window`, so it
// must only ever be reached from client, `ssr: false` code (the map).

/** Simple CRS maps pixel space 1:1 to map units — no geographic projection. */
export const PLAN_CRS = CRS.Simple;

/** Overlay/viewport bounds in Simple-CRS units for a plan of the given size. */
export function planBounds(width: number, height: number): LatLngBoundsExpression {
  return [
    [0, 0],
    [height, width],
  ];
}

/**
 * Convert one image-space point to a Leaflet LatLng.
 * Simple CRS is [lat=y, lng=x] with a BOTTOM-left origin, while our image
 * coordinates use a TOP-left origin — so we flip Y by the plan height.
 */
export function imagePointToLatLng(
  [x, y]: [number, number],
  height: number,
): LatLngExpression {
  return [height - y, x];
}

export function geometryToLatLngs(
  geometry: PlotGeometry,
  height: number,
): LatLngExpression[] {
  return geometry.points.map((p) => imagePointToLatLng(p, height));
}
