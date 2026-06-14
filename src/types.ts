/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SystemAlert {
  id: string;
  sector: string;
  title: string;
  message: string;
  severity: "critical" | "warning" | "optimal";
  timestamp: string;
  region: string;
  actionPending: boolean;
}

export interface TelecomMetrics {
  regionalLoad: number; // percentage
  anomaliesCount: number;
  activePlanners: number;
  totalLossPrevented: string; // dollars
}

export interface ModuleData {
  id: string;
  name: string;
  description: string;
  criticalMetric: string;
  status: "active" | "compromised" | "optimal" | "recalibrating";
  statusText: string;
  pulseColor: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "kora";
  text: string;
  timestamp: string;
}

export interface PitchDeckSlide {
  title: string;
  subtitle: string;
  bullets: string[];
  metricLabel?: string;
  metricValue?: string;
  visualType?: "pie" | "bar" | "roadmap" | "text";
}

export interface SatelliteCoord {
  id: string;
  name: string;
  lat: number;
  lng: number;
  metric: string;
  signalStrength: number; // 0-100
  type: "sensor" | "drone" | "gateway";
  status: "online" | "warning" | "offline";
}
