import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { ArrowUpRight, ChevronDown, Loader2, Send } from "lucide-react";
import ProxyMark, { ProxyWordmark } from "./ProxyMark";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What does his Arctic sea-ice research show?",
  "Which LLM systems and agents has he built?",
  "Walk me through his strongest technical project.",
  "What professional and leadership experience does he have?",
];

const GREETING: Msg = {
  role: "assistant",
  content: "Hi, I'm Proxy. Ask me about Chaitran's projects, research, skills or education.",
};

export default function ChatPanel({
  open,
  onToggle,
  seed,
  onSeedUsed,
}: {
  open: boolean;
  onToggle: () => void;
  seed: string | null;
  onSeedUsed: () => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const wasOpen = useRef(open);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Focus the input when the user opens the chat (not on first page load, where
  // it would pop up the keyboard on phones).
  useEffect(() => {
    if (open && !wasOpen.current) inputRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  // Questions sent from elsewhere on the page ("Ask Proxy" on a project window).
  const handledSeed = useRef<string | null>(null);
  useEffect(() => {
    if (!seed) {
      handledSeed.current = null;
    } else if (open && handledSeed.current !== seed) {
      handledSeed.current = seed;
      onSeedUsed();
      send(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, seed]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setInput("");
    setBusy(true);

    const history: Msg[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    const update = (content: string) => setMessages((m) => [...m.slice(0, -1), { role: "assistant", content }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.filter((m) => m !== GREETING) }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        update(answer);
      }
      if (!answer) update("Sorry, I couldn't generate an answer. Please try rephrasing.");
    } catch (e) {
      update(`⚠️ ${e instanceof Error ? e.message : "Something went wrong."}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div id="chat" className="card flex scroll-mt-24 flex-col overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="chat-body"
        className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-200 hover:bg-sage/40 ${
          open ? "border-b border-rule" : ""
        }`}
      >
        <span className="flex items-center gap-3">
          <ProxyMark className="h-7 w-7 shrink-0" />
          <span className="flex flex-col">
            <ProxyWordmark className="text-[22px] text-ink" />
            <span className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-stone">Beyond the résumé.</span>
          </span>
        </span>
        <span className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-stone">
          {open ? "Minimise" : "Open"}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <div
        id="chat-body"
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          {/* On desktop the chat sizes itself to the window so the input is always visible without scrolling. */}
          <div
            className={`flex flex-col ${
              messages.length > 1 ? "h-[440px] lg:h-[clamp(240px,calc(100dvh_-_min(3rem,4vh)_-_9.5rem),480px)]" : ""
            }`}
          >
            <div ref={scrollRef} className="thin-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="ml-10 bg-ink px-3.5 py-2.5 text-sm text-paper">
                    {m.content}
                  </div>
                ) : (
                  <div key={i} className="mr-4 text-sm leading-relaxed text-ink">
                    {m.content ? (
                      <div className="prose-chat">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <span className="flex items-center gap-2 text-stone">
                        <Loader2 className="h-4 w-4 animate-spin" /> Thinking…
                      </span>
                    )}
                  </div>
                ),
              )}
              {messages.length === 1 && (
                <div>
                  <p className="label mb-1">Try asking</p>
                  <ul>
                    {SUGGESTIONS.map((s) => (
                      <li key={s} className="border-b border-rule last:border-0">
                        <button
                          onClick={() => send(s)}
                          className="group flex w-full items-center justify-between gap-3 py-2 text-left text-[13px] text-ink transition-colors duration-200 hover:text-forest"
                        >
                          {s}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-stone transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-rule px-3 pb-2 pt-3"
            >
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  rows={1}
                  maxLength={1500}
                  aria-label="Ask Proxy a question"
                  placeholder="Ask anything about Chaitran…"
                  className="thin-scroll max-h-32 flex-1 resize-none border border-rule bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-stone/70 focus:border-ink focus:outline-none"
                />
                <button type="submit" disabled={busy || !input.trim()} className="btn-primary !h-10 !min-h-0 !w-10 !p-0" aria-label="Send">
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
              <p className="mt-2 text-[11px] leading-snug text-stone">
                AI assistant grounded in Chaitran's professional profile. It can make mistakes.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
