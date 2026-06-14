/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Presentation,
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Settings,
  Database,
  Cpu,
  LineChart,
  ArrowRight,
  Workflow,
  DollarSign,
  AlertCircle,
  Building2,
  Sparkles,
} from "lucide-react";
import { PitchDeckSlide } from "../types";

export default function PitchDeck() {
  const [docTab, setDocTab] = useState<"pitch" | "system" | "api" | "db">("pitch");
  const [slideIndex, setSlideIndex] = useState<number>(0);

  const slides: PitchDeckSlide[] = [
    {
      title: "Kora AI: The Billion-Dollar African Infrastructure OS",
      subtitle: "A unified system to capture, analyze, and mitigate Africa's most expensive infrastructure leaks.",
      bullets: [
        "Infrastructure leaks, corruption, and flood disasters cost African nations over $45 Billion annually.",
        "Kora AI is a comprehensive AI-powered intelligence dashboard addressing these leakages in real-time.",
        "A holistic operational OS combining climate sensors, agricultural CV, diagnostic assistance, and procurement auditing.",
        "Social Impact paired with Enterprise SaaS scale.",
      ],
      metricLabel: "Total Addressable Market (TAM)",
      metricValue: "$12.8 Billion",
      visualType: "text",
    },
    {
      title: "The Problem Scenario: Overpriced and Vulnerable Networks",
      subtitle: "Four structural systemic pain-points preventing development.",
      bullets: [
        "Procurement Fraud: Collateral corruption inflates secondary highway bids up to 400% above market median.",
        "Climate Vulnerability: Flood surges displace millions and wipe out critical agrarian yields across river basins.",
        "Power Theft & Grid Outages: Non-technical power leakage and unstable grids cause daily blackouts.",
        "Diseases & Clinic Outpost Isolations: High-risk malaria/TB pathogens bypass early screening indexes inside rural boundaries.",
      ],
      metricLabel: "Annual Economic Loss (Sub-Saharan)",
      metricValue: "$45 Billion+",
      visualType: "pie",
    },
    {
      title: "Our Solution: The 10-Module Cognitive Framework",
      subtitle: "Unifying sensor telemetry, decentralized edge AI, and ML anomaly auditing.",
      bullets: [
        "Unified Dashboard: Real-time satellite mapping and IoT gateway coordinates tracking environmental vectors.",
        "Smart Models: Soil saturation predictors, crop leaf disease classifiers, respiratory diagnosis helpers.",
        "Transparency Portal: Multi-matrix price verification auditing bidding documents for contractor accountability.",
        "Smart transit overrides and grid optimization meters preventing fuel waste and load shedding.",
      ],
      metricLabel: "Kora Modules Standardized",
      metricValue: "10 Systems Online",
      visualType: "bar",
    },
    {
      title: "B2G & Enterprise SaaS Monetization Portfolio",
      subtitle: "A highly defensive, recurring commercial business model built for systemic permanence.",
      bullets: [
        "Government Subscriptions: Federal, State, and Municipal departments lease municipal risk platforms ($5M+ contracts).",
        "NGO Partnerships: Licensing real-time ecological and epidemiological telemetry to global agencies (e.g., USAID, WHO).",
        "Enterprise API Gateway: Premium infrastructure intelligence feeds to fintech banks, power distributors, and logistics firms.",
        "Agrarian Cooperatives: Visual crop optimization and yield modeling tailored for local farm councils.",
      ],
      metricLabel: "ARR Target (Year 3 Projections)",
      metricValue: "$48.5 Million",
      visualType: "text",
    },
    {
      title: "Tactical MVP & Go-to-Market Expansion Roadmap",
      subtitle: "A phased regional rollout designed for agile traction.",
      bullets: [
        "Phase 1 (MVP Pilot): Anchoring flood sensors at Niger Confluence (Lokoja) and agri drones in Eastern Cassava Clusters.",
        "Phase 2 (Federal Expansion): Scale procurement audit tools to Nigeria FCT ministry and Surulere grid optimization.",
        "Phase 3 (Pan-African Scale): Export baseline models to Kenya (agriculture), South Africa (smart city), and Ghana (water integrity).",
        "Key partners: NIMET (National Met Agency), local farming boards, power distributors.",
      ],
      metricLabel: "First Year Pilot Budget",
      metricValue: "$3.5M Seed",
      visualType: "roadmap",
    },
    {
      title: "Financial Flywheel & Projections",
      subtitle: "Illustrating projected ARR growth over 5 years against social impact metrics.",
      bullets: [
        "Year 1: $4.2M ARR - Baseline pilots deployed in Nigeria's South-West and South-East corridor districts.",
        "Year 2: $15.8M ARR - Integration of full anti-corruption models and grid controllers across federal levels.",
        "Year 3: $48.5M ARR - Integration of smart transit overlays in major regional capitals (Abuja, Lagos, Nairobi).",
        "Over 85 Million lives impacted and $6 Billion saved through proactive warnings and audited public spends.",
      ],
      metricLabel: "Projected 5-Year ARR Peak",
      metricValue: "$124 Million",
      visualType: "bar",
    },
    {
      title: "The Seed Investment Proposition",
      subtitle: "Join Kora AI as we deploy the modern cognitive systems operating Africa's digital infrastructure.",
      bullets: [
        "Offering Size: $15,000,000 Series Seed Round.",
        "Primary Allocations: 45% Core AI R&D and Model weights optimization, 30% Edge sensor fabrication, 25% GTM and B2G advocacy.",
        "Objective: Protect continental infrastructure networks, optimize national procurement transparency, and build a billion-dollar company.",
        "Ready for immediate trial deploy in Surulere and Lokoja confluence clusters.",
      ],
      metricLabel: "Ask Equity Alloc",
      metricValue: "18% Series Seed",
      visualType: "text",
    },
  ];

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div id="investor-docs-view" className="space-y-6">
      {/* Tab select Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-900 pb-4 gap-4">
        <div>
          <h1 className="text-xl font-sans font-black text-white flex items-center space-x-2">
            <Presentation className="w-5 h-5 text-amber-400" />
            <span>Kora AI Investor Room & Developers Desk</span>
          </h1>
          <p className="text-xs text-zinc-500">Explore built-in investor pitches, deployment blueprints, REST APIs, and database schemas.</p>
        </div>

        <div className="flex items-center space-x-1.5 bg-zinc-900 border border-zinc-800 p-1 rounded-xl">
          <button
            id="tab-pitch"
            onClick={() => setDocTab("pitch")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg font-mono transition-all ${
              docTab === "pitch" ? "bg-amber-500 text-black shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            PITCH DECK
          </button>
          <button
            id="tab-system"
            onClick={() => setDocTab("system")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg font-mono transition-all ${
              docTab === "system" ? "bg-emerald-600 text-white shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            ARCHITECTURE
          </button>
          <button
            id="tab-api"
            onClick={() => setDocTab("api")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg font-mono transition-all ${
              docTab === "api" ? "bg-emerald-600 text-white shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            API DOCS
          </button>
          <button
            id="tab-db"
            onClick={() => setDocTab("db")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg font-mono transition-all ${
              docTab === "db" ? "bg-emerald-600 text-white shadow" : "text-zinc-400 hover:text-white"
            }`}
          >
            DATABASE SCHEMA
          </button>
        </div>
      </div>

      {docTab === "pitch" && (
        <div className="bg-gradient-to-br from-zinc-950 to-amber-950/10 border border-amber-900/10 rounded-2xl p-6 shadow-2xl relative min-h-[460px] flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Presentation className="w-56 h-56 text-amber-500" />
          </div>

          <div className="space-y-6">
            {/* Upper index info */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                Founder Investor Pitch • Slide {slideIndex + 1} of {slides.length}
              </span>
              <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-amber-950/20 text-amber-400 border border-amber-900/30 rounded-full">
                SERIES SEED PRESENTATION
              </span>
            </div>

            {/* Slide Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Bullets text column */}
              <div className="md:col-span-8 space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight font-sans tracking-tight">
                  {slides[slideIndex].title}
                </h2>
                <h3 className="text-xs text-amber-300 font-mono italic">
                  {slides[slideIndex].subtitle}
                </h3>
                <ul className="space-y-3 pt-2">
                  {slides[slideIndex].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start text-xs text-zinc-400 leading-relaxed font-sans">
                      <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 mr-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Side Metric graphical visual */}
              <div className="md:col-span-4 bg-zinc-900/60 border border-zinc-900 p-5 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 min-h-[180px]">
                <div className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase">
                  {slides[slideIndex].metricLabel}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight bg-gradient-to-r from-white via-amber-200 to-amber-500 bg-clip-text text-transparent">
                  {slides[slideIndex].metricValue}
                </div>

                {slides[slideIndex].visualType === "pie" && (
                  <svg className="w-16 h-16" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.91" fill="none" stroke="#27272a" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.91" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="75 25" strokeDashoffset="25" />
                  </svg>
                )}

                {slides[slideIndex].visualType === "bar" && (
                  <div className="flex items-end justify-center space-x-2 h-12 w-full pt-2">
                    <div className="w-4 bg-zinc-800 h-4 rounded-t"></div>
                    <div className="w-4 bg-zinc-800 h-8 rounded-t"></div>
                    <div className="w-4 bg-amber-500 h-12 rounded-t shadow-[0_0_8px_rgba(245,158,11,0.3)]"></div>
                  </div>
                )}

                {slides[slideIndex].visualType === "roadmap" && (
                  <div className="flex items-center space-x-1.5 text-[9px] font-mono text-emerald-400">
                    <span>Pilot</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span>State</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span className="text-amber-400">Federal</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-between pt-6 border-t border-zinc-900/60 mt-6">
            <button
              id="slider-prev"
              onClick={handlePrevSlide}
              className="flex items-center space-x-1 hover:text-white text-zinc-400 text-xs transition-colors font-mono"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {/* Quick dot indices */}
            <div className="flex space-x-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSlideIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    slideIndex === idx ? "bg-amber-400" : "bg-zinc-800"
                  }`}
                />
              ))}
            </div>

            <button
              id="slider-next"
              onClick={handleNextSlide}
              className="flex items-center space-x-1 text-amber-400 hover:text-white text-xs transition-colors font-mono"
            >
              <span>Advancemet</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {docTab === "system" && (
        <div className="bg-zinc-950 border border-emerald-950/30 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center space-x-2 border-b border-zinc-900 pb-3">
            <Settings className="w-5 h-5 text-emerald-400" />
            <h2 className="font-sans text-sm font-bold text-white uppercase tracking-tight">Kora Real-time Multi-Tier Architecture</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-zinc-900/30 p-4 border border-zinc-900 rounded-xl space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Workflow className="w-4 h-4" />
                <span>Tier 1: Decentralized Edge</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Acoustic pipeline pressure sensors, meteorological river crest telemetry modules, and agricultural drone cameras scan continuous visual matrices. Soil pH parameters are normalized locally on custom low-wattage gateway devices.
              </p>
            </div>

            <div className="bg-zinc-900/30 p-4 border border-zinc-900 rounded-xl space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Cpu className="w-4 h-4" />
                <span>Tier 2: Core AI Processing</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Python FastAPI models execute neural weights. Crop disease classification uses Convolutional Neural Networks on PyTorch. Symptom matching and localized anti-corruption spending outlier audits map index pricing using server-side Gemini 3.5.
              </p>
            </div>

            <div className="bg-zinc-900/30 p-4 border border-zinc-900 rounded-xl space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Database className="w-4 h-4" />
                <span>Tier 3: Cloud & Persistence</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Persistent metrics synchronize on cloud databases (such as Firestore) paired with a high-performance Pinecone Vector DB indexing budget contracts semantics and medical clinical records securely.
              </p>
            </div>
          </div>
        </div>
      )}

      {docTab === "api" && (
        <div className="bg-zinc-950 border border-emerald-950/30 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-900 pb-3">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h2 className="font-sans text-sm font-bold text-white uppercase tracking-tight">Kora Integration API Specifications</h2>
          </div>

          <div className="space-y-4 font-mono text-xs">
            {/* Endpoint 1 */}
            <div className="border border-zinc-900 bg-zinc-900/30 p-4 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 font-bold font-sans flex items-center space-x-1.5">
                  <span className="bg-emerald-950/60 border border-emerald-900/30 px-1.5 py-0.5 rounded text-[10px] text-emerald-300 font-mono">POST</span>
                  <span>/api/chat</span>
                </span>
                <span className="text-zinc-500 font-mono text-[10px]">Gemini Intelligence Gateway</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed font-sans">
                Renders a unified generative solution response for the 10 core systems, feeding specific node contexts and dialogue histories into the Gemini 3.5 framework on the server.
              </p>
            </div>

            {/* Endpoint 2 */}
            <div className="border border-zinc-900 bg-zinc-900/30 p-4 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sky-400 font-bold font-sans flex items-center space-x-1.5">
                  <span className="bg-sky-950/60 border border-sky-900/30 px-1.5 py-0.5 rounded text-[10px] text-sky-300 font-mono">GET</span>
                  <span>/api/telemetry/nodes</span>
                </span>
                <span className="text-zinc-500 font-mono text-[10px]">Geospatial Node Readouts</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed font-sans">
                Aggregates real-time sensor metrics, traffic signal states, flood crest calculations, and energy buffers mapped to geographical coordinates across Lagos and Niger Basins.
              </p>
            </div>
          </div>
        </div>
      )}

      {docTab === "db" && (
        <div className="bg-zinc-950 border border-emerald-950/30 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-zinc-900 pb-3">
            <Database className="w-5 h-5 text-emerald-400" />
            <h2 className="font-sans text-sm font-bold text-white uppercase tracking-tight">Interactive Schema Key Structures</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-[11px] text-zinc-400">
            {/* Table 1 */}
            <div className="bg-zinc-900/30 p-4 border border-zinc-900 rounded-xl space-y-2">
              <div className="font-sans font-extrabold text-white text-xs pb-1 border-b border-zinc-800">
                1. TABLE: climate_telemetry
              </div>
              <div>id : UUID [PK]</div>
              <div>confluence_node : VARCHAR</div>
              <div>water_crest_height : DECIMAL</div>
              <div>soil_saturation : DECIMAL</div>
              <div>risk_level_code : ENUM</div>
            </div>

            {/* Table 2 */}
            <div className="bg-zinc-900/30 p-4 border border-zinc-900 rounded-xl space-y-2">
              <div className="font-sans font-extrabold text-white text-xs pb-1 border-b border-zinc-800">
                2. TABLE: tender_bids
              </div>
              <div>bid_uuid : UUID [PK]</div>
              <div>ministry_code : VARCHAR</div>
              <div>bidded_material_cost : BIGINT</div>
              <div>comparative_index_median : BIGINT</div>
              <div>anomaly_multiplier : DECIMAL</div>
            </div>

            {/* Table 3 */}
            <div className="bg-zinc-900/30 p-4 border border-zinc-900 rounded-xl space-y-2">
              <div className="font-sans font-extrabold text-white text-xs pb-1 border-b border-zinc-800">
                3. TABLE: clinical_screenings
              </div>
              <div>screening_id : UUID [PK]</div>
              <div>bilingual_dialect : VARCHAR</div>
              <div>symptom_binary_mask : INTEGER</div>
              <div>pathogen_evaluated : VARCHAR</div>
              <div>risk_index_score : BOOLEAN</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
