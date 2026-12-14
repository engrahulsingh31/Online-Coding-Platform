import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axoisCLient";
import { Bot, Send, Sparkles, User } from "lucide-react";

const QUICK_PROMPTS = [
  "Give me a small hint without spoiling the code",
  "Review my current code for bugs",
  "Explain the optimal time & space complexity",
  "What edge cases should I watch out for?",
];

function ChatAI({ problem, userCode, selectedLanguage }) {
  const [messages, setMessages] = useState([
    {
      role: "model",
      parts: [
        {
          text: `Hi! I'm your AI DSA Tutor for **${problem?.title || "this problem"}**. Ask me for a hint, complexity analysis, edge cases, or a review of the code in your editor.`,
        },
      ],
    },
  ]);
  const [sending, setSending] = useState(false);

  const { register, handleSubmit, reset } = useForm();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendMessageText = async (text) => {
    const trimmed = text?.trim();
    if (!trimmed || sending) return;

    const userMsg = { role: "user", parts: [{ text: trimmed }] };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    reset();
    setSending(true);

    try {
      const response = await axiosClient.post("/ai/chat", {
        messages: nextMessages,
        title: problem?.title,
        description: problem?.description,
        testCases: problem?.visiableTestCase || [],
        startCode: problem?.startcode || [],
        userCode,
        language: selectedLanguage,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: response.data.message }],
        },
      ]);
    } catch (error) {
      console.error("AI Tutor Error:", error);
      const errMsg =
        error.response?.data?.message ||
        "Could not reach the AI DSA Tutor right now. Please try again.";
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: errMsg }],
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const onSubmit = (data) => {
    sendMessageText(data.message);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[420px] rounded-xl border border-white/10 bg-[#0b101b] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Gemini AI DSA Tutor</div>
            <div className="text-[11px] text-slate-400">Context-aware hints &amp; code review</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-300">
          <Sparkles className="w-3 h-3" /> Editor Aware
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={index}
              className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? "bg-indigo-600 text-white rounded-br-sm"
                    : "bg-white/[0.05] border border-white/10 text-slate-200 rounded-bl-sm"
                }`}
              >
                {msg.parts?.[0]?.text}
              </div>
              {isUser && (
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-slate-200 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {sending && (
          <div className="flex items-center gap-2.5 text-slate-400 text-xs">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
              <Bot className="w-4 h-4" />
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-2">
              <span className="loading loading-dots loading-xs text-indigo-400" />
              <span>Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 border-t border-white/10 bg-white/[0.02] flex gap-1.5 overflow-x-auto">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={sending}
            onClick={() => sendMessageText(q)}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-500/30 text-[11px] text-slate-300 whitespace-nowrap transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-3 bg-[#090d16] border-t border-white/10 flex items-center gap-2"
      >
        <input
          placeholder="Ask for a hint, complexity breakdown, or bug fix..."
          className="flex-1 px-3.5 py-2 rounded-xl bg-[#111827] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          disabled={sending}
          {...register("message", { required: true, minLength: 2 })}
        />
        <button
          type="submit"
          disabled={sending}
          className="btn btn-sm h-9 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 border-0 text-white"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export default ChatAI;
