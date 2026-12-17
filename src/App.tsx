import { useState } from "react";
import { Check, Code, Copy, Globe, Mail } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import BentoGrid from "./components/BentoGrid";
import HeroSection from "./components/HeroSection";
import { portfolioData } from "./data/portfolioData";

function App() {
  const { profile } = portfolioData;
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const headerParallax = useTransform(scrollYProgress, [0, 0.3], [0, -24]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.channels.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <main
      className="scroll-smooth relative min-h-screen w-full overflow-hidden bg-[#0E0E10] px-5 pb-10 pt-8 text-[#F3F4F6] md:px-12 md:pb-12 md:pt-12"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 16% 0%, rgba(245, 158, 11, 0.10), transparent 34%), radial-gradient(ellipse at 92% 38%, rgba(251, 191, 36, 0.045), transparent 32%)",
      }}
    >
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-[#F59E0B] shadow-[0_0_16px_rgba(245,158,11,0.8)]"
        style={{ scaleX: progress }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.div style={{ y: headerParallax }}>
          <HeroSection />
        </motion.div>
        <BentoGrid />
      </div>

      <nav
        aria-label="Direct contact links"
        className="relative z-10 mx-auto mt-20 grid w-full max-w-3xl grid-cols-2 rounded-2xl border border-amber-500/10 bg-[#18181B]/95 p-2 shadow-[0_16px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] md:mt-24"
      >
        <a
          href={profile.channels.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-2 text-slate-400 transition hover:bg-white/[0.04] hover:text-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          <Globe size={18} aria-hidden="true" />
          <span className="text-[10px] font-medium sm:text-xs">LinkedIn</span>
        </a>
        <a
          href={profile.channels.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-2 text-slate-400 transition hover:bg-white/[0.04] hover:text-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          <Code size={18} aria-hidden="true" />
          <span className="text-[10px] font-medium sm:text-xs">GitHub</span>
        </a>
        <div className="col-span-2 flex min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-2 sm:col-span-1">
          <a
            href={`mailto:${portfolioData.profile.channels.email}`}
            className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-2 text-slate-400 transition hover:bg-white/[0.04] hover:text-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <Mail size={18} className="shrink-0" aria-hidden="true" />
            <span className="truncate text-[10px] font-medium sm:text-xs">
              {profile.channels.email}
            </span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={
              copyStatus === "copied"
                ? "Email address copied"
                : copyStatus === "error"
                  ? "Could not copy email address"
                  : "Copy email address"
            }
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 px-2 py-2 text-[10px] font-medium text-slate-400 transition hover:border-amber-400/30 hover:text-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            {copyStatus === "copied" ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span aria-live="polite">
              {copyStatus === "copied"
                ? "Copied!"
                : copyStatus === "error"
                  ? "Copy failed"
                  : "Copy"}
            </span>
          </button>
        </div>
      </nav>
    </main>
  );
}

export default App;
