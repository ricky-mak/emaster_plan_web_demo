"use client";

import "leaflet/dist/leaflet.css";
import { ImageOverlay, MapContainer, Polygon, Tooltip } from "react-leaflet";
import type { LeafletMouseEvent, Path, PathOptions } from "leaflet";
import type { MapStyle, Plan, Plot, PlotStatus } from "@/lib/types";
import { PLAN_CRS, geometryToLatLngs, planBounds } from "@/lib/geometry";

interface Props {
  plan: Plan;
  style: MapStyle;
  plots: Plot[];
  activeStatuses: Set<PlotStatus>;
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function EMasterPlanMap({
  plan,
  style,
  plots,
  activeStatuses,
  selectedId,
  onSelect,
}: Props) {
  const bounds = planBounds(plan.width, plan.height);
  const hoverOpacity = Math.min(style.fillOpacity + 0.2, 0.9);
  const selectedOpacity = Math.min(style.fillOpacity + 0.3, 0.95);

  return (
    <MapContainer
      key={plan.imageUrl}
      crs={PLAN_CRS}
      bounds={bounds}
      minZoom={-2}
      maxZoom={3}
      zoomSnap={0.1}
      attributionControl={false}
      className="h-full w-full"
    >
      <ImageOverlay url={plan.imageUrl} bounds={bounds} />

      {plots.map((plot) => {
        const visible = activeStatuses.has(plot.status);
        const isSelected = plot.id === selectedId;
        const base = style.colors[plot.status];

        const pathOptions: PathOptions = {
          color: isSelected ? "#0f172a" : base.color,
          weight: isSelected ? style.borderWeight + 2 : style.borderWeight,
          fillColor: base.fillColor,
          fillOpacity: visible ? (isSelected ? selectedOpacity : style.fillOpacity) : 0.06,
          opacity: visible ? 1 : 0.25,
        };

        return (
          <Polygon
            key={plot.id}
            positions={geometryToLatLngs(plot.geometry, plan.height)}
            pathOptions={pathOptions}
            eventHandlers={{
              click: () => {
                if (visible) onSelect(plot.id);
              },
              mouseover: (e: LeafletMouseEvent) => {
                if (visible && !isSelected) {
                  (e.target as Path).setStyle({ weight: style.borderWeight + 1, fillOpacity: hoverOpacity });
                }
              },
              mouseout: (e: LeafletMouseEvent) => {
                if (visible && !isSelected) {
                  (e.target as Path).setStyle({ weight: style.borderWeight, fillOpacity: style.fillOpacity });
                }
              },
            }}
          >
            <Tooltip permanent direction="center" className="plot-label">
              {plot.code}
            </Tooltip>
          </Polygon>
        );
      })}
    </MapContainer>
  );
}
