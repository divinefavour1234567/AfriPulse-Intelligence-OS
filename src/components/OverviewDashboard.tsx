/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Activity,
  DollarSign,
  MapPin,
  Crosshair,
  Shield,
  Eye,
  Radar,
  Radio,
  Clock,
  Sparkles,
  Play,
  HeartPulse,
} from "lucide-react";
import { SystemAlert, SatelliteCoord } from "../types";

interface OverviewProps {
  onSelectModule: (moduleId: string) => void;
  triggerNotification: (title: string, message: string, severity: "critical" | "warning" | "optimal") => void;
  copilotOpen: boolean;
  setCopilotOpen: (open: boolean) => void;
  setChatMessages: React.Dispatch<React.SetStateAction<any[]>>;
}

export default function OverviewDashboard({
  onSelectModule,
  triggerNotification,
  copilotOpen,
  setCopilotOpen,
  setChatMessages,
}: OverviewProps) {
  // Map visualization state
  const [mapMode, setMapMode] = useState<"standard" | "infra" | "thermal" | "drones">("infra");
  const [selectedCoord, setSelectedCoord] = useState<SatelliteCoord | null>(null);
  const [satelliteSpin, setSatelliteSpin] = useState<boolean>(true);

  // Simulated metrics state
  const [metrics, setMetrics] = useState({
    lossPrevented: 1240582400,
    gridAnomalies: 42,
    activeSensors: 1478,
    outbreakIndex: 2.1,
  });

  // Dynamic status feed
  const [activeAlerts, setActiveAlerts] = useState<SystemAlert[]>([
    {
      id: "al-1",
      sector: "Climate & Flood",
      title: "Niger-Benue Confluence Surge",
      message: "River telemetry at Lokoja exceeds 14.8m. Hydrological triggers active.",
      severity: "critical",
      timestamp: "14:52:10 UTC",
      region: "Lokoja Bypass",
      actionPending: true,
    },
    {
      id: "al-2",
      sector: "Agri-Intelligence",
      title: "Cassava Mosaic Infestation Vector",
      message: "Drone hyperspectral imagery scanned 40 hectares showing leaf mosaic anomalies.",
      severity: "warning",
      timestamp: "14:48:15 UTC",
      region: "Enugu Farm cluster",
      actionPending: true,
    },
    {
      id: "al-3",
      sector: "Anti-Corruption",
      title: "Flagged Tender Inflation",
      message: "Abuja Road rehabilitation tender flagged: Pricing anomaly exceeding model index (+340%).",
      severity: "critical",
      timestamp: "14:32:00 UTC",
      region: "Abuja FCT Office",
      actionPending: true,
    },
    {
      id: "al-4",
      sector: "Energy & Grid Smart",
      title: "Lagos Mainland Injection Siphon",
      message: "Non-technical loss pattern detected in sector 4B. Power theft risk: high.",
      severity: "warning",
      timestamp: "14:10:44 UTC",
      region: "Surulere Grid",
      actionPending: true,
    },
  ]);

  // Satellite coordinates
  const pointsOfInterest: SatelliteCoord[] = [
    { id: "lag", name: "Lagos Mainland Control Gateway", lat: 6.5244, lng: 3.3792, metric: "Traffic congestion: 82% • Grid: Recalibrating", signalStrength: 98, type: "gateway", status: "warning" },
    { id: "con", name: "Lokoja Rivers Confluence", lat: 7.7969, lng: 6.7402, metric: "Hydrologic crest: 14.82 meters (CRITICAL)", signalStrength: 87, type: "sensor", status: "offline" },
    { id: "enu", name: "Enugu Cassava Prototyping Cluster", lat: 6.4584, lng: 7.5086, metric: "NPV index: 0.62. Phytophagous mites detected", signalStrength: 92, type: "sensor", status: "online" },
    { id: "ph", name: "Port-Harcourt Pipe Corridor A4", lat: 4.8156, lng: 7.0498, metric: "Pipeline Integrity Index: 98.4% (Optimal)", signalStrength: 95, type: "drone", status: "online" },
    { id: "abj", name: "Abuja FCT Central Optimizer", lat: 9.0765, lng: 7.3986, metric: "Public contract audits scanning 14 active bids", signalStrength: 100, type: "gateway", status: "online" },
  ];

  // Tick the variables for live feel
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        lossPrevented: prev.lossPrevented + Math.floor(Math.random() * 850) + 150,
        gridAnomalies: Math.max(0, prev.gridAnomalies + (Math.random() > 0.6 ? 1 : Math.random() > 0.5 ? -1 : 0)),
        activeSensors: prev.activeSensors + (Math.random() > 0.8 ? 1 : Math.random() > 0.85 ? -1 : 0),
        outbreakIndex: Math.min(10, Math.max(0, +(prev.outbreakIndex + (Math.random() * 0.2 - 0.1)).toFixed(2))),
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Set default coordinate on startup
  useEffect(() => {
    if (!selectedCoord) {
      setSelectedCoord(pointsOfInterest[0]);
    }
  }, []);

  // Action dispatcher
  const handleAcknowledgeAlert = (alertId: string, headline: string) => {
    setActiveAlerts((prev) => prev.filter((item) => item.id !== alertId));
    triggerNotification("Dispatch Authorized", `Drone surveillance intercept routing to: ${headline}`, "optimal");
  };

  const handleConsultCopilot = (topic: string) => {
    setCopilotOpen(true);
    setChatMessages((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        sender: "user",
        text: `Consult Kora Co-Pilot: Analyze operational risks and suggest tactical mitigations for the threat regarding: "${topic}"`,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  return (
    <div id="overview-view" className="space-y-6">
      {/* Banner / Strategic Overview HUD */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-zinc-950 to-amber-950/20 border border-emerald-950/50 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono font-bold tracking-wider uppercase">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
            <span>KORA AI • Operations Hub West Africa</span>
          </div>
          <h1 className="font-sans text-2xl font-black text-white leading-tight">
            Continental Infrastructure <span className="text-amber-400">Intelligence Stream</span>
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl">
            Sensing and mitigating ecological, commercial, transit and civic vulnerabilities across sub-Saharan networks in real-time.
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-zinc-900/60 border border-emerald-900/20 px-4 py-3 rounded-xl">
          <Clock className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
              Network Pulse
            </div>
            <div className="text-sm font-bold text-white font-mono">
              2026-05-29 14:52 UT
            </div>
          </div>
        </div>
      </div>

      {/* Billion-Dollar Infrastructure KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-gradient-to-br from-zinc-950 to-emerald-950/20 border border-emerald-950/40 p-5 rounded-2xl relative overflow-hidden group shadow-lg">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-all">
            <DollarSign className="w-16 h-16 text-emerald-400" />
          </div>
          <div className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            Asset Value Safeguarded
          </div>
          <div className="text-2xl font-black text-white font-mono tracking-tight">
            ${metrics.lossPrevented.toLocaleString()}
          </div>
          <p className="text-xs text-emerald-400 mt-2 flex items-center space-x-1 font-sans">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+$2.4K / minute prevented</span>
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-gradient-to-br from-zinc-950 to-amber-950/20 border border-amber-950/30 p-5 rounded-2xl relative overflow-hidden group shadow-lg">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-all">
            <Activity className="w-16 h-16 text-amber-500" />
          </div>
          <div className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            Sustained Grid Voltage
          </div>
          <div className="text-2xl font-black text-amber-400 font-mono tracking-tight">
            99.86%
          </div>
          <p className="text-xs text-zinc-400 mt-2 flex items-center space-x-1.5 font-sans">
            <Shield className="w-3.5 h-3.5 text-amber-500" />
            <span>{metrics.gridAnomalies} active localized anomalies flagged</span>
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-gradient-to-br from-zinc-950 to-lime-950/20 border border-lime-950/30 p-5 rounded-2xl relative overflow-hidden group shadow-lg">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-all">
            <Radar className="w-16 h-16 text-lime-400" />
          </div>
          <div className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            Strategic Sensors Anchored
          </div>
          <div className="text-2xl font-black text-lime-400 font-mono tracking-tight">
            {metrics.activeSensors.toLocaleString()}
          </div>
          <p className="text-xs text-zinc-400 mt-2 flex items-center space-x-1.5 font-sans">
            <Activity className="w-3.5 h-3.5 text-lime-400 animate-pulse" />
            <span>All gateway signals active</span>
          </p>
        </div>

        {/* Metric 4 */}
        <div className="bg-gradient-to-br from-zinc-950 to-rose-950/20 border border-rose-950/30 p-5 rounded-2xl relative overflow-hidden group shadow-lg">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-all">
            <HeartPulse className="w-16 h-16 text-rose-400" />
          </div>
          <div className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            Epidemiological Risk Index
          </div>
          <div className="text-2xl font-black text-rose-400 font-mono tracking-tight">
            {metrics.outbreakIndex} / 10
          </div>
          <p className="text-xs text-rose-400 mt-2 flex items-center space-x-1.5 font-sans">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>Low hazard levels tracked</span>
          </p>
        </div>
      </div>

      {/* Main Map and Telemetry Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Beautiful Interactive SVG Map (Col span 7) */}
        <div className="lg:col-span-7 bg-zinc-950 border border-emerald-950/30 rounded-2xl p-5 flex flex-col justify-between shadow-xl min-h-[500px]">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
              <div className="flex items-center space-x-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
                <h2 className="font-sans text-base font-bold text-white flex items-center space-x-2">
                  <span>Tactical Geospatial Satellite Stream</span>
                </h2>
              </div>
              <div className="flex items-center space-x-1.5 bg-zinc-900 border border-zinc-800 p-1 rounded-lg">
                {(["infra", "thermal", "drones"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => {
                      setMapMode(mode);
                      triggerNotification("Satellite Sensor Flip", `Toggled layout to: ${mode.toUpperCase()} overlay`, "optimal");
                    }}
                    className={`px-2.5 py-1 text-[10px] font-mono rounded font-bold uppercase ${
                      mapMode === mode
                        ? "bg-emerald-600 text-white shadow-inner"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-zinc-400 mb-3 font-mono leading-relaxed">
              *Interactive vector layout. Hover and click node vectors to feed satellite telemetry data to selected module processors.*
            </p>
          </div>

          {/* Glowing Animated SVG Map Grid */}
          <div className="relative flex-1 flex items-center justify-center p-2 rounded-xl bg-gradient-to-b from-zinc-950 to-zinc-900 border border-zinc-900/60 overflow-hidden min-h-[350px]">
            {/* Background scanline overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

            {/* Futuristic Vector African Outline and Grid */}
            <svg
              className="w-full h-full max-w-md max-h-[340px] pointer-events-auto"
              viewBox="0 0 400 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Radial heat glow under map */}
              {mapMode === "thermal" && (
                <>
                  <circle cx="120" cy="190" r="45" fill="rgba(239, 68, 68, 0.12)" filter="blur(16px)" />
                  <circle cx="190" cy="140" r="30" fill="rgba(245, 158, 11, 0.15)" filter="blur(12px)" />
                  <circle cx="210" cy="210" r="35" fill="rgba(168, 85, 247, 0.1)" filter="blur(14px)" />
                </>
              )}

              {/* Grid Lines */}
              <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(16,185,129,0.05)" strokeDasharray="3 3" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(16,185,129,0.05)" strokeDasharray="3 3" />
              <line x1="100" y1="0" x2="100" y2="300" stroke="rgba(16,185,129,0.05)" strokeDasharray="3 3" />
              <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(16,185,129,0.05)" strokeDasharray="3 3" />
              <line x1="300" y1="0" x2="300" y2="300" stroke="rgba(16,185,129,0.05)" strokeDasharray="3 3" />

              {/* Futuristic Vector Map of Nigeria/Gulf of Guinea */}
              <path
                d="M40 230 C 50 200, 70 190, 80 170 C 90 150, 115 160, 120 135 C 130 110, 160 100, 190 95 C 230 90, 260 81, 280 87 C 310 93, 310 120, 320 145 C 330 170, 350 180, 345 205 C 340 230, 320 220, 305 230 C 290 240, 270 250, 255 242 C 240 235, 230 220, 215 225 C 200 230, 190 248, 175 250 C 160 252, 140 238, 120 248 C 100 258, 80 250, 60 255 Z"
                fill={
                  mapMode === "thermal"
                    ? "rgba(16, 185, 129, 0.04)"
                    : mapMode === "drones"
                    ? "rgba(16, 185, 129, 0.08)"
                    : "rgba(16, 185, 129, 0.12)"
                }
                stroke="rgb(16, 185, 129)"
                strokeWidth="1.5"
                strokeOpacity="0.6"
                className="transition-colors duration-500"
              />

              {/* Waterway flows Niger & Benue confluence outline */}
              <path
                d="M 60 255 L 120 248 C 140 238, 150 221, 160 200 L 195 195 Q 230 190 280 130"
                stroke="rgba(14, 165, 233, 0.8)"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M 320 215 L 260 210 Q 220 205 195 195"
                stroke="rgba(14, 165, 233, 0.6)"
                strokeWidth="1.5"
                fill="none"
              />

              {/* Drone Sector Vectors (Drones overlay mode) */}
              {mapMode === "drones" && (
                <>
                  <circle cx="160" cy="200" r="60" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="0.5" strokeDasharray="2 3" className="animate-spin" style={{ transformOrigin: "160px 200px", animationDuration: "12s" }} />
                  <path d="M60 255 L 120 135" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1" strokeDasharray="3 3 animate-pulse" />
                  <path d="M190 95 L 215 225" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1" strokeDasharray="3 3 animate-pulse" />
                </>
              )}

              {/* Satellite scan sweep line */}
              {satelliteSpin && (
                <line
                  x1="0"
                  y1="0"
                  x2="400"
                  y2="0"
                  stroke="rgba(16, 185, 129, 0.3)"
                  strokeWidth="2"
                  className="animate-[bounce_6s_infinite]"
                />
              )}

              {/* Interaction Nodes */}
              {pointsOfInterest.map((p) => {
                const isSelected = selectedCoord?.id === p.id;
                let colorClass = "fill-emerald-400 stroke-emerald-950";
                if (p.status === "warning") colorClass = "fill-amber-400 stroke-amber-950 animate-pulse";
                if (p.status === "offline") colorClass = "fill-red-500 stroke-red-950 animate-ping";

                const screenX = p.lng * 22 + 40; // Simulated mapping scaler
                const screenY = 300 - (p.lat * 20 + 30);

                return (
                  <g
                    key={p.id}
                    onClick={() => {
                      setSelectedCoord(p);
                      triggerNotification("Gateway Loaded", `Engaged network node: ${p.name}`, "optimal");
                    }}
                    className="cursor-pointer group"
                  >
                    {/* Ring highlight helper */}
                    <circle
                      cx={screenX}
                      cy={screenY}
                      r={isSelected ? "14" : "8"}
                      fill="none"
                      stroke={p.status === "offline" ? "rgba(239, 68, 68, 0.4)" : "rgba(16, 185, 129, 0.3)"}
                      strokeWidth="1.5"
                      className="group-hover:scale-125 transition-transform origin-center animate-ping"
                    />
                    <circle
                      cx={screenX}
                      cy={screenY}
                      r={isSelected ? "7" : "5"}
                      className={`${colorClass} transition-all duration-300`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Tactical GPS readout card */}
            <div className="absolute bottom-3 left-3 bg-zinc-950/90 border border-emerald-950/60 p-3 rounded-lg max-w-[240px] text-zinc-300 text-[10px] font-mono leading-relaxed shadow-lg">
              <div className="flex items-center space-x-1 mb-1 text-emerald-400 font-bold uppercase">
                <Radar className="w-3.5 h-3.5" />
                <span>Stream Coordinates:</span>
              </div>
              <div>Lat: <span className="text-white font-bold">{selectedCoord?.lat.toFixed(4)}°N</span></div>
              <div>Lng: <span className="text-white font-bold">{selectedCoord?.lng.toFixed(4)}°E</span></div>
              <div>Sig: <span className="text-amber-400">{selectedCoord?.signalStrength}% (High-Band)</span></div>
              <div className="mt-1.5 border-t border-zinc-900 pt-1 text-zinc-400">
                Type: <span className="text-emerald-400 lowercase uppercase">{selectedCoord?.type}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Selected Node Details & Quick Access (Col span 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="bg-zinc-950 border border-emerald-950/30 rounded-2xl p-5 shadow-xl flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-zinc-400 mb-3 text-xs font-mono font-bold tracking-wider uppercase">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Operational Node Telemetry</span>
              </div>

              {selectedCoord ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-black text-white">{selectedCoord.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded border ${
                        selectedCoord.status === "online"
                          ? "bg-emerald-950/50 text-emerald-400 border-emerald-900/40"
                          : selectedCoord.status === "warning"
                          ? "bg-amber-950/50 text-amber-500 border-amber-900/30"
                          : "bg-red-950/50 text-red-500 border-red-900/30"
                      }`}>
                        Status: {selectedCoord.status}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500">
                        West Africa Corridor
                      </span>
                    </div>
                  </div>

                  {/* Telemetry metrics details */}
                  <div className="bg-zinc-900/60 border border-zinc-900 p-3 rounded-lg space-y-3">
                    <div className="text-xs text-zinc-400">
                      <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider mb-1">
                        Node Sensor Readout
                      </div>
                      <p className="font-semibold text-white leading-relaxed">
                        {selectedCoord.metric}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-[10px] font-mono border-t border-zinc-900/60 pt-2 text-zinc-400">
                      <div>
                        Inflow Drift: <span className="text-emerald-400 font-bold">+1.24 L/s</span>
                      </div>
                      <div>
                        Alarms Flagged: <span className="text-rose-400 font-bold">0 Active</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    Each Kora intelligence node relays predictive indices of agricultural, ecological, and transit vectors directly to local municipal bodies.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-zinc-500 font-mono">
                  Select a geospatial node to render operational telemetry.
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-900 mt-4 space-y-2">
              <button
                id="consult-node-copilot"
                onClick={() => handleConsultCopilot(selectedCoord?.name || "Lagos Mains")}
                className="w-full flex items-center justify-center space-x-2 bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-800/30 text-emerald-300 transition-colors py-2 px-3 rounded-xl text-xs font-bold"
              >
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Relay Node Context to AI Copilot</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  id="direct-to-flood"
                  onClick={() => onSelectModule("flood")}
                  className="text-center bg-zinc-900/80 hover:bg-zinc-900 text-zinc-300 p-2 rounded-xl text-xs border border-zinc-800 transition-colors"
                >
                  Flood Forecast
                </button>
                <button
                  id="direct-to-agri"
                  onClick={() => onSelectModule("agri")}
                  className="text-center bg-zinc-900/80 hover:bg-zinc-900 text-zinc-300 p-2 rounded-xl text-xs border border-zinc-800 transition-colors"
                >
                  Agri-Intel Panel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Extreme Low-Severity Alert Desk section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Threat intercept room (Col span 7) */}
        <div className="md:col-span-7 bg-zinc-950 border border-emerald-950/30 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 animate-bounce" />
              <h2 className="font-sans text-sm font-bold text-white uppercase tracking-tight">
                Predictive Threat Log
              </h2>
            </div>
            <span className="text-[10px] font-mono text-zinc-500">
              Live Intercept Queue
            </span>
          </div>

          <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
            {activeAlerts.length > 0 ? (
              activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  id={`alert-card-${alert.id}`}
                  className={`p-3.5 rounded-xl border transition-all duration-300 relative group overflow-hidden ${
                    alert.severity === "critical"
                      ? "bg-red-950/10 border-red-900/30 text-rose-300"
                      : "bg-amber-950/10 border-amber-900/30 text-amber-300"
                  }`}
                >
                  <div className="absolute top-0 right-0 p-1.5 opacity-20 text-[9px] font-mono">
                    {alert.timestamp}
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase mb-1">
                    <span className={alert.severity === "critical" ? "text-red-400" : "text-amber-400"}>
                      [{alert.sector}]
                    </span>
                    <span className="text-zinc-500">•</span>
                    <span className="text-zinc-300">{alert.region}</span>
                  </div>
                  <h3 className="text-sm font-black text-white tracking-tight mb-1 group-hover:text-amber-300 transition-colors">
                    {alert.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                    {alert.message}
                  </p>

                  <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-zinc-900/60">
                    <button
                      id={`ack-${alert.id}`}
                      onClick={() => handleAcknowledgeAlert(alert.id, alert.title)}
                      className="bg-zinc-900/80 hover:bg-zinc-900 text-white border border-zinc-800 text-[10px] px-2.5 py-1.5 rounded-lg font-bold"
                    >
                      Acknowledge & Dispatch Trace
                    </button>
                    <button
                      id={`consult-copilot-alert-${alert.id}`}
                      onClick={() => handleConsultCopilot(`${alert.sector} - ${alert.title}`)}
                      className="bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-300 text-[10px] border border-emerald-800/20 px-2.5 py-1.5 rounded-lg"
                    >
                      Consult Kora Co-Pilot
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-zinc-500 font-mono text-xs border border-zinc-900 rounded-xl bg-zinc-900/30">
                ⚡ Threat environment index optimal. All pipeline and climate warnings decoupled.
              </div>
            )}
          </div>
        </div>

        {/* Live System Log & Activity Graph (Col span 5) */}
        <div className="md:col-span-5 bg-zinc-950 border border-emerald-950/30 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <h2 className="font-sans text-sm font-bold text-white uppercase tracking-tight">
                  Telemetry Flow Index
                </h2>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 animate-pulse">
                [LIVE DRIFT]
              </span>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Calculated transit congestion trends & power transmission efficiency for Nigeria metroplex regions (6:00 AM - 12:00 PM).
              </p>

              {/* Responsive custom animated SVG diagram represents Lagos/Mainland traffic vs Solar energy yields */}
              <div className="relative border border-zinc-900 bg-zinc-900/30 p-2 rounded-xl min-h-[140px] flex items-center justify-center">
                <svg className="w-full h-full max-h-[120px]" viewBox="0 0 200 80">
                  {/* Grid bars */}
                  <line x1="10" y1="10" x2="190" y2="10" stroke="rgba(255,255,255,0.03)" />
                  <line x1="10" y1="40" x2="190" y2="40" stroke="rgba(255,255,255,0.03)" />
                  <line x1="10" y1="70" x2="190" y2="70" stroke="rgba(255,255,255,0.03)" />

                  {/* Flow curve 1 (Transit Congestion - Redline) */}
                  <path
                    d="M 10 65 Q 40 15, 80 45 T 150 15 T 190 60"
                    fill="none"
                    stroke="rgba(244, 63, 94, 0.74)"
                    strokeWidth="1.5"
                    strokeDasharray="180"
                    strokeDashoffset="0"
                    className="animate-[pulse_4s_infinite]"
                  />

                  {/* Flow curve 2 (Grid Solar capacity - Emeral) */}
                  <path
                    d="M 10 50 Q 50 70, 90 20 T 160 65 T 190 30"
                    fill="none"
                    stroke="rgba(16, 185, 129, 0.74)"
                    strokeWidth="1.5"
                    className="animate-[pulse_3s_infinite]"
                  />

                  {/* Labels on chart */}
                  <text x="12" y="15" fill="rgba(244,63,94,0.7)" fontSize="5" fontFamily="monospace">Lagos City Jam Index</text>
                  <text x="12" y="24" fill="rgba(16,185,129,0.7)" fontSize="5" fontFamily="monospace">Solar Grid Buffer</text>
                  <text x="165" y="75" fill="rgba(255,255,255,0.3)" fontSize="5" fontFamily="monospace">12H Sync</text>
                </svg>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-900 mt-4 text-center">
            <button
              id="view-financial-fraud"
              onClick={() => onSelectModule("fintech")}
              className="text-xs text-amber-400 hover:text-white transition-colors flex items-center justify-center space-x-1 mx-auto font-mono"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>Inspect Anti-Fraud Transaction Stream →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
