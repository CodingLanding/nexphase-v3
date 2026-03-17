"use client";

import { useState, memo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { EASE } from "@/lib/motion";

const GEO_URL = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

interface SiteMarker {
  id: string;
  label: string;
  coordinates: [number, number]; // [lng, lat]
  mw: string;
  acreage: string;
  status: "active" | "pipeline";
  siteId: string;
}

const markers: SiteMarker[] = [
  // Georgia — 4 dots
  {
    id: "ga-1",
    label: "Southeast Campus A",
    coordinates: [-83.5, 33.0],
    mw: "200+",
    acreage: "500+",
    status: "active",
    siteId: "se-a",
  },
  {
    id: "ga-2",
    label: "Southeast Campus B",
    coordinates: [-82.3, 32.3],
    mw: "150+",
    acreage: "350+",
    status: "active",
    siteId: "se-b",
  },
  {
    id: "ga-3",
    label: "Georgia Site C",
    coordinates: [-84.5, 32.0],
    mw: "100+",
    acreage: "300+",
    status: "pipeline",
    siteId: "se-a",
  },
  {
    id: "ga-4",
    label: "Georgia Site D",
    coordinates: [-83.0, 31.2],
    mw: "175+",
    acreage: "400+",
    status: "pipeline",
    siteId: "se-b",
  },
  // Texas — 4 dots
  {
    id: "tx-1",
    label: "Southwest Site Alpha",
    coordinates: [-97.5, 31.5],
    mw: "300+",
    acreage: "600+",
    status: "active",
    siteId: "sw-a",
  },
  {
    id: "tx-2",
    label: "Texas Site B",
    coordinates: [-96.0, 33.0],
    mw: "250+",
    acreage: "500+",
    status: "active",
    siteId: "sw-a",
  },
  {
    id: "tx-3",
    label: "Texas Site C",
    coordinates: [-99.5, 30.0],
    mw: "200+",
    acreage: "450+",
    status: "pipeline",
    siteId: "sw-a",
  },
  {
    id: "tx-4",
    label: "Texas Site D",
    coordinates: [-95.5, 29.5],
    mw: "150+",
    acreage: "350+",
    status: "pipeline",
    siteId: "sw-a",
  },
];

function scrollToSite(id: string) {
  const el = document.getElementById(`site-${id}`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

const MapChart = memo(function MapChart({
  onMarkerHover,
  onMarkerLeave,
  onMarkerClick,
}: {
  onMarkerHover: (marker: SiteMarker, e: React.MouseEvent) => void;
  onMarkerLeave: () => void;
  onMarkerClick: (siteId: string) => void;
}) {
  return (
    <ComposableMap
      projection="geoAlbersUsa"
      projectionConfig={{ scale: 1000 }}
      width={800}
      height={500}
      style={{ width: "100%", height: "auto" }}
    >
      <Geographies geography={GEO_URL}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              fill="#111B30"
              stroke="#1A2744"
              strokeWidth={0.5}
              style={{
                default: { outline: "none" },
                hover: { outline: "none", fill: "#162040" },
                pressed: { outline: "none" },
              }}
            />
          ))
        }
      </Geographies>

      {markers.map((m) => (
        <Marker
          key={m.id}
          coordinates={m.coordinates}
          onMouseEnter={(e) => onMarkerHover(m, e as unknown as React.MouseEvent)}
          onMouseLeave={onMarkerLeave}
          onClick={() => onMarkerClick(m.siteId)}
          style={{ default: { cursor: "pointer" }, hover: { cursor: "pointer" }, pressed: {} }}
        >
          {/* Pulse ring */}
          <circle
            r={10}
            fill="none"
            stroke={m.status === "active" ? "#22D3EE" : "#60A5FA"}
            strokeWidth={1}
            opacity={0.3}
            style={{ animation: "marker-pulse 2s ease-out infinite" }}
          />
          {/* Glow */}
          <circle
            r={6}
            fill={
              m.status === "active"
                ? "rgba(34,211,238,0.2)"
                : "rgba(96,165,250,0.2)"
            }
          />
          {/* Dot */}
          <circle
            r={4}
            fill={m.status === "active" ? "#22D3EE" : "#60A5FA"}
          />
        </Marker>
      ))}
    </ComposableMap>
  );
});

export function SiteMap() {
  const [hoveredMarker, setHoveredMarker] = useState<SiteMarker | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  function handleMarkerHover(marker: SiteMarker, e: React.MouseEvent) {
    setHoveredMarker(marker);
    const container = (e.target as Element).closest(".site-map-container");
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const targetRect = (e.target as Element).getBoundingClientRect();
    setTooltipPos({
      x: targetRect.left - rect.left + targetRect.width / 2,
      y: targetRect.top - rect.top,
    });
  }

  return (
    <section className="bg-void py-12 md:py-16">
      <ScrollReveal>
        <div className="mx-auto max-w-5xl px-6 md:px-8 lg:px-12">
          <div className="site-map-container relative">
            <MapChart
              onMarkerHover={handleMarkerHover}
              onMarkerLeave={() => setHoveredMarker(null)}
              onMarkerClick={scrollToSite}
            />

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredMarker && (
                <motion.div
                  className="pointer-events-none absolute z-10 rounded-xl border border-meridian bg-depths p-4 shadow-lg shadow-void/50"
                  style={{
                    left: tooltipPos.x,
                    top: tooltipPos.y - 8,
                    transform: "translate(-50%, -100%)",
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  <p className="whitespace-nowrap font-display text-sm font-semibold text-pearl">
                    {hoveredMarker.label}
                  </p>
                  <div className="mt-1 flex gap-4">
                    <span className="font-mono text-xs text-cyan">
                      {hoveredMarker.mw} MW
                    </span>
                    <span className="font-mono text-xs text-blue">
                      {hoveredMarker.acreage} acres
                    </span>
                  </div>
                  <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-wide text-silver">
                    {hoveredMarker.status}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
