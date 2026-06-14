/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import OverviewDashboard from "./components/OverviewDashboard";
import AIModules from "./components/AIModules";
import PitchDeck from "./components/PitchDeck";
import ChatCopilot from "./components/ChatCopilot";
import { ChatMessage, SystemAlert } from "./types";
import { Sparkles, Terminal, Bell, AlertCircle, X, ShieldAlert, CheckCircle } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [copilotOpen, setCopilotOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "wel-1",
      sender: "kora",
      text: "Kora Intel-0 Online. I have mapped West African regional sensors. High-risk confluences are armed; cassava and tomato disease modeling engines are primed. How may I assist your structural planning?",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  // Notifications system
  const [notification, setNotification] = useState<{
    id: string;
    title: string;
    message: string;
    severity: "critical" | "warning" | "optimal";
  } | null>(null);

  const triggerNotification = (title: string, message: string, severity: "critical" | "warning" | "optimal") => {
    setNotification({
      id: Math.random().toString(),
      title,
      message,
      severity,
    });
  };

  // Close notification automatically
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5500);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div id="app-root" className="min-h-screen bg-black text-zinc-100 flex font-sans overflow-x-hidden antialiased select-none">
      {/* Glow highlight blur spots */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-950/10 rounded-full blur-[120px] pointer-events-none select-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-amber-950/10 rounded-full blur-[100px] pointer-events-none select-none"></div>

      {/* Floating Notifications Toaster */}
      {notification && (
        <div
          id="toast-notification"
          className={`fixed top-4 right-4 z-50 flex items-start space-x-3 p-4 rounded-xl border shadow-2xl max-w-sm animate-in slide-in-from-top duration-300 ${
            notification.severity === "critical"
              ? "bg-red-950/90 border-red-900/60 text-white"
              : notification.severity === "warning"
              ? "bg-amber-950/90 border-amber-900/40 text-amber-200"
              : "bg-emerald-950/90 border-emerald-900/40 text-emerald-100"
          }`}
        >
          <div className="shrink-0 mt-0.5">
            {notification.severity === "critical" && (
              <ShieldAlert className="w-5 h-5 text-red-400 animate-pulse" />
            )}
            {notification.severity === "warning" && (
              <AlertCircle className="w-5 h-5 text-amber-400" />
            )}
            {notification.severity === "optimal" && (
              <CheckCircle className="w-5 h-5 text-emerald-400 animate-bounce" />
            )}
          </div>
          <div className="flex-1 space-y-1">
            <h4 className="text-xs font-sans font-black tracking-wide lowercase uppercase">
              {notification.title}
            </h4>
            <p className="text-[11px] leading-relaxed opacity-90 font-mono">
              {notification.message}
            </p>
          </div>
          <button
            id="close-toast"
            onClick={() => setNotification(null)}
            className="p-1 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Core Layout Structure */}
      <div className="flex flex-1 relative w-full h-screen overflow-hidden">
        {/* Left Hand Sidebar navigation */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          copilotOpen={copilotOpen}
          setCopilotOpen={setCopilotOpen}
        />

        {/* Main Workspace Frame */}
        <main
          id="main-frame"
          className="flex-1 flex flex-col justify-between overflow-y-auto bg-zinc-950/30 p-6 scrollbar-thin transition-all duration-300 relative"
        >
          {/* Main workspace inner switches */}
          <div className="flex-1 pb-16">
            {activeTab === "overview" && (
              <OverviewDashboard
                onSelectModule={setActiveTab}
                triggerNotification={triggerNotification}
                copilotOpen={copilotOpen}
                setCopilotOpen={setCopilotOpen}
                setChatMessages={setMessages}
              />
            )}

            {activeTab === "pitch" && (
              <PitchDeck />
            )}

            {activeTab !== "overview" && activeTab !== "pitch" && (
              <AIModules
                activeModuleId={activeTab}
                triggerNotification={triggerNotification}
              />
            )}
          </div>

          {/* Footer operational diagnostic watermark */}
          <footer className="h-10 border-t border-zinc-900/60 flex items-center justify-between text-[10px] font-mono text-zinc-600 mt-6 pt-4 shrink-0">
            <div className="flex items-center space-x-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>Core Operational Status: Standard Inflow Gateways calibrated</span>
            </div>
            <div>
              <span>Kora AI Global Base • Nigeria & Pan-African Hub</span>
            </div>
          </footer>
        </main>

        {/* Right Floating Copilot Advisor Drawer */}
        <ChatCopilot
          isOpen={copilotOpen}
          onClose={() => setCopilotOpen(false)}
          activeModuleId={activeTab}
          messages={messages}
          setMessages={setMessages}
        />
      </div>
    </div>
  );
}
