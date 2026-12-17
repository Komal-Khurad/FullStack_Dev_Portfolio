import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Terminal } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

type TerminalEntry = {
  text: string;
  tone?: "accent" | "muted" | "success";
};

const intro = [
  "$ whoami",
  "Komal Khurad · Full-Stack Engineer",
  "",
  "$ profile --load",
  "Experience    5+ years building production web products",
  "Speciality    Full-stack engineering & scalable architecture",
  "",
  "$ stack --primary",
  "React · Node.js · Express · MongoDB · NestJS · AWS",
  "",
  "$ architecture --metrics",
  "Ledger pipeline     <50ms transaction calculations",
  "Simulated volume    ₹3.5 Crore in transaction histories",
  "Status              Ready to build something great",
  "",
  "Type `help` to explore this portfolio.",
].join("\n");

const stack = [
  "React",
  "Node.js",
  "TypeScript",
  "NestJS",
  "MongoDB",
  "Express",
  "AWS",
];

function getCommandResponse(command: string): TerminalEntry[] {
  switch (command.toLowerCase()) {
    case "help":
      return [
        { text: "Available commands:", tone: "accent" },
        { text: "  help      Show available commands", tone: "muted" },
        { text: "  stack     Explore the technology stack", tone: "muted" },
        { text: "  projects  Browse selected projects", tone: "muted" },
        { text: "  contact   Get in touch", tone: "muted" },
      ];
    case "stack":
      return [
        { text: "Core stack", tone: "accent" },
        { text: `  ${stack.join(" · ")}`, tone: "success" },
      ];
    case "projects":
      return [
        { text: "Selected projects", tone: "accent" },
        ...portfolioData.projects.slice(0, 4).map((project) => ({
          text: `  ${project.name} — ${project.tagline}`,
          tone: "muted" as const,
        })),
        { text: "  Explore the Bento Grid for full case studies.", tone: "success" },
      ];
    case "contact":
      return [
        { text: "Let's build something meaningful.", tone: "success" },
        {
          text: `  Email: ${portfolioData.profile.channels.email}`,
          tone: "accent",
        },
        { text: "  Scroll to #pricing-section to explore engagements.", tone: "muted" },
      ];
    default:
      return [
        {
          text: `Command not found: ${command}. Type "help" to see available commands.`,
          tone: "muted",
        },
      ];
  }
}

export default function HeroSection() {
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setTypedCharacters((current) => {
        if (current >= intro.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 17);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }, [history, typedCharacters, prefersReducedMotion]);

  function handleCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submittedCommand = command.trim();
    if (!submittedCommand) return;

    setHistory((entries) => [
      ...entries,
      { text: `visitor@portfolio:~$ ${submittedCommand}`, tone: "accent" },
      ...getCommandResponse(submittedCommand),
    ]);
    setCommand("");
  }

  const visibleCharacterCount = prefersReducedMotion
    ? intro.length
    : typedCharacters;
  const visibleIntro = intro.slice(0, visibleCharacterCount);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative grid items-center gap-14 py-10 md:gap-16 md:py-16 lg:min-h-[min(760px,calc(100vh-7rem))] lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:py-12"
    >
      <div className="max-w-2xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm"
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]" />
          </span>
          Available for Freelance &amp; Remote Roles
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="text-[clamp(2.75rem,6.1vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-[#F3F4F6]"
        >
          Turning complex ideas into{" "}
          <span className="bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-amber-200 bg-clip-text text-transparent">
            products that scale.
          </span>
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8"
        >
          I&apos;m Komal, a full-stack and MERN engineer with 5+ years of
          experience building thoughtful, high-performance web products—from
          first idea to reliable systems at scale.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <motion.a
            href="#pricing-section"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.035, y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#18181B] shadow-[0_8px_28px_rgba(245,158,11,0.2)] transition-colors hover:bg-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Start a Project <ArrowUpRight size={17} aria-hidden="true" />
          </motion.a>
          <motion.a
            href="#selected-work"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.035, y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.025] px-6 py-3 text-sm font-semibold text-[#F3F4F6] transition-colors hover:border-amber-400/40 hover:bg-amber-400/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Explore Work <ArrowDownRight size={17} aria-hidden="true" />
          </motion.a>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
          <span>5+ years experience</span>
          <span className="h-1 w-1 rounded-full bg-amber-500/60" />
          <span>Full-stack · MERN · NestJS</span>
          <span className="h-1 w-1 rounded-full bg-amber-500/60" />
          <span>Remote · India (IST)</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[650px] lg:my-8">
        <div
          aria-hidden="true"
          className="absolute -inset-8 rounded-[2.5rem] bg-amber-500/[0.06] blur-3xl"
        />
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="relative z-10 overflow-hidden rounded-2xl border border-amber-400/20 bg-[#18181B] shadow-[0_24px_90px_rgba(0,0,0,0.55),0_0_50px_rgba(245,158,11,0.07)]"
        >
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Terminal size={14} aria-hidden="true" />
              <span>komal@portfolio</span>
            </div>
            <span className="w-10" aria-hidden="true" />
          </div>

          <div
            ref={outputRef}
            role="log"
            aria-label="Interactive developer profile terminal"
            aria-live="polite"
            className="h-[320px] overflow-y-auto px-4 py-5 font-mono text-[11px] leading-[1.85] sm:h-[350px] sm:px-6 sm:text-xs"
          >
            <div className="whitespace-pre-wrap break-words">
              {visibleIntro}
              {visibleCharacterCount < intro.length && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 animate-pulse bg-[#FBBF24]"
                />
              )}
            </div>
            {history.map((entry, index) => (
              <p
                key={`${index}-${entry.text}`}
                className={
                  entry.tone === "accent"
                    ? "text-[#FBBF24]"
                    : entry.tone === "success"
                      ? "text-emerald-300"
                      : "text-slate-400"
                }
              >
                {entry.text}
              </p>
            ))}
          </div>

          <form
            onSubmit={handleCommand}
            className="flex items-center gap-2 border-t border-white/[0.07] px-4 py-4 sm:px-6"
          >
            <label htmlFor="terminal-command" className="shrink-0 font-mono text-xs text-[#FBBF24]">
              visitor@portfolio:~$
            </label>
            <input
              ref={inputRef}
              id="terminal-command"
              type="text"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="type help and press Enter"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent font-mono text-xs text-slate-100 outline-none placeholder:text-slate-600 focus-visible:ring-0"
            />
            <button
              type="submit"
              aria-label="Run terminal command"
              className="rounded-md px-2 py-1 font-mono text-[10px] text-slate-500 transition hover:bg-white/[0.06] hover:text-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              ENTER
            </button>
          </form>
        </motion.div>

        <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
          {stack.map((technology, index) => (
            <motion.div
              key={technology}
              animate={
                prefersReducedMotion ? undefined : { y: [-4, 4, -4] }
              }
              transition={{
                duration: 4.2 + index * 0.47,
                delay: index * 0.28,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: 1.12,
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 18,
                      },
                    }
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#18181B]/80 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.7)]"
              />
              {technology}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
