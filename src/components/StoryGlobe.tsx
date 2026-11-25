"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import type { Interview } from "@/data/interviews";

type StoryGlobeProps = {
  interviews: Interview[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

type GlobePoint = Interview & {
  size: number;
  color: string;
};

const EARTH_TEXTURE = "/globe/earth-blue-marble.jpg";
const BUMP_TEXTURE = "/globe/earth-topology.png";
const BACKGROUND_TEXTURE = "/globe/night-sky.png";

export function StoryGlobe({
  interviews,
  selectedId,
  onSelect,
}: StoryGlobeProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSelectAt = useRef(0);
  const selectedIdRef = useRef(selectedId);
  const onSelectRef = useRef(onSelect);
  selectedIdRef.current = selectedId;
  onSelectRef.current = onSelect;
  const [dims, setDims] = useState({ width: 0, height: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectStory = (id: string) => {
    // Guard against duplicate handlers firing for one gesture.
    const now = performance.now();
    if (now - lastSelectAt.current < 300) return;
    lastSelectAt.current = now;
    setHoveredId(null);
    onSelectRef.current(selectedIdRef.current === id ? null : id);
  };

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

  // Camera moves HTML hit-targets out from under the cursor, so mouseleave
  // can be missed — clear sticky hover whenever a story is closed.
  useEffect(() => {
    if (!selectedId) setHoveredId(null);
  }, [selectedId]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const pause = Boolean(selectedId || hoveredId);
    globe.controls().autoRotate = !pause;
    globe.controls().autoRotateSpeed = 0.4;
    globe.controls().enableZoom = true;
    globe.controls().minDistance = 140;
    globe.controls().maxDistance = 420;
  }, [selectedId, hoveredId, dims.width]);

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
          size: active ? 1.35 : 0.95,
          color: active ? "#ff8f7a" : "#e85d4c",
        };
      }),
    [interviews, selectedId, hoveredId],
  );

  const rings = useMemo(
    () =>
      interviews
        .filter((person) => person.id === selectedId || person.id === hoveredId)
        .map((person) => ({
          ...person,
          maxR: 3.2,
          propagationSpeed: 2.4,
          repeatPeriod: 1200,
        })),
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
          pointAltitude={0.02}
          pointRadius="size"
          pointColor="color"
          pointLabel={(d) => {
            const person = d as GlobePoint;
            return `${person.name} — ${person.place}`;
          }}
          pointsMerge={false}
          ringsData={rings}
          ringLat="lat"
          ringLng="lng"
          ringColor={() => "rgba(232, 93, 76, 0.55)"}
          ringMaxRadius="maxR"
          ringPropagationSpeed="propagationSpeed"
          ringRepeatPeriod="repeatPeriod"
          htmlElementsData={interviews}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.03}
          htmlElement={(d) => {
            const person = d as Interview;
            const el = document.createElement("button");
            el.type = "button";
            el.title = `${person.name} — ${person.place}`;
            el.setAttribute("aria-label", `Open story for ${person.name}`);
            el.style.width = "28px";
            el.style.height = "28px";
            el.style.borderRadius = "999px";
            el.style.border = "0";
            el.style.background = "transparent";
            el.style.cursor = "pointer";
            el.style.transform = "translate(-50%, -50%)";
            el.style.pointerEvents = "auto";
            el.addEventListener("mouseenter", () => setHoveredId(person.id));
            el.addEventListener("mouseleave", () =>
              setHoveredId((current) => (current === person.id ? null : current)),
            );
            el.addEventListener("click", (event) => {
              event.preventDefault();
              event.stopPropagation();
              selectStory(person.id);
            });
            return el;
          }}
          onPointHover={(point) => {
            const next = point as GlobePoint | null;
            setHoveredId(next?.id ?? null);
            if (containerRef.current) {
              containerRef.current.style.cursor = next ? "pointer" : "grab";
            }
          }}
          // Selection is handled by the HTML hit-targets only — a second
          // onPointClick would toggle the panel closed on the same gesture.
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
