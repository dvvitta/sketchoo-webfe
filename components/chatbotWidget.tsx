"use client";

import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestions?: string[];
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Halo! Ada yang ingin kamu tanyakan soal **SKETCHOO**—mulai dari cara main, fitur belajar, portal guru, sampai arsitektur & dataset chatbot?",
  suggestions: [
    "Apa itu Sketchoo?",
    "Fitur unggulannya apa?",
    "Cara mainnya gimana?",
    "Arsitektur & Dataset AI",
  ],
};

function renderFormattedText(text: string) {
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? "mt-1.5" : ""}>
        {parts.map((part, partIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={partIdx} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return (
              <em key={partIdx} className="italic">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    nextIdRef.current += 1;
    const userMsg: Message = {
      id: `user-${nextIdRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Gagal menghubungi asisten.");
      }

      nextIdRef.current += 1;
      const botMsg: Message = {
        id: `bot-${nextIdRef.current}`,
        role: "assistant",
        content: data.reply,
        suggestions: data.suggestions,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      nextIdRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${nextIdRef.current}`,
          role: "assistant",
          content:
            "Koneksi sedang bermasalah. Coba kirim ulang pertanyaanmu beberapa saat lagi.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end ${jakarta.className}`}
    >
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asisten Panduan SKETCHOO"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] max-h-[75vh] bg-white rounded-3xl shadow-[0_20px_60px_rgba(91,61,245,0.2)] border border-purple-100 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#6C47FF] to-[#7F5EFF] px-4 py-3.5 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight tracking-tight">
                  Sketchoo Assistant
                </h3>
                <p className="text-[11px] text-purple-100/90 font-medium mt-0.5">
                  Panduan fitur, kelas &amp; sistem AI
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Mulai ulang percakapan"
                aria-label="Mulai ulang percakapan"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors text-white/90 hover:text-white cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Tutup chat"
                aria-label="Tutup chat"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors text-white/90 hover:text-white cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F8F7FE]">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const isWelcome = msg.id === "welcome";
              const isError = msg.id.startsWith("err-");

              return (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-2xs ${
                        isUser
                          ? "bg-[#6C47FF] text-white rounded-br-xs"
                          : "bg-white text-slate-700 border border-purple-100/80 rounded-bl-xs"
                      }`}
                    >
                      {!isUser && (isWelcome || isError) && (
                        <div className="mb-1.5 flex items-center gap-1.5">
                          {isWelcome ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6C47FF] bg-[#F3EFFE] px-2 py-0.5 rounded-full">
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                                />
                              </svg>
                              <span>Sketchoo</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-full">
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                                />
                              </svg>
                              <span>Gangguan Koneksi</span>
                            </span>
                          )}
                        </div>
                      )}
                      {renderFormattedText(msg.content)}
                    </div>
                  </div>

                  {/* Quick Reply Suggestions */}
                  {!isUser && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {msg.suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          disabled={isLoading}
                          onClick={() => sendMessage(suggestion)}
                          className="text-[11px] font-semibold text-[#6C47FF] bg-[#F2EEFF] hover:bg-[#E6DFFF] border border-purple-200/70 px-2.5 py-1 rounded-full transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-purple-100/80 rounded-2xl rounded-bl-xs px-4 py-3 shadow-2xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#6C47FF]/60 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-[#6C47FF]/60 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-[#6C47FF]/60 animate-bounce" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-purple-100 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya seputar SKETCHOO..."
              disabled={isLoading}
              className="flex-1 min-w-0 text-xs sm:text-sm bg-[#F6F4FD] text-[#181A2A] placeholder:text-slate-400 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#6C47FF]/35 border border-transparent focus:border-[#6C47FF]/30"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Kirim pesan"
              className="w-9 h-9 rounded-full bg-[#6C47FF] hover:bg-[#5734E8] disabled:bg-slate-300 text-white flex items-center justify-center transition-colors shadow-2xs shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <svg
                className="w-4 h-4 translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Tutup chatbot" : "Buka chatbot Sketchoo"}
        className="group flex items-center gap-2.5 bg-[#6C47FF] hover:bg-[#5734E8] text-white px-4 py-3 rounded-full shadow-[0_10px_30px_rgba(108,71,255,0.38)] hover:shadow-[0_14px_34px_rgba(108,71,255,0.48)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <>
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span className="text-xs sm:text-sm font-bold tracking-tight pr-0.5">
              Tanya Sketchoo
            </span>
          </>
        )}
      </button>
    </div>
  );
}