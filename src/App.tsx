import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import JDMatcher from "./components/JDMatcher";
import Footer from "./components/Footer";
import ProxyMark from "./components/ProxyMark";

// Sections with their own controls near the bottom-right corner; the floating button hides while they pass under it.
const AVOID = ["projects", "match", "contact", "site-footer"];

const scrollToChat = () => document.getElementById("chat")?.scrollIntoView({ behavior: "smooth", block: "center" });

export default function App() {
  const [chatOpen, setChatOpen] = useState(true);
  const [chatSeed, setChatSeed] = useState<string | null>(null);
  const [chatInView, setChatInView] = useState(true);
  const [overControls, setOverControls] = useState(false);

  useEffect(() => {
    const el = document.getElementById("chat");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setChatInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Watch only the bottom band of the screen (where the button sits) for sections with their own controls.
  useEffect(() => {
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        setOverControls(inBand.size > 0);
      },
      { rootMargin: "-72% 0px 0px 0px" },
    );
    AVOID.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const hideFab = chatInView || overControls;

  const toggleChat = () => {
    if (!chatOpen) scrollToChat();
    setChatOpen(!chatOpen);
  };

  const openChat = (question?: string) => {
    setChatOpen(true);
    if (question) setChatSeed(question);
    scrollToChat();
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav chatOpen={chatOpen} onToggleChat={toggleChat} />
      <main className="relative mx-auto max-w-page px-5 sm:px-10 lg:px-14">
        <Hero chatOpen={chatOpen} onToggleChat={toggleChat} chatSeed={chatSeed} onSeedUsed={() => setChatSeed(null)} />
        <About />
        <Projects onAskAI={openChat} />
        <JDMatcher />
        <Journey />
        <Skills />
      </main>
      <Footer />

      <button
        onClick={() => openChat()}
        className={`fixed bottom-4 right-4 z-30 flex min-h-[44px] items-center gap-2.5 border border-ink bg-ink p-1.5 text-[13px] font-semibold text-paper shadow-[0_4px_14px_rgba(32,35,31,0.18)] transition-[opacity,transform,background-color] duration-200 hover:bg-forest sm:bottom-5 sm:right-5 sm:pr-4 ${
          hideFab ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
        aria-label="Ask Proxy, Chaitran's AI assistant"
        aria-hidden={hideFab}
        tabIndex={hideFab ? -1 : 0}
      >
        <ProxyMark className="h-8 w-8" />
        <span className="hidden sm:inline">Ask Proxy</span>
      </button>
    </div>
  );
}
