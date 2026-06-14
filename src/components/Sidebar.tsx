/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Compass,
  CloudRain,
  Leaf,
  Activity,
  Shield,
  Lightbulb,
  FileSearch,
  TrafficCone,
  BookOpen,
  Droplet,
  CreditCard,
  Presentation,
  Bot,
  Layers,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  copilotOpen: boolean;
  setCopilotOpen: (open: boolean) => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  copilotOpen,
  setCopilotOpen,
}: SidebarProps) {
  const primaryModules = [
    { id: "overview", name: "Strategic Overview", icon: Compass, color: "text-emerald-400" },
    { id: "pitch", name: "Investor & Tech Deck", icon: Presentation, color: "text-amber-400" },
  ];

  const coreAIModules = [
    { id: "flood", name: "Flood & Climate", icon: CloudRain, color: "text-sky-400" },
    { id: "agri", name: "Agri-Intelligence", icon: Leaf, color: "text-lime-400" },
    { id: "health", name: "Healthcare Diagnostic", icon: Activity, color: "text-rose-400" },
    { id: "security", name: "Security & Crime AI", icon: Shield, color: "text-red-400" },
    { id: "energy", name: "Energy & Grid Smart", icon: Lightbulb, color: "text-yellow-400" },
    { id: "procurement", name: "Procurement Transparency", icon: FileSearch, color: "text-teal-400" },
    { id: "city", name: "Smart City & Transport", icon: TrafficCone, color: "text-orange-400" },
    { id: "edu", name: "Cognitive Edu-Tutor", icon: BookOpen, color: "text-violet-400" },
    { id: "water", name: "Water & Pipeline AI", icon: Droplet, color: "text-cyan-400" },
    { id: "fintech", name: "Fintech Fraud Defense", icon: CreditCard, color: "text-indigo-400" },
  ];

  return (
    <aside id="sidebar-nav" className="w-80 bg-zinc-950 border-r border-emerald-950/40 p-5 flex flex-col justify-between text-zinc-300 select-none overflow-y-auto">
      <div>
        {/* Core Branding */}
        <div className="flex items-center space-x-3 mb-8 px-2">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-700 to-amber-600 shadow-lg shadow-emerald-950/50">
            <Layers className="w-5 h-5 text-white animate-pulse" />
            <div className="absolute inset-0 rounded-xl border border-white/20"></div>
          </div>
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-sans font-extrabold text-xl tracking-tight text-white bg-clip-text">
                KORA <span className="text-amber-400">AI</span>
              </span>
              <span className="text-[9px] bg-emerald-900/40 text-emerald-300 font-mono px-1.5 py-0.5 rounded border border-emerald-800/30">
                INTEL-0
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase">
              African Infra OS
            </p>
          </div>
        </div>

        {/* Primary Dashboards */}
        <div className="mb-6">
          <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-zinc-500 px-2 block mb-2">
            Command Center
          </span>
          <nav className="space-y-1">
            {primaryModules.map((m) => {
              const Icon = m.icon;
              const isActive = activeTab === m.id;
              return (
                <button
                  key={m.id}
                  id={`sidebar-tab-${m.id}`}
                  onClick={() => setActiveTab(m.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-300 text-left group ${
                    isActive
                      ? "bg-emerald-950/50 border border-emerald-800/30 text-white shadow-md shadow-emerald-950/20"
                      : "hover:bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? m.color : "text-zinc-500 group-hover:text-zinc-300"}`} />
                    <span className="font-sans text-sm font-medium">{m.name}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "text-emerald-400 rotate-90" : "text-zinc-600 group-hover:translate-x-0.5"}`} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Core AI Intelligence Modules */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-zinc-500">
              AI Core Modules
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-yellow-900/20 text-yellow-500 border border-yellow-900/30 rounded-full animate-pulse">
              10 Online
            </span>
          </div>
          <nav className="space-y-0.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
            {coreAIModules.map((m) => {
              const Icon = m.icon;
              const isActive = activeTab === m.id;
              return (
                <button
                  key={m.id}
                  id={`sidebar-tab-${m.id}`}
                  onClick={() => setActiveTab(m.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all duration-300 text-left group ${
                    isActive
                      ? "bg-emerald-950/40 border border-emerald-900/20 text-white shadow"
                      : "hover:bg-zinc-900/40 text-zinc-400 hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? m.color : "text-zinc-500 group-hover:text-zinc-300"}`} />
                    <span className="font-sans text-[13px] font-medium tracking-tight truncate max-w-[170px]">{m.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></div>}
                    <ChevronRight className={`w-3 h-3 text-zinc-600 group-hover:translate-x-0.5 ${isActive ? "text-emerald-400" : ""}`} />
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Floating Copilot Toggler */}
      <div className="pt-4 border-t border-zinc-900/80">
        <button
          id="copilot-toggle-sidebar"
          onClick={() => setCopilotOpen(!copilotOpen)}
          className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 border ${
            copilotOpen
              ? "bg-amber-950/20 border-amber-800/30 text-amber-300"
              : "bg-emerald-950/20 hover:bg-emerald-900/20 border-emerald-900/20 text-emerald-300 hover:text-white"
          }`}
        >
          <div className="relative">
            <Bot className="w-5 h-5 animate-bounce" />
            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-amber-400" />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold font-sans tracking-wide">
              Kora AI Copilot
            </div>
            <div className="text-[10px] font-mono text-zinc-500">
              {copilotOpen ? "Interactive Stream Active" : "Ask infrastructure consult"}
            </div>
          </div>
        </button>

        <div className="mt-4 text-[9px] text-zinc-600 px-2 font-mono text-center">
          Kora AI Intelligence v2.0 • Nigerian Hub
        </div>
      </div>
    </aside>
  );
}
