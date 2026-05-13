"use client";

import { useState, useMemo } from "react";
import { dashboardData, type TimeFrame, type StatCard, type AttackEvent, type NewsItem } from "@/lib/data";

export default function DashboardPage() {
  const [timeFrame, setTimeFrame] = useState<TimeFrame>("24h");
  const [sortKey, setSortKey] = useState<"time" | "type" | "location">("time");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    events: true,
    news: true,
    regions: true,
  });
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<AttackEvent | null>(null);

  const data = dashboardData[timeFrame];

  const sortedEvents = useMemo(() => {
    const events = [...data.recentEvents];
    events.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "time") {
        cmp = a.time.localeCompare(b.time);
      } else if (sortKey === "type") {
        cmp = a.type.localeCompare(b.type);
      } else if (sortKey === "location") {
        cmp = a.location.localeCompare(b.location);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return events;
  }, [data.recentEvents, sortKey, sortDir]);

  const toggleSort = (key: typeof sortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const statusColor = {
    critical: "bg-red-600",
    warning: "bg-amber-500",
    normal: "bg-emerald-500",
  };

  const cardColor = {
    red: "border-red-500 bg-red-50/20",
    amber: "border-amber-500 bg-amber-50/20",
    blue: "border-blue-500 bg-blue-50/20",
    emerald: "border-emerald-500 bg-emerald-50/20",
    slate: "border-slate-500 bg-slate-50/20",
  };

  const trendIcon = {
    up: "↑",
    down: "↓",
    neutral: "→",
  };

  const eventStatusBadge: Record<string, string> = {
    confirmed: "bg-red-600 text-white",
    intercepted: "bg-emerald-600 text-white",
    damage: "bg-amber-600 text-white",
  };

  const regionStatusColor: Record<string, string> = {
    severe: "bg-red-100 text-red-800 border-red-300",
    moderate: "bg-amber-100 text-amber-800 border-amber-300",
    minor: "bg-blue-100 text-blue-800 border-blue-300",
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-6 font-mono">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b border-slate-700 pb-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-white">{data.title}</h1>
          <span className={`inline-block w-3 h-3 rounded-full ${statusColor[data.status]} animate-pulse`} title={data.status} />
        </div>
        <div className="flex items-center gap-2 mt-2 md:mt-0">
          <span className="text-xs text-slate-400">Last updated: {data.lastUpdated}</span>
          <div className="flex gap-1">
            {(["24h", "7d", "30d"] as TimeFrame[]).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeFrame(tf)}
                className={`px-2 py-1 text-xs rounded ${
                  timeFrame === tf
                    ? "bg-blue-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Stat Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {data.statCards.map((card: StatCard, idx: number) => (
          <div
            key={idx}
            className={`relative border-2 rounded-lg p-4 transition-all duration-200 cursor-default ${cardColor[card.color || "slate"]} ${
              hoveredCard === `card-${idx}` ? "shadow-lg shadow-blue-500/20 scale-[1.02]" : ""
            }`}
            onMouseEnter={() => setHoveredCard(`card-${idx}`)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-slate-400">{card.label}</span>
              {card.trend && (
                <span
                  className={`text-xs font-bold ${
                    card.trend === "up"
                      ? "text-red-400"
                      : card.trend === "down"
                      ? "text-emerald-400"
                      : "text-slate-400"
                  }`}
                >
                  {trendIcon[card.trend]} {card.trendValue}
                </span>
              )}
            </div>
            <div className="mt-1">
              <span className="text-4xl font-extrabold text-white">{card.value}</span>
              {card.unit && <span className="ml-1 text-sm text-slate-400">{card.unit}</span>}
            </div>
            {hoveredCard === `card-${idx}` && card.detail && (
              <div className="absolute bottom-12 left-0 right-0 bg-slate-800 text-xs text-slate-200 p-2 rounded shadow-lg border border-slate-600 z-10">
                {card.detail}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Secondary Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Events Table */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
          <button
            onClick={() => toggleSection("events")}
            className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Recent Events</h2>
            <span className="text-slate-400 text-xs">{expandedSections.events ? "▼" : "▶"}</span>
          </button>
          {expandedSections.events && (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th
                      className="px-3 py-2 text-left cursor-pointer hover:text-blue-400"
                      onClick={() => toggleSort("time")}
                    >
                      Time {sortKey === "time" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                    </th>
                    <th
                      className="px-3 py-2 text-left cursor-pointer hover:text-blue-400"
                      onClick={() => toggleSort("type")}
                    >
                      Type {sortKey === "type" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                    </th>
                    <th
                      className="px-3 py-2 text-left cursor-pointer hover:text-blue-400"
                      onClick={() => toggleSort("location")}
                    >
                      Location {sortKey === "location" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                    </th>
                    <th className="px-3 py-2 text-left">Status</th>
                    <th className="px-3 py-2 text-left">Casualties</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedEvents.map((event: AttackEvent) => (
                    <tr
                      key={event.id}
                      className="border-b border-slate-700 hover:bg-slate-700/50 cursor-pointer"
                      onClick={() => setSelectedEvent(event)}
                    >
                      <td className="px-3 py-2 text-slate-300">{event.time}</td>
                      <td className="px-3 py-2 text-slate-200">{event.type}</td>
                      <td className="px-3 py-2 text-slate-300">{event.location}</td>
                      <td className="px-3 py-2">
                        <span className={`px-1.5 py-0.5 rounded text-xs ${eventStatusBadge[event.status] || "bg-slate-600"}`}>
                          {event.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-300">{event.casualties || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* News Feed */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
          <button
            onClick={() => toggleSection("news")}
            className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">News Feed</h2>
            <span className="text-slate-400 text-xs">{expandedSections.news ? "▼" : "▶"}</span>
          </button>
          {expandedSections.news && (
            <ul className="divide-y divide-slate-700">
              {data.newsFeed.map((news: NewsItem) => (
                <li key={news.id} className="px-4 py-3 hover:bg-slate-700/50">
                  <a
                    href={news.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-300 hover:text-blue-200 underline decoration-blue-500/30"
                  >
                    {news.headline}
                  </a>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                    <span>{news.source}</span>
                    <span>•</span>
                    <span>{news.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Regional Impact Section */}
      <div className="mt-6 bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
        <button
          onClick={() => toggleSection("regions")}
          className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Regional Impact</h2>
          <span className="text-slate-400 text-xs">{expandedSections.regions ? "▼" : "▶"}</span>
        </button>
        {expandedSections.regions && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 p-4">
            {data.regionalImpact.map((region, idx) => (
              <div
                key={idx}
                className={`border rounded-lg px-3 py-2 ${regionStatusColor[region.status] || "bg-slate-700 text-slate-300 border-slate-600"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{region.district}</span>
                  <span className="text-xs uppercase font-bold">{region.status}</span>
                </div>
                <p className="text-xs mt-1 opacity-80">{region.details}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal for event detail */}
      {selectedEvent && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-slate-800 border border-slate-600 rounded-lg p-6 max-w-md w-full mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Event Detail</h3>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-slate-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Time:</span>
                <span className="text-slate-200">{selectedEvent.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Type:</span>
                <span className="text-slate-200">{selectedEvent.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Location:</span>
                <span className="text-slate-200">{selectedEvent.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className={`px-1.5 py-0.5 rounded text-xs ${eventStatusBadge[selectedEvent.status] || "bg-slate-600"}`}>
                  {selectedEvent.status}
                </span>
              </div>
              {selectedEvent.casualties && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Casualties:</span>
                  <span className="text-slate-200">{selectedEvent.casualties}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
