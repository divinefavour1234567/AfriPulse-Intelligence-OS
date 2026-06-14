/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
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
  AlertTriangle,
  Cpu,
  Upload,
  Play,
  CheckCircle2,
  RefreshCw,
  Sliders,
  Volume2,
  Award,
  TrendingUp,
  Search,
  Check,
} from "lucide-react";

interface AIModulesProps {
  activeModuleId: string;
  triggerNotification: (title: string, message: string, severity: "critical" | "warning" | "optimal") => void;
}

export default function AIModules({ activeModuleId, triggerNotification }: AIModulesProps) {
  // Common visual states
  const [loading, setLoading] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<string>("tools");

  // ==========================================
  // Module 1: Flood States
  // ==========================================
  const [soilMoisture, setSoilMoisture] = useState<number>(65); // %
  const [riverInflow, setRiverInflow] = useState<number>(12.4); // m/s
  const [floodRiskScore, setFloodRiskScore] = useState<number>(44);
  const [floodResult, setFloodResult] = useState<string>("");

  const runFloodSimulation = () => {
    setLoading(true);
    setFloodResult("");
    setTimeout(() => {
      const computedRisk = Math.floor((soilMoisture * riverInflow) / 12);
      setFloodRiskScore(computedRisk);
      if (computedRisk > 75) {
        setFloodResult("CRITICAL CRASH DANGER: Hydrological limits breached. Severe flooding modeled in Niger Basin bypass delta. NIMET alerts triggered.");
        triggerNotification("Critical Flood Risk", "Moisture and Inflow indices indicate severe saturation levels near confluence.", "critical");
      } else if (computedRisk > 45) {
        setFloodResult("MODERATE THREAT: Drainage networks operating at 92%. Buffer thresholds saturated. Monitor drainage canals.");
        triggerNotification("Elevated Flood Warning", "Active buffer absorption rates decreasing.", "warning");
      } else {
        setFloodResult("OPTIMAL FLOW STATE: All tributaries flowing normally. Low absorption loss modeled.");
        triggerNotification("Optimal Tributary Flow", "Topographical channels steady.", "optimal");
      }
      setLoading(false);
    }, 1200);
  };

  // ==========================================
  // Module 2: Agri States
  // ==========================================
  const [selectedCrop, setSelectedCrop] = useState<string>("cassava");
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);

  const scanAgriculturalDisease = () => {
    setLoading(true);
    setDiagnosticResult(null);
    setTimeout(() => {
      if (selectedCrop === "cassava") {
        setDiagnosticResult({
          diseaseName: "Cassava Mosaic Geminivirus (CMG)",
          confidence: "98.4%",
          severity: "High",
          treatment: "Introduce CMD2 resistant cassava slips. Trim immediate collateral stems and spray neem organic emulsion.",
          yieldImpact: "-38% if unmitigated",
        });
        triggerNotification("Agronomic Patches Formed", "Mosaic geminivirus detected on Enugu vector coordinate.", "warning");
      } else if (selectedCrop === "tomato") {
        setDiagnosticResult({
          diseaseName: "Tomato Leaf Miner (Tuta absoluta)",
          confidence: "94.6%",
          severity: "Critical",
          treatment: "Install synthetic pheromone traps. Limit nitrogen saturation in soil to prevent secondary pupation.",
          yieldImpact: "-65% total yield collapse danger",
        });
        triggerNotification("Insectoid Infestation Warning", "Tuta absoluta patterns identified in Northern grids.", "critical");
      } else {
        setDiagnosticResult({
          diseaseName: "Maize Southern Rust (Puccinia polysora)",
          confidence: "89.2%",
          severity: "Low",
          treatment: "Crop rotate immediately with nitrogen-fixing legume clusters. Keep foliage relative moisture under 70%.",
          yieldImpact: "-12% yield drift predicted",
        });
        triggerNotification("Mycology Vector Intercepted", "Puccinia polysora spores logged by edge drone.", "optimal");
      }
      setLoading(false);
    }, 1500);
  };

  // ==========================================
  // Module 3: Health Dialects & Risk States
  // ==========================================
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("en2");
  const [diagnosticDiagnosis, setDiagnosticDiagnosis] = useState<string>("");

  const symptomsList = [
    { id: "fever", label: "High Fluctuating Fever (>39.5°C)" },
    { id: "chills", label: "Chills or Profuse Sweating" },
    { id: "cough", label: "Productive Cough / Respiratory crackle" },
    { id: "fatigue", label: "Muscle weakness & profound exhaustion" },
    { id: "gastro", label: "Gastrointestinal distress & vomiting" },
  ];

  const toggleSymptom = (id: string) => {
    if (selectedSymptoms.includes(id)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== id));
    } else {
      setSelectedSymptoms([...selectedSymptoms, id]);
    }
  };

  const getLanguageGreeting = () => {
    switch (selectedLanguage) {
      case "yo": return "Kora Diagnostic Center (Yoruba): Àyẹ̀wò Ìlera rẹ ti bẹ̀rẹ̀.";
      case "ha": return "Kora Diagnostic Center (Hausa): Binciken lafiyar ku ya fara.";
      case "ig": return "Kora Diagnostic Center (Igbo): Nnyocha ahụike gị amalitela.";
      case "sw": return "Kora Diagnostic Center (Swahili): Uchunguzi wa afya umeanza.";
      default: return "Kora Diagnostics (Pidgin Helper): We de analyze your health data now.";
    }
  };

  const computeHealthRisk = () => {
    setLoading(true);
    setDiagnosticDiagnosis("");
    setTimeout(() => {
      let riskStr = "";
      if (selectedSymptoms.includes("fever") && selectedSymptoms.includes("chills")) {
        riskStr = `MALARIA SCREENING: High risk modeled (Pro: 92.4%). Recommendation: Secure rapid antigen test (RDT), commence artemisinin-based combination therapy (ACT). Keep hydrated. Outbreak alerts raised in local grid.`;
        triggerNotification("Pathogen Warning", "High risk Malaria profile mapped.", "warning");
      } else if (selectedSymptoms.includes("cough") && selectedSymptoms.includes("fatigue")) {
        riskStr = `REDUNDANT RESPIRATORY STRESS: Moderate Pneumonia/TB profile mapped (Confidence: 81%). Alert regional clinic for chest radiography scanning. Ensure sterile sputum collection protocols.`;
        triggerNotification("Outbreak Sensor Raised", "Potential respiratory epidemic risk detected.", "warning");
      } else if (selectedSymptoms.length > 0) {
        riskStr = `ACUTE DIALECT METABOLIC SHIFT: Symptoms denote moderate localized viral reactive response. Keep monitored on core Kora Applet. Telehealth consult suggested.`;
        triggerNotification("Optimal Profile Status", "No critical fever epidemics tracked.", "optimal");
      } else {
        riskStr = `INFECTIOUS SYSTEM REPORT: No active markers found. Metabolic biomarkers optimal. Health score: 98/100.`;
      }

      setDiagnosticDiagnosis(riskStr);
      setLoading(false);
    }, 1100);
  };

  // ==========================================
  // Module 4: Security States
  // ==========================================
  const [cctvActive, setCctvActive] = useState<boolean>(false);
  const [securityOverlayText, setSecurityOverlayText] = useState<string>("SYSTEM OFFLINE");
  const [droneVectorCode, setDroneVectorCode] = useState<string>("DR-902L");

  const toggleCctvMock = () => {
    setLoading(true);
    setTimeout(() => {
      setCctvActive(!cctvActive);
      if (!cctvActive) {
        setSecurityOverlayText("SCANNING FOR SUSPICIOUS MOTION IN SURULERE CENTRAL... CONGESTIVE GROUP IDENTIFIED: 0 ANOMALOUS VEHICLES: 0");
        triggerNotification("Drone Feeds Online", "Active camera stream from Lagos Drone Sentinel activated.", "optimal");
      } else {
        setSecurityOverlayText("SYSTEM OFFLINE");
      }
      setLoading(false);
    }, 800);
  };

  // ==========================================
  // Module 5: Energy microgrids Allocations
  // ==========================================
  const [solarAllocation, setSolarAllocation] = useState<number>(45); // %
  const [demandForecast, setDemandForecast] = useState<number>(750); // kW
  const [batteryBuffer, setBatteryBuffer] = useState<number>(320); // kWh

  const optimizeGridBuffer = () => {
    setLoading(true);
    setTimeout(() => {
      setBatteryBuffer(Math.floor((solarAllocation * demandForecast) / 80));
      triggerNotification("Energy Storage Recalibrated", "Optimized solar microgrid distribution to conserve regional batteries.", "optimal");
      setLoading(false);
    }, 900);
  };

  // ==========================================
  // Module 6: Transparency contractor database
  // ==========================================
  const [selectedBidCode, setSelectedBidCode] = useState<string>("bid-01");
  const [flaggedItems, setFlaggedItems] = useState<any[]>([]);

  const auditBidsForCorruption = () => {
    setLoading(true);
    setFlaggedItems([]);
    setTimeout(() => {
      if (selectedBidCode === "bid-01") {
        setFlaggedItems([
          { item: "Lagos Highway Base Asphalt Concrete", bidCostPerKm: "$1,450,000", localIndexCost: "$310,000", anomalyIndex: "4.6x Overpricing (CRITICAL FLAG)" },
          { item: "Superstructure Steel Tillage Procurement", bidCostPerKm: "$490,000", localIndexCost: "$120,000", anomalyIndex: "4.0x Inflation" },
        ]);
        triggerNotification("Corruption Anomaly Found", "Contract Bid 01 (Lagos Highway) flagged for massive padding.", "critical");
      } else if (selectedBidCode === "bid-02") {
        setFlaggedItems([
          { item: "Submersible Borehole Excavation per unit", bidCostPerKm: "$28,500", localIndexCost: "$8,200", anomalyIndex: "3.47x Inflation" },
        ]);
        triggerNotification("Contract Discrepancy", "Borno borehole project flagged for unit rate Inflation.", "warning");
      } else {
        setFlaggedItems([
          { item: "Secure Primary School Tillage Desk block", bidCostPerKm: "$135", localIndexCost: "$130", anomalyIndex: "1.03x (Optimal Match)" },
        ]);
        triggerNotification("Contract Audit Success", "FCT school supply match validated successfully.", "optimal");
      }
      setLoading(false);
    }, 1400);
  };

  // ==========================================
  // Module 7: Smart Traffic Overrides
  // ==========================================
  const [trafficOverrideActive, setTrafficOverrideActive] = useState<boolean>(false);
  const triggerTrafficDispersion = () => {
    setLoading(true);
    setTimeout(() => {
      setTrafficOverrideActive(true);
      triggerNotification("Signal Override Dispatched", "Traffic lights override applied in surulere. Expressway disperse rates increased by 42%.", "optimal");
      setLoading(false);
    }, 700);
  };

  // ==========================================
  // Module 8: Education Quiz States
  // ==========================================
  const [selectedQuizAns, setSelectedQuizAns] = useState<number | null>(null);
  const [quizScoreText, setQuizScoreText] = useState<string>("");

  const checkQuizAnswer = () => {
    if (selectedQuizAns === 2) {
      setQuizScoreText("EXCELLENT CORRECTION! Maize soil pH levels require nitrogen-rich amendments (e.g. legume rotation) to balance CMG and rust vulnerabilities.");
      triggerNotification("Quiz Complete", "STEM Adaptive answer validated.", "optimal");
    } else {
      setQuizScoreText("TRY AGAIN: Review Kora Agri-Intel Section to optimize cassava soil diagnostics.");
    }
  };

  // ==========================================
  // Module 9: Pipeline states
  // ==========================================
  const [pressureIndex, setPressureIndex] = useState<number>(94);
  const [leakMode, setLeakMode] = useState<boolean>(false);

  // ==========================================
  // Module 10: Fintech risk profiles
  // ==========================================
  const [loanRiskScore, setLoanRiskScore] = useState<number>(32);
  const [loanRecommendation, setLoanRecommendation] = useState<string>("");

  const runLoanSimulation = () => {
    setLoading(true);
    setTimeout(() => {
      if (loanRiskScore > 70) {
        setLoanRecommendation("REJECT APPLICATION: Massive default probability modeled. Identity parameters show suspicious synthetic digital footprint.");
        triggerNotification("Fraud Flagged", "Default risk exceeds safety index.", "critical");
      } else if (loanRiskScore > 40) {
        setLoanRecommendation("CONDITIONAL APPROVAL: Intermediate risk. Collateral or secondary biometric verification required.");
      } else {
        setLoanRecommendation("APPROVE: Safe portfolio placement modeled. Inflow matches expenditure balance.");
        triggerNotification("Loan Approved", "Applicant credit profile validated.", "optimal");
      }
      setLoading(false);
    }, 850);
  };


  return (
    <div className="bg-zinc-950 border border-emerald-950/30 rounded-2xl p-6 shadow-xl space-y-6">
      {/* Dynamic Module Header based on selected module */}
      {activeModuleId === "flood" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-sky-400">
            <div className="p-3 bg-sky-950/40 rounded-xl border border-sky-800/30">
              <CloudRain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Flood & Climate Prediction System</h1>
              <p className="text-xs text-zinc-500">Hydrologic overflow analytics and soil moisture sensors mapping the river basins.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-sky-400" />
                <span>Simulated Met Sensors Parameters</span>
              </h2>

              <div className="space-y-5 pt-2">
                {/* Moisture */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-400">Soil Moisture Saturation</span>
                    <span className="text-sky-400 font-bold">{soilMoisture}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={soilMoisture}
                    onChange={(e) => setSoilMoisture(+e.target.value)}
                    className="w-full accent-sky-500"
                  />
                </div>

                {/* River level */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-400">Niger River Inflow Velocity</span>
                    <span className="text-sky-400 font-bold">{riverInflow} m³/s</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="30"
                    step="0.5"
                    value={riverInflow}
                    onChange={(e) => setRiverInflow(+e.target.value)}
                    className="w-full accent-sky-500"
                  />
                </div>

                <button
                  id="run-flood-sim"
                  onClick={runFloodSimulation}
                  disabled={loading}
                  className="w-full bg-sky-950 hover:bg-sky-900 text-sky-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-sky-800/30 flex items-center justify-center space-x-2 transition-colors duration-300 active:scale-[0.98]"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>{loading ? "Modeling Topography Inlets..." : "Deploy Disaster Simulation"}</span>
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-3">Model Predictive Outcomes</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-400">Vulnerable Zone Heat Score:</span>
                    <span className={`text-sm font-mono font-black ${floodRiskScore > 75 ? "text-red-400" : floodRiskScore > 45 ? "text-amber-400" : "text-emerald-400"}`}>
                      {floodRiskScore} / 100
                    </span>
                  </div>

                  {/* Meter visual bar */}
                  <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${floodRiskScore > 75 ? "bg-red-500" : floodRiskScore > 45 ? "bg-amber-400" : "bg-emerald-500"}`}
                      style={{ width: `${Math.min(100, floodRiskScore)}%` }}
                    ></div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                    {floodResult || "Simulate different Soil moisture and River flow meters to generate active environmental alerts."}
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 font-mono mt-4 leading-relaxed bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-900">
                Data calibrated against NIMET Hydrological Confluence statistics (Lokoja, Surulere Bypass).
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "agri" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-lime-400">
            <div className="p-3 bg-lime-950/40 rounded-xl border border-lime-800/30">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Agricultural Intelligence System</h1>
              <p className="text-xs text-zinc-500">Detecting crop pathogen outbreaks, optimizing soil chemistry, and predicting harvest pricing.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-lime-400" />
                <span>Simulated Crop Disease Classifier</span>
              </h2>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Scan visual distress features. Select target crop, then run real-time computer vision analysis.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex space-x-2">
                  {(["cassava", "tomato", "maize"] as const).map((crop) => (
                    <button
                      key={crop}
                      onClick={() => setSelectedCrop(crop)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border uppercase transition-colors ${
                        selectedCrop === crop
                          ? "bg-lime-950/80 border-lime-800/40 text-lime-400"
                          : "bg-zinc-900 hover:bg-zinc-800 border-transparent text-zinc-400"
                      }`}
                    >
                      {crop}
                    </button>
                  ))}
                </div>

                <div className="border border-dashed border-zinc-800 bg-zinc-950 p-6 rounded-xl text-center group transition-colors hover:border-lime-900/50">
                  <Upload className="w-7 h-7 text-zinc-600 block mx-auto mb-2 group-hover:text-lime-400 transition-colors" />
                  <p className="text-xs text-zinc-400 mb-1">Drag drone-captured leaf image here</p>
                  <span className="text-[10px] text-zinc-600 font-mono italic">Simulates hyperspectral matrix scan</span>
                </div>

                <button
                  id="run-agri-scan"
                  onClick={scanAgriculturalDisease}
                  disabled={loading}
                  className="w-full bg-lime-950 hover:bg-lime-900 text-lime-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-lime-800/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>{loading ? "Evaluating Disease Vectors..." : "Execute Image Classification"}</span>
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">Diagnostic Outcomes</h3>
                {diagnosticResult ? (
                  <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between border-b border-zinc-900/60 pb-1.5 align-baseline">
                      <span className="text-xs font-bold text-white">{diagnosticResult.diseaseName}</span>
                      <span className="text-[10px] font-mono text-lime-400 bg-lime-950/30 border border-lime-900/20 px-1 py-0.5 rounded">
                        Confidence: {diagnosticResult.confidence}
                      </span>
                    </div>
                    <div className="text-xs text-zinc-400">
                      <div>Severity Code: <span className="text-rose-400 font-bold uppercase">{diagnosticResult.severity}</span></div>
                      <div>Yield Contraction Loss: <span className="text-yellow-400 font-bold">{diagnosticResult.yieldImpact}</span></div>
                    </div>
                    <div className="border-t border-zinc-900/60 pt-2 text-xs leading-relaxed text-zinc-300 font-sans">
                      <span className="text-lime-400 font-bold font-mono">Prescription Protocol:</span> {diagnosticResult.treatment}
                    </div>
                  </div>
                ) : (
                  <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl text-center text-zinc-500 text-xs font-mono leading-relaxed">
                    Awaiting computer vision leaf tensor ingestion loop. Select crop and press play to simulate pathogen detection.
                  </div>
                )}
              </div>

              {/* Commodites Forecast chart visual mock */}
              <div className="mt-4 pt-3 border-t border-zinc-900 bg-zinc-950 p-3 rounded-xl border border-zinc-900">
                <div className="flex items-center justify-between text-[10px] font-mono mb-2 text-zinc-500">
                  <span>Cassava Crop Pricing Outlook</span>
                  <span className="text-lime-400 animate-pulse">UPWARD INFLOW</span>
                </div>
                <div className="flex items-end justify-between h-10 px-1 pt-1">
                  <div className="w-7 bg-zinc-800 h-2 rounded-t"></div>
                  <div className="w-7 bg-zinc-800 h-4 rounded-t"></div>
                  <div className="w-7 bg-zinc-800 h-5 rounded-t"></div>
                  <div className="w-7 bg-lime-900 h-8 rounded-t"></div>
                  <div className="w-7 bg-lime-500 h-10 rounded-t shadow-[0_0_10px_rgba(132,204,22,0.3)]"></div>
                </div>
                <div className="flex justify-between text-[8px] text-zinc-600 font-mono mt-1">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                  <span>Q5 (Proj)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "health" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-rose-400">
            <div className="p-3 bg-rose-950/40 rounded-xl border border-rose-800/30">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Healthcare Diagnostic Assistant</h1>
              <p className="text-xs text-zinc-500">Symptom matcher, local African translation tools, Malaria & tuberculosis risk evaluator.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-900/50">
                <h2 className="text-sm font-bold text-white">Symptom Matching Core</h2>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="bg-zinc-900 text-zinc-300 font-mono text-xs border border-zinc-800 p-1.5 rounded-lg outline-none"
                >
                  <option value="en2">En - English</option>
                  <option value="yo">Yo - Yoruba</option>
                  <option value="ha">Ha - Hausa</option>
                  <option value="ig">Ig - Igbo</option>
                  <option value="sw">Sw - Swahili</option>
                </select>
              </div>

              <div className="space-y-2 mt-2">
                {symptomsList.map((symptom) => {
                  const active = selectedSymptoms.includes(symptom.id);
                  return (
                    <button
                      key={symptom.id}
                      onClick={() => toggleSymptom(symptom.id)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs text-left transition-all ${
                        active
                          ? "bg-rose-950/30 border-rose-900/40 text-rose-300"
                          : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800"
                      }`}
                    >
                      <span>{symptom.label}</span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${active ? "border-rose-400 bg-rose-500" : "border-zinc-800 bg-zinc-900"}`}>
                        {active && <Check className="w-2.5 h-2.5 text-white stroke-[3px]" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                id="run-health-diagnos"
                onClick={computeHealthRisk}
                disabled={loading}
                className="w-full bg-rose-950 hover:bg-rose-900 text-rose-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-rose-800/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loading ? "Matching Genomic Profiles..." : "Verify Clinical Probability"}</span>
              </button>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">Vernacular Output Diagnosis</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3 font-mono">
                  <div className="text-[11px] text-zinc-500 italic pb-2 border-b border-zinc-900/60 leading-relaxed">
                    {getLanguageGreeting()}
                  </div>

                  {diagnosticDiagnosis ? (
                    <p className="text-xs text-white leading-relaxed font-sans mt-2">
                      {diagnosticDiagnosis}
                    </p>
                  ) : (
                    <p className="text-xs text-zinc-500 leading-relaxed italic">
                      Awaiting matched biological indicators. Toggle active symptoms on the left sidebar to generate a regional analysis report.
                    </p>
                  )}
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-mono space-y-1">
                <span className="text-rose-400">⚡ Regional Clinic Outpost Alerts:</span> Area Surulere logged heightened fever streams. Offline model weights current as of Q2 2026.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "security" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-red-500">
            <div className="p-3 bg-red-950/40 rounded-xl border border-red-800/30">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Security & Crime Prediction System</h1>
              <p className="text-xs text-zinc-500">Lagos central CCTV feeds computer vision tracking, risk indexes, and crowd vectors.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <h2 className="text-sm font-bold text-white">Sentinel Optical Feed Simulation</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Analyze stream sequences using localized crime threat clustering. Select drone identifier to route virtual scans.
              </p>

              <div>
                <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mb-1">Surveillance Vector Identifier</label>
                <input
                  type="text"
                  value={droneVectorCode}
                  onChange={(e) => setDroneVectorCode(e.target.value)}
                  className="bg-zinc-950 border border-zinc-900 p-2 text-xs font-mono text-amber-400 rounded-lg outline-none w-full mb-3"
                />
              </div>

              <button
                id="toggle-cctv-scan"
                onClick={toggleCctvMock}
                disabled={loading}
                className={`w-full font-bold text-xs py-2.5 px-4 rounded-xl border flex items-center justify-center space-x-2 transition-all ${
                  cctvActive
                    ? "bg-red-950 border-red-900/30 text-rose-300"
                    : "bg-zinc-900 hover:bg-zinc-800 border-transparent text-zinc-300"
                }`}
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{cctvActive ? "De-escalate Scan Monitor" : "Bind Real-time Optical Stream"}</span>
              </button>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">Live Computer Vision Readout</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl font-mono text-center relative overflow-hidden min-h-[120px] flex items-center justify-center">
                  {cctvActive && (
                    <>
                      <div className="absolute inset-x-0 h-[1.5px] bg-red-400/50 -translate-y-full hover:translate-y-full animate-[bounce_4s_infinite]"></div>
                      <div className="absolute top-2 left-2 bg-red-900/50 border border-red-600 px-1 py-0.5 rounded text-[8px] text-white animate-pulse">LIVE DRONE STREAM</div>
                    </>
                  )}
                  <p className={`text-[10px] leading-relaxed font-bold tracking-tight ${cctvActive ? "text-emerald-400" : "text-zinc-600"}`}>
                    {securityOverlayText}
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-mono">
                Predictive policing alerts active. High threat vectors clustered in North Border highway segments.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "energy" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-yellow-500">
            <div className="p-3 bg-yellow-950/40 rounded-xl border border-yellow-800/30">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Energy & Electricity Optimization System</h1>
              <p className="text-xs text-zinc-500">Grid stability forecasting, micro-grid solar battery storage buffer, and load optimization.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-yellow-400" />
                <span>Smart Energy Buffering</span>
              </h2>

              <div className="space-y-5 pt-2">
                {/* Solar buffer range */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-400">Surulere Solar Grid Buffer allocation</span>
                    <span className="text-yellow-400 font-bold">{solarAllocation}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={solarAllocation}
                    onChange={(e) => setSolarAllocation(+e.target.value)}
                    className="w-full accent-yellow-500"
                  />
                </div>

                {/* Demand wattage */}
                <div className="space-y-1">
                  <span className="text-xs text-zinc-400 block mb-1">Peak Load Demand Projections (Surulere bypass)</span>
                  <select
                    value={demandForecast}
                    onChange={(e) => setDemandForecast(+e.target.value)}
                    className="bg-zinc-950 border border-zinc-900 text-xs font-mono p-2 rounded-lg text-white outline-none w-full"
                  >
                    <option value="450">450 kW (Medium Load)</option>
                    <option value="750">750 kW (Heavy Peak Load)</option>
                    <option value="1200">1200 kW (Critical Load Override)</option>
                  </select>
                </div>

                <button
                  id="optimize-energy-grid"
                  onClick={optimizeGridBuffer}
                  disabled={loading}
                  className="w-full bg-yellow-950 hover:bg-yellow-900 text-yellow-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-yellow-800/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>{loading ? "Re-balancing Inverters..." : "Optimize Grid Distribution"}</span>
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">Grid Smart Forecasts</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3 font-mono">
                  <div className="flex justify-between">
                    <span className="text-xs text-zinc-400">Buffered Battery Safety:</span>
                    <span className="text-sm font-bold text-yellow-400">{batteryBuffer} kWh</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    Grid modeling forecasts theft anomalies using secondary power signatures on distribution transformers. Loss prevention is active.
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-mono">
                System integrated with REA (Rural Electrification Agency) mini-grid framework benchmarks.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "procurement" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-teal-400">
            <div className="p-3 bg-teal-950/40 rounded-xl border border-teal-800/30">
              <FileSearch className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Anti-Corruption & Procurement Transparency</h1>
              <p className="text-xs text-zinc-500">Anomaly audits, suspicious bid inflation scanner, and contractor accountability portal.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4 font-sans">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <FileSearch className="w-4 h-4 text-teal-400" />
                <span>Auditing Government Bids</span>
              </h2>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Scan public tender contract documents using comparative machine learning to identify inflated rates compared to regional indices.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mb-1">Contract Tender List</label>
                  <select
                    value={selectedBidCode}
                    onChange={(e) => setSelectedBidCode(e.target.value)}
                    className="bg-zinc-950 border border-zinc-900 text-xs font-mono p-2.5 rounded-lg text-teal-300 outline-none w-full"
                  >
                    <option value="bid-01">Tender 01: Lagos Mainland Expressway Asphalt</option>
                    <option value="bid-02">Tender 02: Borno Solar Submersible Borehole</option>
                    <option value="bid-03">Tender 03: FCT Primary School Desk Supplying</option>
                  </select>
                </div>

                <button
                  id="run-bid-audit"
                  onClick={auditBidsForCorruption}
                  disabled={loading}
                  className="w-full bg-teal-950 hover:bg-teal-900 text-teal-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-teal-800/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>{loading ? "Matching Material Price Matrices..." : "Audit Tender Bid Metrics"}</span>
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">Audit Forensic Outcomes</h3>
                {flaggedItems.length > 0 ? (
                  <div className="space-y-2">
                    {flaggedItems.map((item, idx) => (
                      <div key={idx} className="bg-zinc-950 border border-zinc-900 p-3 rounded-xl text-xs space-y-1">
                        <div className="font-extrabold text-white">{item.item}</div>
                        <div className="flex justify-between font-mono text-[10px] text-zinc-400 mt-1">
                          <span>Bidded: <span className="text-red-400 font-bold">{item.bidCostPerKm}</span></span>
                          <span>Indexed: <span className="text-emerald-400 font-bold">{item.localIndexCost}</span></span>
                        </div>
                        <div className="text-[10px] text-amber-500 font-black pt-1 border-t border-zinc-900/60 font-mono">
                          Anomaly index: {item.anomalyIndex}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl text-center text-zinc-500 text-xs font-mono leading-relaxed">
                    Select a bidded public project to launch our machine learning multi-matrix audit tracking.
                  </div>
                )}
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-mono">
                *Tender price matching limits set against African Development Bank public indicators.*
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "city" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-orange-400">
            <div className="p-3 bg-orange-950/40 rounded-xl border border-orange-800/30">
              <TrafficCone className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Smart City & Traffic Management</h1>
              <p className="text-xs text-zinc-500">Lagos city expressway signal light overrides, dispersion rates, congestion indexes.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <h2 className="text-sm font-bold text-white">Dynamic Signal Controller</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Manually distribute green light allocation intervals across Surulere highways during peak bottleneck clusters.
              </p>

              <button
                id="override-traffic"
                onClick={triggerTrafficDispersion}
                disabled={loading}
                className="w-full bg-orange-950 hover:bg-orange-900 text-orange-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-orange-850/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{loading ? "Re-timing Signal Phases..." : "Override Traffic Lights Patterns"}</span>
              </button>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between font-mono">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Transit Dispersion Rates</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span>Active Manual Override:</span>
                    <span className={trafficOverrideActive ? "text-emerald-400 font-bold text-sm" : "text-zinc-500"}>
                      {trafficOverrideActive ? "ACTIVE OVERRIDE" : "STANDBY"}
                    </span>
                  </div>
                  <div>Congestive rate: <span className="text-yellow-400 font-bold">{trafficOverrideActive ? "Decrease -42%" : "Constant (+12% flow bottleneck)"}</span></div>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-sans">
                Real-time congestion analytics model is integrated with Nigeria LAMATA city transit guidelines.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "edu" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-violet-400">
            <div className="p-3 bg-violet-950/40 rounded-xl border border-violet-800/30">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">Cognitive Edu-Tutor (STEM Interactive)</h1>
              <p className="text-xs text-zinc-500">Personalized adaptive STEM micro-lessons, regional bilingual dialect translations, adaptive quiz loops.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <div className="pb-2 border-b border-zinc-900">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider font-sans mb-1">Adaptive STEM Quiz</h2>
                <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                  "If we observe active cassava geminivirus symptoms on a local Enugu cluster, how should the crop soil chemical profiles be adjusted?"
                </p>
              </div>

              <div className="space-y-2 mt-4 text-xs font-sans text-zinc-400">
                {[
                  "1. Spray high-nitrogen chemical compounds heavily during rain limits.",
                  "2. Rotate soil with nitrogen-fixing legume species and adjust crop moisture under 70%.",
                  "3. Siphon all local water flow channels to dry the soil root systems completely.",
                ].map((ans, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedQuizAns(idx + 1)}
                    className={`w-full p-2.5 rounded-xl text-left border transition-all text-xs ${
                      selectedQuizAns === idx + 1
                        ? "bg-violet-950/35 border-violet-900/40 text-violet-300"
                        : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800"
                    }`}
                  >
                    {ans}
                  </button>
                ))}
              </div>

              <button
                id="run-quiz-eval"
                onClick={checkQuizAnswer}
                className="w-full bg-violet-950 hover:bg-violet-900 text-violet-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-violet-850/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
              >
                <Award className="w-4 h-4" />
                <span>Verify STEM Solution Matrix</span>
              </button>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between font-sans">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">Tutor Assessment Feedback</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3">
                  {quizScoreText ? (
                    <p className="text-xs text-white leading-relaxed font-sans">
                      {quizScoreText}
                    </p>
                  ) : (
                    <p className="text-xs text-zinc-500 font-mono italic">
                      Awaiting adaptive STEM interaction. Answer the soil pH and crop virus question to receive dynamic diagnostic feedback.
                    </p>
                  )}
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-mono">
                Adaptive tutoring system utilizes standardized West African Examination Council (WAEC) criteria matrices.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "water" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-cyan-400">
            <div className="p-3 bg-cyan-950/40 rounded-xl border border-cyan-800/30">
              <Droplet className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">AI Water & Pipeline Integrity System</h1>
              <p className="text-xs text-zinc-500">Pipeline pressure sensors monitoring, acoustic leak pinpointing gateways, water sanitations.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-3">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span>Acoustic Acoustic Leak Locators</span>
              </h2>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Manually simulate a line blockage or drop in pipeline flow pressure to test downstream acoustic sensor telemetry.
              </p>

              <div className="space-y-3 pt-2 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-zinc-400 mb-1">
                    <span>Port-Harcourt Pipe Corridor A4 Tension:</span>
                    <span className="text-cyan-400 font-bold">{pressureIndex} PSI</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="110"
                    value={pressureIndex}
                    onChange={(e) => {
                      setPressureIndex(+e.target.value);
                      if (+e.target.value < 75) {
                        setLeakMode(true);
                        triggerNotification("Leak Pinpointed", "Acoustic signatures match active fluid leak on Pipe Segment 4", "critical");
                      } else {
                        setLeakMode(false);
                      }
                    }}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between font-mono">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Aquifer Monitoring</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3 text-xs leading-relaxed">
                  <div className="flex justify-between">
                    <span>Acoustic leak pinpointing:</span>
                    <span className={leakMode ? "text-red-400 font-black animate-pulse" : "text-emerald-400 font-bold"}>
                      {leakMode ? "LEAK ISOLATED" : "OPTIMAL"}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans">
                    {leakMode
                      ? "ALERT: Acoustic drift identified fluid pressure drops matching active leak at pipe corridor terminal coordinates."
                      : "Steady hydro-corridor telemetry. Pipeline fluid dynamics operating normally."}
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-sans">
                Calibrated acoustic sensory filters optimized for Nigeria oil and water supply pipeline segments.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeModuleId === "fintech" && (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-indigo-400">
            <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-800/30">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-sans font-black text-white">Fintech Fraud Defense & Credit Tracker</h1>
              <p className="text-xs text-zinc-500">Real-time digital payment transaction scans, identity theft patterns, and credit defaults modeling.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-indigo-400" />
                <span>Synthetic Credit Risk Profiler</span>
              </h2>

              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Simulate an incoming micro-loan application's behavioral profile to analyze financial default warnings.
              </p>

              <div className="space-y-4 pt-2 font-mono text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between text-zinc-400">
                    <span>Unified Credit Anomaly Index</span>
                    <span className="text-indigo-400 font-bold">{loanRiskScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={loanRiskScore}
                    onChange={(e) => setLoanRiskScore(+e.target.value)}
                    className="w-full accent-indigo-500"
                  />
                </div>

                <button
                  id="run-loan-risk"
                  onClick={runLoanSimulation}
                  disabled={loading}
                  className="w-full bg-indigo-950 hover:bg-indigo-900 text-indigo-300 font-bold text-xs py-2.5 px-4 rounded-xl border border-indigo-850/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span>{loading ? "Constructing Risk Vectors..." : "Evaluate Identity Fraud Risk"}</span>
                </button>
              </div>
            </div>

            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 flex flex-col justify-between font-mono">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Automated Underwriting Decisions</h3>
                <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl space-y-3 leading-relaxed text-xs">
                  <div className="flex justify-between">
                    <span>Biometric Match:</span>
                    <span className={loanRiskScore > 70 ? "text-red-400 font-bold" : "text-emerald-400 font-bold"}>
                      {loanRiskScore > 70 ? "FLAGGED SUSPICIOUS" : "VALIDATED"}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans">
                    {loanRecommendation || "Adjust credit score parameters and press play to simulate ML-based underwriting decisions."}
                  </p>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-zinc-900 mt-4 font-sans">
                Transactions matched against Nigeria Bank Verification Number (BVN) anomaly telemetry.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
