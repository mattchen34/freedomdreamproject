"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import type { Interview } from "@/data/interviews";

type StoryGlobeProps = {
  interviews: Interview[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

type GlobePoint = Interview & {
  size: number;
  color: string;
};

const EARTH_TEXTURE =
  "//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg";
const BUMP_TEXTURE =
  "//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png";
const BACKGROUND_TEXTURE =
  "//cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png";

export function StoryGlobe({
  interviews,
  selectedId,
  onSelect,
}: StoryGlobeProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const update = () => {
      setDims({ width: node.clientWidth, height: node.clientHeight });
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    globe.controls().autoRotate = !selectedId;
    globe.controls().autoRotateSpeed = 0.55;
    globe.controls().enableZoom = true;
    globe.controls().minDistance = 140;
    globe.controls().maxDistance = 420;
  }, [selectedId, dims.width]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || !selectedId) return;
    const person = interviews.find((item) => item.id === selectedId);
    if (!person) return;

    globe.pointOfView(
      { lat: person.lat, lng: person.lng, altitude: 1.65 },
      1100,
    );
  }, [selectedId, interviews]);

  const points: GlobePoint[] = useMemo(
    () =>
      interviews.map((person) => {
        const active = person.id === selectedId || person.id === hoveredId;
        return {
          ...person,
          size: active ? 0.55 : 0.32,
          color: active ? "#ff8f7a" : "#e85d4c",
        };
      }),
    [interviews, selectedId, hoveredId],
  );

  return (
    <div ref={containerRef} className="absolute inset-0 h-full w-full">
      {dims.width > 0 && dims.height > 0 ? (
        <Globe
          ref={globeRef}
          width={dims.width}
          height={dims.height}
          backgroundImageUrl={BACKGROUND_TEXTURE}
          globeImageUrl={EARTH_TEXTURE}
          bumpImageUrl={BUMP_TEXTURE}
          atmosphereColor="#7eb8a8"
          atmosphereAltitude={0.18}
          pointsData={points}
          pointLat="lat"
          pointLng="lng"
          pointAltitude={0.01}
          pointRadius="size"
          pointColor="color"
          pointsMerge={false}
          onPointHover={(point) => {
            const next = point as GlobePoint | null;
            setHoveredId(next?.id ?? null);
            if (containerRef.current) {
              containerRef.current.style.cursor = next ? "pointer" : "grab";
            }
          }}
          onPointClick={(point) => {
            const next = point as GlobePoint;
            if (next?.id) onSelect(next.id);
          }}
          animateIn
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <p className="font-display text-lg text-[var(--atlas-mist)] animate-pulse">
            Spinning the globe…
          </p>
        </div>
      )}
    </div>
  );
}
