"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import type { Interview } from "@/data/interviews";

type StoryGlobeProps = {
  interviews: Interview[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  placeMode?: boolean;
  draftPin?: { lat: number; lng: number } | null;
  onGlobeClick?: (coords: { lat: number; lng: number }) => void;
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
    @keyframes atlas-pin-pulse-community {
      0%, 100% { box-shadow: 0 0 0 0 rgba(126, 184, 168, 0.55), 0 4px 14px rgba(8, 32, 40, 0.45); }
      50% { box-shadow: 0 0 0 10px rgba(126, 184, 168, 0), 0 4px 14px rgba(8, 32, 40, 0.45); }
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
    .atlas-pin.is-community .atlas-pin__dot {
      background: #7eb8a8;
      animation-name: atlas-pin-pulse-community;
    }
    .atlas-pin.is-draft .atlas-pin__dot {
      background: #f0d9a8;
      animation: none;
      box-shadow: 0 0 0 6px rgba(240, 217, 168, 0.35);
    }
    .atlas-pin.is-active .atlas-pin__dot,
    .atlas-pin:hover .atlas-pin__dot {
      background: #ff8f7a;
      transform: scale(1.2);
      animation: none;
      box-shadow: 0 0 0 6px rgba(232, 93, 76, 0.28), 0 4px 14px rgba(8, 32, 40, 0.45);
    }
    .atlas-pin.is-community.is-active .atlas-pin__dot,
    .atlas-pin.is-community:hover .atlas-pin__dot {
      background: #a8d8cb;
      box-shadow: 0 0 0 6px rgba(126, 184, 168, 0.28), 0 4px 14px rgba(8, 32, 40, 0.45);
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
    .atlas-pin.is-community .atlas-pin__hint {
      color: #a8d8cb;
    }
    .atlas-pin:hover .atlas-pin__hint,
    .atlas-pin.is-active .atlas-pin__hint {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
}

function isCommunityStory(person: Interview) {
  return (person as Interview & { kind?: string }).kind === "community";
}

export function StoryGlobe({
  interviews,
  selectedId,
  onSelect,
  placeMode = false,
  draftPin = null,
  onGlobeClick,
}: StoryGlobeProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSelectAt = useRef(0);
  const selectedIdRef = useRef(selectedId);
  const onSelectRef = useRef(onSelect);
  const onGlobeClickRef = useRef(onGlobeClick);
  const placeModeRef = useRef(placeMode);
  selectedIdRef.current = selectedId;
  onSelectRef.current = onSelect;
  onGlobeClickRef.current = onGlobeClick;
  placeModeRef.current = placeMode;
  const [dims, setDims] = useState({ width: 0, height: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectStory = (id: string) => {
    if (placeModeRef.current) return;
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
    if (placeMode) setHoveredId(null);
    const root = containerRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLButtonElement>(".atlas-pin").forEach((btn) => {
      const isDraft = btn.classList.contains("is-draft");
      btn.style.pointerEvents = placeMode || isDraft ? "none" : "auto";
    });
  }, [placeMode]);

  useEffect(() => {
    let cancelled = false;
    let tries = 0;

    const apply = () => {
      const globe = globeRef.current;
      if (!globe) {
        if (!cancelled && tries < 20) {
          tries += 1;
          window.setTimeout(apply, 50);
        }
        return;
      }
      const controls = globe.controls();
      const pause = Boolean(selectedId || hoveredId || placeMode);
      controls.autoRotate = !pause;
      controls.autoRotateSpeed = pause ? 0 : 0.35;
      controls.enableZoom = true;
      controls.minDistance = 140;
      controls.maxDistance = 420;
    };

    apply();
    // Globe can recreate controls after pin/html updates; reassert briefly.
    const interval = window.setInterval(apply, placeMode ? 200 : 800);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [selectedId, hoveredId, placeMode, dims.width]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || !selectedId || placeMode) return;
    const person = interviews.find((item) => item.id === selectedId);
    if (!person) return;

    globe.pointOfView(
      { lat: person.lat, lng: person.lng, altitude: 1.65 },
      1100,
    );
  }, [selectedId, interviews, placeMode]);

  const pinData = useMemo(() => {
    const pins: Array<Interview & { isDraft?: boolean }> = [...interviews];
    if (draftPin) {
      pins.push({
        id: "__draft-pin__",
        name: "Your pin",
        place: "New story",
        country: "New story",
        lat: draftPin.lat,
        lng: draftPin.lng,
        background: "",
        traditions: "",
        missingFromHistory: "",
        takeaway: "",
        isDraft: true,
      });
    }
    return pins;
  }, [interviews, draftPin]);

  // Keep tiny WebGL points as depth anchors; visible pins are HTML.
  const points: GlobePoint[] = useMemo(
    () =>
      pinData.map((person) => ({
        ...person,
        size: 0.15,
        color: "rgba(232, 93, 76, 0)",
      })),
    [pinData],
  );

  const rings = useMemo(
    () =>
      pinData.map((person) => {
        const active =
          person.id === selectedId ||
          person.id === hoveredId ||
          Boolean(person.isDraft);
        const community = isCommunityStory(person) || Boolean(person.isDraft);
        return {
          ...person,
          maxR: active ? 4.2 : 2.8,
          propagationSpeed: active ? 2.8 : 1.6,
          repeatPeriod: active ? 900 : 1600,
          ringTone: community ? "community" : "interview",
        };
      }),
    [pinData, selectedId, hoveredId],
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
    <div
      ref={containerRef}
      className={`absolute inset-0 h-full w-full ${placeMode ? "cursor-crosshair" : ""}`}
    >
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
          ringColor={(d: object) =>
            (d as { ringTone?: string }).ringTone === "community"
              ? "rgba(168, 216, 203, 0.7)"
              : "rgba(255, 180, 168, 0.65)"
          }
          ringMaxRadius="maxR"
          ringPropagationSpeed="propagationSpeed"
          ringRepeatPeriod="repeatPeriod"
          htmlElementsData={pinData}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.04}
          onGlobeClick={(coords) => {
            if (!placeModeRef.current || !onGlobeClickRef.current) return;
            onGlobeClickRef.current({ lat: coords.lat, lng: coords.lng });
          }}
          htmlElement={(d) => {
            const person = d as Interview & { isDraft?: boolean };
            const community = isCommunityStory(person);
            const wrap = document.createElement("button");
            wrap.type = "button";
            wrap.className = [
              "atlas-pin",
              community ? "is-community" : "",
              person.isDraft ? "is-draft" : "",
            ]
              .filter(Boolean)
              .join(" ");
            wrap.dataset.storyId = person.id;
            wrap.title = person.isDraft
              ? "Draft pin for your story"
              : `Click to open ${person.name}'s story`;
            wrap.setAttribute(
              "aria-label",
              person.isDraft
                ? "Draft pin for your story"
                : `Click to open story for ${person.name}`,
            );
            if (person.isDraft || placeModeRef.current) {
              wrap.style.pointerEvents = "none";
            }

            const dot = document.createElement("span");
            dot.className = "atlas-pin__dot";
            wrap.appendChild(dot);

            const label = document.createElement("span");
            label.className = "atlas-pin__label";
            label.textContent = person.name;
            wrap.appendChild(label);

            if (!person.isDraft) {
              const hint = document.createElement("span");
              hint.className = "atlas-pin__hint";
              hint.textContent = "Click";
              wrap.appendChild(hint);

              wrap.addEventListener("mouseenter", () => {
                if (!placeModeRef.current) setHoveredId(person.id);
              });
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
            }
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
