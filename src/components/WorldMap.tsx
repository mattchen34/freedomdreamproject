"use client";

import { useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import type { Interview } from "@/data/interviews";

const GEO_URL = "/countries-110m.json";

type WorldMapProps = {
  interviews: Interview[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function WorldMap({ interviews, selectedId, onSelect }: WorldMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [position, setPosition] = useState({
    coordinates: [0, 12] as [number, number],
    zoom: 1.15,
  });

  const selected = useMemo(
    () => interviews.find((item) => item.id === selectedId) ?? null,
    [interviews, selectedId],
  );

  return (
    <div className="absolute inset-0 h-full w-full">
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 165, center: [10, 8] }}
        className="h-full w-full"
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup
          center={position.coordinates}
          zoom={position.zoom}
          minZoom={1}
          maxZoom={6}
          onMoveEnd={(next) => {
            if (!next.coordinates || next.zoom == null) return;
            setPosition({
              coordinates: next.coordinates,
              zoom: next.zoom,
            });
          }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const name = String(geo.properties?.name ?? geo.rsmKey);
                const isHovered = hoveredCountry === name;
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => setHoveredCountry(name)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    fill={
                      isHovered
                        ? "var(--atlas-land-hover)"
                        : "var(--atlas-land)"
                    }
                    stroke="var(--atlas-ocean-deep)"
                    strokeWidth={0.4}
                    style={{
                      outline: "none",
                      transition: "fill 180ms ease",
                      cursor: "default",
                    }}
                  />
                );
              })
            }
          </Geographies>

          {interviews.map((person) => {
            const isSelected = person.id === selected?.id;
            return (
              <Marker key={person.id} coordinates={person.coordinates}>
                <g
                  className="cursor-pointer"
                  onClick={() => onSelect(person.id)}
                >
                  {isSelected ? (
                    <circle
                      r={14}
                      fill="var(--atlas-marker)"
                      opacity={0.22}
                      pointerEvents="none"
                    />
                  ) : null}
                  <circle
                    r={isSelected ? 9 : 7}
                    fill="var(--atlas-marker)"
                    stroke="var(--atlas-foam)"
                    strokeWidth={1.5}
                    className="map-pin-pulse"
                    style={{
                      filter: isSelected
                        ? "drop-shadow(0 0 10px color-mix(in oklab, var(--atlas-marker) 70%, transparent))"
                        : "drop-shadow(0 2px 6px rgba(8,28,36,0.35))",
                    }}
                  />
                  <circle
                    r={2.5}
                    fill="var(--atlas-foam)"
                    pointerEvents="none"
                  />
                  <title>
                    {person.name} — {person.place}
                  </title>
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
}
