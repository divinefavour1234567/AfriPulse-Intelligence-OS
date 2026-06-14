/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, Terminal, User, Sparkles, X, Loader2 } from "lucide-react";
import { ChatMessage } from "../types";

interface ChatCopilotProps {
  isOpen: boolean;
  onClose: () => void;
  activeModuleId: string;
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export default function ChatCopilot({
  isOpen,
  onClose,
  activeModuleId,
  messages,
  setMessages,
}: ChatCopilotProps) {
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim() || isSending) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsSending(true);

    try {
      // Direct call to Express server-side Gemini API (/api/chat)
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.sender === "user" ? "user" : "model",
            content: m.text,
          })),
          activeModule: activeModuleId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "kora",
            text: data.content,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      } else {
        throw new Error(data.error || "Failed to receive copilot diagnostic stream.");
      }
    } catch (err: any) {
      console.error("Copilot communication error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "kora",
          text: `[SYSTEM ERROR] Kora Core is disconnected. Details: ${err.message}. Please check local container processes.`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const presetQuestions = [
    { text: "Analyze Lokoja river flood risks", tag: "Climate" },
    { text: "Diagnose Cassava Mosaic on Enugu crops", tag: "Agri-Intel" },
    { text: "Outline public procurement reform ROI", tag: "Investor" },
    { text: "Demonstrate Surulere solar battery load", tag: "Energy" },
  ];

  if (!isOpen) return null;

  return (
    <div
      id="copilot-panel"
      className="fixed inset-y-0 right-0 w-96 bg-zinc-950 border-l border-emerald-900/30 shadow-2xl flex flex-col justify-between z-50 animate-in slide-in-from-right duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-900 bg-zinc-900/40">
        <div className="flex items-center space-x-2.5">
          <div className="relative">
            <Bot className="w-5 h-5 text-amber-400 animate-pulse" />
            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-sm font-black text-white font-sans">Kora Co-Pilot (Intel-0)</h2>
            <p className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase">West Africa Systems Advisor</p>
          </div>
        </div>
        <button
          id="close-copilot"
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Panel */}
      <div
        id="copilot-messages-panel"
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[calc(100vh-180px)] scrollbar-thin"
      >
        {messages.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex space-x-3 max-w-[85%] ${
                isUser ? "ml-auto flex-row-reverse space-x-reverse" : "mr-auto"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                  isUser
                    ? "bg-zinc-900 border-zinc-800 text-zinc-300"
                    : "bg-gradient-to-br from-emerald-950 to-amber-950 border-emerald-900/20 text-amber-400"
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Terminal className="w-3.5 h-3.5 animate-pulse" />}
              </div>
              <div
                className={`p-3 rounded-xl text-xs leading-relaxed font-sans ${
                  isUser
                    ? "bg-zinc-900 text-zinc-300 border border-zinc-850"
                    : "bg-emerald-950/20 text-zinc-300 border border-emerald-950/40 whitespace-pre-line"
                }`}
              >
                {m.text}
                <div className="text-[8px] font-mono text-zinc-500 text-right mt-1.5">
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex space-x-3 mr-auto max-w-[85%]">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-950 to-amber-950 border border-emerald-900/20 text-amber-400">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-950/40 text-xs text-zinc-500 font-mono italic animate-pulse">
              Synthesizing regional model weights...
            </div>
          </div>
        )}
      </div>

      {/* Preset / Input Panel */}
      <div className="p-4 border-t border-zinc-900 bg-zinc-900/20 space-y-3">
        {messages.length <= 1 && (
          <div className="space-y-1.5">
            <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider block">Suggested Diagnostics</p>
            <div className="grid grid-cols-2 gap-2">
              {presetQuestions.map((pq, idx) => (
                <button
                  key={idx}
                  id={`preset-${idx}`}
                  onClick={() => handleSendMessage(pq.text)}
                  className="bg-zinc-900 hover:bg-zinc-855 text-zinc-300 border border-zinc-850 py-1.5 px-2 rounded-xl text-[10px] text-left leading-normal font-sans tracking-tight transition-all duration-200"
                >
                  <span className="text-[8px] font-mono font-bold text-amber-400 block mb-0.5">[{pq.tag}]</span>
                  {pq.text}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center space-x-2 bg-zinc-950 border border-emerald-950/60 p-1 rounded-xl">
          <input
            id="copilot-input-field"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Query Kora Systems Advisor..."
            className="flex-1 bg-transparent px-2 py-1.5 text-xs text-white outline-none placeholder-zinc-600 font-sans"
          />
          <button
            id="send-copilot-msg"
            onClick={() => handleSendMessage()}
            className="p-1.5 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-400 hover:text-white rounded-lg border border-emerald-900/20 transition-all active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
