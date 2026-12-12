import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import JDMatcher from "./components/JDMatcher";
import Footer from "./components/Footer";

const scrollToChat = () => document.getElementById("chat")?.scrollIntoView({ behavior: "smooth", block: "center" });

export default function App() {
  const [chatOpen, setChatOpen] = useState(true);
  const [chatSeed, setChatSeed] = useState<string | null>(null);
  const [chatInView, setChatInView] = useState(true);

  useEffect(() => {
    const el = document.getElementById("chat");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setChatInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
        className={`fixed bottom-5 right-5 z-50 flex min-h-[44px] items-center gap-2 border border-ink bg-ink px-4 py-2.5 text-[13px] font-semibold text-paper transition-[opacity,transform,background-color] duration-200 hover:bg-forest ${
          chatInView ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
        aria-label="Ask Proxy, the AI assistant"
        tabIndex={chatInView ? -1 : 0}
      >
        <MessageSquare className="h-4 w-4" /> Ask Proxy
      </button>
    </div>
  );
}
