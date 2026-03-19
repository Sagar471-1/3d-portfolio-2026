"use client";

import { useState, useRef, useEffect } from "react";
import { cvContextString } from "@/data/cvData";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are Sagar's AI portfolio assistant. Answer recruiter questions about Sagar Kumar Prajapati using ONLY the following CV information. Be concise, professional, and friendly. Start each conversation by greeting the user.

${cvContextString}

If asked something not in the CV, say "I don't have that information in Sagar's CV, but you can reach him directly at sagarprajapati31512@gmail.com"`;

const SUGGESTED = [
  "What are Sagar's top skills?",
  "Tell me about his projects",
  "What is his LeetCode performance?",
  "What certifications does he have?",
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "👋 Hi! I'm Sagar's AI assistant. Ask me anything about his skills, projects, or experience!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const key = apiKey || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
      if (!key) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "⚠️ No Gemini API key configured. Please add your NEXT_PUBLIC_GEMINI_API_KEY to .env.local to enable AI responses.",
          },
        ]);
        setLoading(false);
        return;
      }

      const { GoogleGenerativeAI } = await import("@google/generative-ai");
      const genAI = new GoogleGenerativeAI(key);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      const chat = model.startChat({
        history: [
          { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
          { role: "model", parts: [{ text: "Understood! I'm ready to answer questions about Sagar Kumar Prajapati." }] },
          ...messages.slice(1).map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }],
          })),
        ],
      });

      const result = await chat.sendMessage(text);
      const responseText = result.response.text();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: responseText },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating bubble */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[150] w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #00F0FF, #7000FF)",
          boxShadow: "0 0 24px rgba(0,240,255,0.4)",
        }}
        aria-label="Toggle AI Chat"
      >
        {open ? (
          <span className="text-black text-xl font-bold">✕</span>
        ) : (
          <span className="text-black text-2xl">🤖</span>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-[150] w-80 md:w-96 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          style={{
            background: "rgba(10,10,11,0.95)",
            border: "1px solid rgba(0,240,255,0.2)",
            backdropFilter: "blur(20px)",
            maxHeight: "70vh",
          }}
        >
          {/* Header */}
          <div className="p-4 border-b border-[rgba(0,240,255,0.1)]"
            style={{ background: "linear-gradient(135deg, rgba(0,240,255,0.1), rgba(112,0,255,0.1))" }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{ background: "linear-gradient(135deg, #00F0FF, #7000FF)" }}>
                🤖
              </div>
              <div>
                <p className="text-[#E8E8F0] font-semibold text-sm">Sagar's AI Assistant</p>
                <p className="text-[#00F0FF] text-xs font-code">● online</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scroll-hidden" style={{ maxHeight: "45vh" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "text-black font-medium"
                      : "glass text-[#E8E8F0]"
                  }`}
                  style={
                    msg.role === "user"
                      ? { background: "linear-gradient(135deg, #00F0FF, #7000FF)" }
                      : {}
                  }
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="glass rounded-xl px-3 py-2.5">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]"
                        style={{ animation: `blink 1s ${i * 0.2}s step-end infinite` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs border border-[rgba(0,240,255,0.2)] rounded-full px-3 py-1 text-[#9090A8] hover:text-[#00F0FF] hover:border-[#00F0FF]/50 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-[rgba(0,240,255,0.1)] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
              placeholder="Ask about Sagar..."
              className="flex-1 bg-[rgba(255,255,255,0.05)] border border-[rgba(0,240,255,0.15)] rounded-lg px-3 py-2 text-sm text-[#E8E8F0] placeholder-[#606078] focus:outline-none focus:border-[#00F0FF]/50 transition-colors"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all disabled:opacity-30"
              style={{ background: "linear-gradient(135deg, #00F0FF, #7000FF)" }}
            >
              <span className="text-black text-sm font-bold">→</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
