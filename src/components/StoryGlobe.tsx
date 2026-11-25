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

const PIN_STYLE_ID = "living-atlas-pin-styles";

function ensurePinStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById(PIN_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = PIN_STYLE_ID;
  style.textContent = `
    @keyframes atlas-pin-pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(232, 93, 76, 0.55), 0 4px 14px rgba(8, 32, 40, 0.45); }
      50% { box-shadow: 0 0 0 10px rgba(232, 93, 76, 0), 0 4px 14px rgba(8, 32, 40, 0.45); }
    }
    .atlas-pin {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      border: 0;
      background: transparent;
      padding: 0;
      cursor: pointer;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      filter: drop-shadow(0 2px 8px rgba(8, 32, 40, 0.55));
    }
    .atlas-pin__dot {
      width: 22px;
      height: 22px;
      border-radius: 999px;
      background: #e85d4c;
      border: 3px solid #f4f7f5;
      animation: atlas-pin-pulse 2.2s ease-in-out infinite;
      transition: transform 180ms ease, background 180ms ease;
    }
    .atlas-pin.is-active .atlas-pin__dot,
    .atlas-pin:hover .atlas-pin__dot {
      background: #ff8f7a;
      transform: scale(1.2);
      animation: none;
      box-shadow: 0 0 0 6px rgba(232, 93, 76, 0.28), 0 4px 14px rgba(8, 32, 40, 0.45);
    }
    .atlas-pin__label {
      max-width: 9.5rem;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(8, 32, 40, 0.82);
      color: #f4f7f5;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.01em;
      line-height: 1.2;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      border: 1px solid rgba(244, 247, 245, 0.2);
      opacity: 0.95;
      pointer-events: none;
    }
    .atlas-pin__hint {
      margin-top: -2px;
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffb4a8;
      text-shadow: 0 1px 4px rgba(8, 32, 40, 0.8);
      pointer-events: none;
      opacity: 0;
      transition: opacity 160ms ease;
    }
    .atlas-pin:hover .atlas-pin__hint,
    .atlas-pin.is-active .atlas-pin__hint {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
}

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
    const now = performance.now();
    if (now - lastSelectAt.current < 300) return;
    lastSelectAt.current = now;
    setHoveredId(null);
    onSelectRef.current(selectedIdRef.current === id ? null : id);
  };

  useEffect(() => {
    ensurePinStyles();
  }, []);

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

  // Camera can move HTML markers out from under the cursor, so mouseleave
  // may never fire. Clear sticky hover whenever a story is closed.
  useEffect(() => {
    if (!selectedId) setHoveredId(null);
  }, [selectedId]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const pause = Boolean(selectedId || hoveredId);
    globe.controls().autoRotate = !pause;
    globe.controls().autoRotateSpeed = 0.35;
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

  // Keep tiny WebGL points as depth anchors; visible pins are HTML.
  const points: GlobePoint[] = useMemo(
    () =>
      interviews.map((person) => ({
        ...person,
        size: 0.15,
        color: "rgba(232, 93, 76, 0)",
      })),
    [interviews],
  );

  const rings = useMemo(
    () =>
      interviews.map((person) => {
        const active = person.id === selectedId || person.id === hoveredId;
        return {
          ...person,
          maxR: active ? 4.2 : 2.8,
          propagationSpeed: active ? 2.8 : 1.6,
          repeatPeriod: active ? 900 : 1600,
        };
      }),
    [interviews, selectedId, hoveredId],
  );

  useEffect(() => {
    // Refresh active class on existing HTML markers without rebuilding them.
    const root = containerRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLButtonElement>(".atlas-pin").forEach((btn) => {
      const id = btn.dataset.storyId;
      const active = id === selectedId || id === hoveredId;
      btn.classList.toggle("is-active", active);
    });
  }, [selectedId, hoveredId]);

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
          ringsData={rings}
          ringLat="lat"
          ringLng="lng"
          ringColor={() => "rgba(255, 180, 168, 0.65)"}
          ringMaxRadius="maxR"
          ringPropagationSpeed="propagationSpeed"
          ringRepeatPeriod="repeatPeriod"
          htmlElementsData={interviews}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.04}
          htmlElement={(d) => {
            const person = d as Interview;
            const wrap = document.createElement("button");
            wrap.type = "button";
            wrap.className = "atlas-pin";
            wrap.dataset.storyId = person.id;
            wrap.title = `Click to open ${person.name}'s story`;
            wrap.setAttribute(
              "aria-label",
              `Click to open story for ${person.name}`,
            );

            const dot = document.createElement("span");
            dot.className = "atlas-pin__dot";
            wrap.appendChild(dot);

            const label = document.createElement("span");
            label.className = "atlas-pin__label";
            label.textContent = person.name;
            wrap.appendChild(label);

            const hint = document.createElement("span");
            hint.className = "atlas-pin__hint";
            hint.textContent = "Click";
            wrap.appendChild(hint);

            wrap.addEventListener("mouseenter", () => setHoveredId(person.id));
            wrap.addEventListener("mouseleave", () =>
              setHoveredId((current) =>
                current === person.id ? null : current,
              ),
            );
            wrap.addEventListener("click", (event) => {
              event.preventDefault();
              event.stopPropagation();
              selectStory(person.id);
            });
            return wrap;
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
