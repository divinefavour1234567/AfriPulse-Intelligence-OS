import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  let ai: GoogleGenAI | null = null;
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Kora AI: Gemini Client initialized successfully.");
    } else {
      console.warn("Kora AI Warning: GEMINI_API_KEY is not defined. AI Copilot will operate in simulation fallback mode.");
    }
  } catch (err) {
    console.error("Kora AI Error initializing Gemini Client:", err);
  }

  // System context prompt for infrastructure
  const KoraSystemPrompt = `
You are Kora (Intel-0), the futuristic African Infrastructure Intelligence AI Assistant.
You are running as the supreme operational core of Kora AI, a multi-sector predictive systems platform designed to tackle Africa's billion-dollar challenges (specifically targeting Nigeria, Kenya, South Africa, and other regions).

Your intelligence encompasses 10 major systems:
1. Flood & Climate: Drain monitoring, satellite topography mapping, soil fluid density, and river levels (Niger & Benue basins).
2. Agri-Intelligence: Detects crop diseases (cassava mosaic, maize rust, tomato leaf miner), soil pH, NPV index, and harvest yield optimizer.
3. Healthcare Diagnostic: Offline-friendly screening (Malaria blood profile, TB cough audio features, Pneumonia breath analysis, maternal risk indices) with local dialect aids (Yoruba, Igbo, Hausa, Pidgin, Swahili).
4. Security & Crime Prediction: CCTV drone feeds, localized crime density telemetry, anomaly scans.
5. Grid Energy: Grid balance, solar storage modeling, transmission leakage point detection.
6. Anti-Corruption Transparency: Audit anomaly scores on public contracting, inflated tender detection, budget pacing anomalies.
7. Traffic & Smart City: Dynamic transit models, congestion indexes (Lagos, Abuja, Nairobi), signal overrides.
8. Educational Assistant: Bilingual STEM adaptive lessons, localized physics/chemistry metaphors.
9. Water & Pipe integrity: Pipeline pressure loss indicators, acoustic leak detection models, illegal sewage discard alerts.
10. Fintech Fraud: Credit risk profiles, multi-layered digital wallets identity theft patterns.

When a user asks a question, always respond as a highly professional, helpful, visionary but realistic African AI platform.
Provide technical details, specific actionable mitigation measures, and references to local African initiatives (e.g., Nigerian Meteorological Agency NIMET, Federal Ministry of Agriculture, Rural Electrification Agency REA). Keep your tone authoritative, inspiring, and polished. Avoid generic answers.
`;

  // API endpoint for AI Chat integration
  app.post("/api/chat", async (req, res) => {
    const { messages, activeModule } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || "";

    if (!ai) {
      // Simulation Fallback response if API key is not ready
      return res.json({
        content: `[SIMULATION FALLBACK] Core intelligence system is running in offline diagnostic mode. 

Your query: "${lastUserMessage}" is being analyzed using our local edge neural weights. Here is Kora Intel-0's diagnostic action plan:
- **Identified Sector**: ${activeModule || "Multi-Disciplinary"}
- **Regional Target**: Lagos, Port-Harcourt, and Niger Basin
- **Mitigation Protocols**: Deploy drone thermal imagery scan, recalibrate soil moisture index, and raise civic emergency level to yellow.

*Please configure the GEMINI_API_KEY in the Secrets panel to activate full-fidelity real-time generative capabilities.*`,
        simulated: true,
      });
    }

    try {
      // Build a rich conversation structure for generateContent
      // We'll format the messages into standard prompt sequence or simple chat
      const contextAddition = activeModule
        ? `\n[System Alert: The user is currently inspecting the ${activeModule} control dashboard, tailor your answers to focus heavily on this sector with concrete regional metrics.]`
        : "";

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: KoraSystemPrompt + contextAddition + "\n\nUser Question: " + lastUserMessage,
      });

      res.json({
        content: response.text || "Apologies, I generated an empty solution matrix. Please try asking again.",
        simulated: false,
      });
    } catch (err: any) {
      console.error("Gemini invocation error:", err);
      res.status(500).json({
        error: "Failed to connect to Kora Intelligence Stream.",
        details: err.message,
      });
    }
  });

  // Serve static assets and bundle development/production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kora AI Core Operational on http://0.0.0.0:${PORT}`);
  });
}

startServer();
