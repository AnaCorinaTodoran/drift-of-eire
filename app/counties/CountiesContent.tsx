"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import mapPaths from "@/lib/ireland-map-paths.json";
import mapCentroids from "@/lib/ireland-map-centroids.json";

type CountyData = {
  slug: string;
  label: string;
  province: string;
  symbol: string;
  culture: string;
  postCount: number;
  locationCount: number;
  totalContent: number;
};

// Map our county slugs to the SVG path slugs
// NI counties (antrim, armagh, derry, down, fermanagh, tyrone) all map to "northern-ireland"
const NI_COUNTIES = ["antrim", "armagh", "derry", "down", "fermanagh", "tyrone"];

function getMapSlug(countySlug: string): string {
  if (NI_COUNTIES.includes(countySlug)) return "northern-ireland";
  return countySlug;
}

export default function CountiesContent({
  counties,
}: {
  counties: CountyData[];
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const provinces = ["all", "Ulster", "Leinster", "Munster", "Connacht"];
  const totalWithContent = counties.filter((c) => c.totalContent > 0).length;

  // Build a lookup: mapSlug -> aggregated county data
  const mapRegions = useMemo(() => {
    const regions: Record<
      string,
      {
        slugs: string[];
        labels: string[];
        symbols: string[];
        cultures: string[];
        totalContent: number;
        postCount: number;
        locationCount: number;
        province: string;
      }
    > = {};

    for (const c of counties) {
      const mapSlug = getMapSlug(c.slug);
      if (!regions[mapSlug]) {
        regions[mapSlug] = {
          slugs: [],
          labels: [],
          symbols: [],
          cultures: [],
          totalContent: 0,
          postCount: 0,
          locationCount: 0,
          province: c.province,
        };
      }
      regions[mapSlug].slugs.push(c.slug);
      regions[mapSlug].labels.push(c.label);
      regions[mapSlug].symbols.push(c.symbol);
      regions[mapSlug].cultures.push(c.culture);
      regions[mapSlug].totalContent += c.totalContent;
      regions[mapSlug].postCount += c.postCount;
      regions[mapSlug].locationCount += c.locationCount;
    }

    return regions;
  }, [counties]);

  // Filter by province
  const visibleMapSlugs = useMemo(() => {
    if (filter === "all") return Object.keys(mapPaths);
    return Object.keys(mapPaths).filter((mapSlug) => {
      const region = mapRegions[mapSlug];
      return region?.province === filter;
    });
  }, [filter, mapRegions]);

  return (
    <main className="min-h-screen bg-[#0d0c0a] pt-28 pb-20">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-[#c8a96e] text-sm tracking-[0.3em] uppercase mb-4">
            32 Counties
          </p>
          <h1 className="text-4xl md:text-6xl font-serif text-[#f0ebe3] mb-4">
            The Map of Éire
          </h1>
          <p className="text-[#9a8e7f] text-lg max-w-xl mx-auto">
            Explore Ireland county by county. {totalWithContent} counties with
            stories so far.
          </p>
        </motion.div>

        {/* Province filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-2 mt-6 flex-wrap"
        >
          {provinces.map((p) => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase transition-all duration-300 border ${
                filter === p
                  ? "border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/10"
                  : "border-[#2a2520] text-[#9a8e7f] hover:border-[#9a8e7f]/40"
              }`}
            >
              {p === "all" ? "All Provinces" : p}
            </button>
          ))}
        </motion.div>
      </div>

      {/* SVG Map */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="max-w-3xl mx-auto px-4 mb-16"
      >
        <svg
          viewBox="0 0 606 776"
          className="w-full h-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* County fill paths */}
          {Object.entries(mapPaths).map(([mapSlug, data]) => {
            const region = mapRegions[mapSlug];
            const hasContent = region ? region.totalContent > 0 : false;
            const isVisible = visibleMapSlugs.includes(mapSlug);
            const isHovered = hovered === mapSlug;

            if (!isVisible && filter !== "all") return null;

            return (
              <path
                key={mapSlug}
                d={(data as { d: string }).d}
                fill={
                  !isVisible && filter !== "all"
                    ? "#1a1815"
                    : isHovered && hasContent
                      ? "#5a9c6a"
                      : hasContent
                        ? "#4A7C59"
                        : "#1e1b18"
                }
                stroke="#3a3530"
                strokeWidth="1"
                className={`transition-colors duration-300 ${
                  hasContent ? "cursor-pointer" : "cursor-default"
                }`}
                onMouseEnter={() => setHovered(mapSlug)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  if (hasContent && region) {
                    const targetSlug =
                      region.slugs.find(
                        (s) =>
                          counties.find((c) => c.slug === s)!.totalContent > 0
                      ) || region.slugs[0];
                    window.location.href = `/county/${targetSlug}`;
                  }
                }}
              />
            );
          })}

          {/* County symbol icons */}
          {Object.entries(mapCentroids).map(([mapSlug, pos]) => {
            const region = mapRegions[mapSlug];
            if (!region) return null;
            const isVisible = visibleMapSlugs.includes(mapSlug);
            if (!isVisible && filter !== "all") return null;
            const centroid = pos as { x: number; y: number };

            return (
              <text
                key={`icon-${mapSlug}`}
                x={centroid.x}
                y={centroid.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="24"
                className="pointer-events-none select-none"
                style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }}
              >
                {region.symbols[0]}
              </text>
            );
          })}
        </svg>

        {/* Hover tooltip */}
        {hovered && mapRegions[hovered] && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center"
          >
            <p className="text-[#f0ebe3] font-serif text-xl">
              {mapRegions[hovered].symbols[0]}{" "}
              {hovered === "northern-ireland"
                ? "Northern Ireland"
                : mapRegions[hovered].labels[0]}
            </p>
            <p className="text-[#c8a96e] text-sm">
              {mapRegions[hovered].cultures[0]}
            </p>
            {mapRegions[hovered].totalContent > 0 ? (
              <p className="text-[#9a8e7f] text-sm mt-1">
                {mapRegions[hovered].postCount} post
                {mapRegions[hovered].postCount !== 1 ? "s" : ""} &middot;{" "}
                {mapRegions[hovered].locationCount} location
                {mapRegions[hovered].locationCount !== 1 ? "s" : ""}
              </p>
            ) : (
              <p className="text-[#5a5550] text-sm mt-1">Coming soon</p>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Legend */}
      <div className="max-w-5xl mx-auto px-6 mb-12">
        <div className="flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#4A7C59]" />
            <span className="text-[#9a8e7f] text-xs">Has stories</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#1e1b18] border border-[#3a3530]" />
            <span className="text-[#9a8e7f] text-xs">Coming soon</span>
          </div>
        </div>
      </div>

      {/* County cards list */}
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-serif text-[#f0ebe3] mb-8 text-center">
          Counties with Stories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {counties
            .filter((c) => c.totalContent > 0)
            .sort((a, b) => b.totalContent - a.totalContent)
            .map((county, i) => (
              <motion.div
                key={county.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`/county/${county.slug}`}
                  className="group block p-5 rounded-xl bg-[#1a1815]/60 border border-[#2a2520] hover:border-[#4A7C59]/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{county.symbol}</span>
                    <div className="flex-1">
                      <h3 className="text-[#f0ebe3] font-serif text-lg group-hover:text-[#c8a96e] transition-colors">
                        {county.label}
                      </h3>
                      <p className="text-[#9a8e7f] text-sm">
                        {county.province} &middot; {county.culture}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#4A7C59] text-sm font-medium">
                        {county.totalContent}
                      </p>
                      <p className="text-[#5a5550] text-xs">
                        {county.totalContent === 1 ? "story" : "stories"}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
        </div>
      </div>
    </main>
  );
}
