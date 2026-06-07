import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import { Send, X, Sparkles } from "lucide-react";
import kassandraPortrait from "@/assets/kassandra.jpg";

const STORAGE_KEY = "devereaux:kassandra:messages";

const WELCOME: UIMessage = {
  id: "welcome",
  role: "assistant",
  parts: [{
    type: "text",
    text: "Welcome, darling. I'm Kassandra — Devereaux's personal concierge. Tell me about the evening you're planning, and I'll see what the cards (and the calendar) allow.",
  }],
};

function loadStored(): UIMessage[] {
  if (typeof window === "undefined") return [WELCOME];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [WELCOME];
    const parsed = JSON.parse(raw) as UIMessage[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [WELCOME];
  } catch {
    return [WELCOME];
  }
}

export function KassandraChat() {
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState("");
  const [initial, setInitial] = useState<UIMessage[]>([WELCOME]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setInitial(loadStored());
    setHydrated(true);
  }, []);

  const { messages, sendMessage, status, error } = useChat({
    id: "kassandra-single",
    messages: initial,
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  // persist
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages, hydrated]);

  // autoscroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  // focus input when opened or after send
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open, status]);

  const isBusy = status === "submitted" || status === "streaming";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isBusy) return;
    setInput("");
    await sendMessage({ text });
  };

  const reset = () => {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch {}
    setInitial([WELCOME]);
    window.location.reload();
  };

  return (
    <>
      {/* Floating launcher */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open Kassandra, magical concierge"
          className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 pl-2 pr-5 py-2 bg-gradient-to-br from-[oklch(0.18_0.05_270)] to-[oklch(0.12_0.04_265)] border border-gold/40 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6),0_0_0_1px_rgba(201,168,76,0.15)] hover:border-gold transition-all hover:shadow-[0_25px_70px_-15px_rgba(201,168,76,0.35)]"
        >
          <span className="relative">
            <img src={kassandraPortrait} alt="" className="size-11 rounded-full object-cover ring-1 ring-gold/50" />
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-400 ring-2 ring-[oklch(0.14_0.04_265)] animate-pulse" />
          </span>
          <span className="text-left">
            <span className="block text-[0.62rem] tracking-[0.25em] uppercase text-gold">Kassandra</span>
            <span className="block text-xs text-foreground/85 font-display italic">May I help, darling?</span>
          </span>
        </button>
      )}

      {/* Panel */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-end justify-center sm:justify-end pointer-events-none">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px] sm:hidden pointer-events-auto"
            onClick={() => setOpen(false)}
          />
          <div className="relative pointer-events-auto w-full sm:w-[28rem] h-[100dvh] sm:h-[640px] sm:max-h-[85vh] sm:m-6 bg-[oklch(0.11_0.03_265)] border border-gold/25 flex flex-col shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gold/20 bg-gradient-to-r from-[oklch(0.14_0.05_270)] to-transparent">
              <img src={kassandraPortrait} alt="Kassandra" className="size-12 rounded-full object-cover ring-1 ring-gold/60" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl leading-tight">Kassandra</h3>
                  <Sparkles className="size-3.5 text-gold" />
                </div>
                <p className="text-[0.62rem] tracking-[0.25em] uppercase text-muted-foreground">Devereaux's Concierge · Online</p>
              </div>
              <button onClick={reset} title="New conversation" className="text-[0.55rem] tracking-[0.25em] uppercase text-muted-foreground hover:text-gold transition px-2 py-1">Reset</button>
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted-foreground hover:text-gold transition p-1">
                <X className="size-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6 space-y-5 bg-[radial-gradient(ellipse_at_top,oklch(0.16_0.05_270)_0%,transparent_60%)]">
              {messages.map((m) => {
                const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                if (!text && m.role === "assistant" && isBusy) return null;
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
                    {!isUser && (
                      <img src={kassandraPortrait} alt="" className="size-7 rounded-full object-cover ring-1 ring-gold/40 shrink-0 mt-1" />
                    )}
                    <div className={`max-w-[80%] ${isUser ? "" : ""}`}>
                      {isUser ? (
                        <div className="bg-gold/15 border border-gold/30 px-4 py-2.5 text-sm text-foreground/95 leading-relaxed whitespace-pre-wrap">
                          {text}
                        </div>
                      ) : (
                        <div className="font-serif text-[0.95rem] text-foreground/90 leading-relaxed whitespace-pre-wrap italic">
                          {text}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isBusy && (
                <div className="flex gap-3 items-center">
                  <img src={kassandraPortrait} alt="" className="size-7 rounded-full object-cover ring-1 ring-gold/40 shrink-0" />
                  <div className="flex gap-1.5">
                    <span className="size-1.5 rounded-full bg-gold/70 animate-pulse" style={{ animationDelay: "0ms" }} />
                    <span className="size-1.5 rounded-full bg-gold/70 animate-pulse" style={{ animationDelay: "200ms" }} />
                    <span className="size-1.5 rounded-full bg-gold/70 animate-pulse" style={{ animationDelay: "400ms" }} />
                  </div>
                </div>
              )}

              {error && (
                <div className="text-xs text-red-300/80 border border-red-400/30 bg-red-950/30 px-3 py-2">
                  A moment of static, darling — please try again.
                </div>
              )}
            </div>

            {/* Composer */}
            <form onSubmit={handleSubmit} className="border-t border-gold/20 p-3 bg-[oklch(0.09_0.025_265)]">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e as unknown as React.FormEvent);
                    }
                  }}
                  rows={1}
                  placeholder="Ask Kassandra anything…"
                  disabled={isBusy}
                  className="flex-1 resize-none bg-transparent border border-border focus:border-gold outline-none px-3 py-2.5 text-sm placeholder:text-muted-foreground/60 max-h-32"
                />
                <button
                  type="submit"
                  disabled={isBusy || !input.trim()}
                  aria-label="Send"
                  className="bg-gold-foil p-2.5 disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 transition shrink-0"
                >
                  <Send className="size-4" />
                </button>
              </div>
              <p className="text-[0.55rem] tracking-[0.25em] uppercase text-muted-foreground/60 text-center mt-2">
                Press Enter to send · Shift+Enter for a new line
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
