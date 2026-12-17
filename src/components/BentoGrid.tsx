import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Cpu,
  Layers3,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type TargetAndTransition,
  type Variants,
} from "framer-motion";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import type {
  FreelanceService,
  Project,
} from "../data/portfolioData";
import { portfolioData } from "../data/portfolioData";
import CommandPalette from "./CommandPalette";
import {
  projectFilters,
  type ProjectFilterId,
} from "../data/projectFilters";

const cardSizeClasses: Record<Project["bentoSize"], string> = {
  large: "md:col-span-2 md:row-span-2",
  medium: "md:col-span-2 md:row-span-1",
};

const sectionVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardEntranceVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 120, damping: 20 },
  },
};

const projectCardEntranceVariants = {
  ...cardEntranceVariants,
  hidden: { ...cardEntranceVariants.hidden, opacity: 1 },
};

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  layoutId?: string;
  variants?: Variants;
  exit?: TargetAndTransition;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  onKeyDown?: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
  role?: "button" | "article";
  tabIndex?: number;
  "aria-label"?: string;
  "aria-haspopup"?: "dialog";
}

function InteractiveCard({
  children,
  className = "",
  layoutId,
  variants = cardEntranceVariants,
  exit,
  onClick,
  onKeyDown,
  role,
  tabIndex,
  "aria-label": ariaLabel,
  "aria-haspopup": ariaHasPopup,
}: InteractiveCardProps) {
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 280, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 280, damping: 28 });
  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotlightX}px ${spotlightY}px, rgba(245, 158, 11, ${spotlightOpacity}), transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - bounds.left;
    const localY = event.clientY - bounds.top;

    pointerX.set(Math.max(0, Math.min(1, localX / bounds.width)));
    pointerY.set(Math.max(0, Math.min(1, localY / bounds.height)));
    spotlightX.set(localX);
    spotlightY.set(localY);
  }

  function handleMouseLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    spotlightOpacity.set(0);
  }

  function handleMouseEnter() {
    spotlightOpacity.set(0.14);
  }

  return (
    <motion.div
      layoutId={layoutId}
      layout={Boolean(layoutId)}
      exit={exit}
      variants={variants}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
        willChange: "transform",
        backgroundImage: spotlight,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-haspopup={ariaHasPopup}
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", stiffness: 400, damping: 25 },
      }}
      whileTap={{ scale: 0.95 }}
      className={`relative transform-gpu rounded-3xl border border-amber-500/10 bg-[#18181B] ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

const serviceIcons: Record<string, LucideIcon> = {
  Layers: Layers3,
  Cpu,
};

const ecosystemFilters = [
  { id: "all", label: "Show All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
] as const;

type EcosystemFilter = (typeof ecosystemFilters)[number]["id"];

function matchesTechFilter(project: Project, filter: ProjectFilterId) {
  if (filter === "all") {
    return true;
  }

  const stack = project.stack.map((technology) =>
    technology.toLowerCase(),
  );
  const projectContext =
    `${project.name} ${project.category} ${project.summary} ${project.problem} ${project.approach.join(" ")} ${project.results.join(" ")}`.toLowerCase();

  switch (filter) {
    case "mern":
      return ["node", "express", "react", "mongodb"].every((technology) =>
        stack.some((tech) =>
          tech.replace(/\.js\b/g, "").includes(technology),
        ),
      );
    case "nestjs":
      return (
        stack.some((technology) => technology.includes("nestjs")) ||
        projectContext.includes("nestjs") ||
        projectContext.includes("microservice")
      );
    case "cloud":
      return (
        stack.some((technology) => technology.includes("aws")) ||
        projectContext.includes("aws")
      );
    case "databases":
      return ["mongodb", "mysql", "redis"].some(
        (technology) =>
          stack.includes(technology) || projectContext.includes(technology),
      );
  }
}

function matchesEcosystem(project: Project, filter: EcosystemFilter) {
  if (filter === "all") {
    return true;
  }

  return project.category === filter;
}

function formatCategory(category: string) {
  return category === "fullstack"
    ? "Full Stack"
    : category.charAt(0).toUpperCase() + category.slice(1);
}

function renderOutcome(result: string) {
  return result.split(/(\d[\d,.]*(?:%|x)?)/g).map((part, index) =>
    /\d/.test(part) ? (
      <strong key={`${part}-${index}`} className="font-semibold text-[#FBBF24]">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function BentoCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <InteractiveCard
      layoutId={`card-container-${project.slug}`}
      variants={projectCardEntranceVariants}
      onClick={() => onOpen(project)}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      onKeyDown={(event) => {
        if (
          event.target === event.currentTarget &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          onOpen(project);
        }
      }}
      role="article"
      tabIndex={0}
      aria-label={`Open ${project.name} case study`}
      aria-haspopup="dialog"
      className={`group flex min-h-[330px] flex-col overflow-hidden p-6 text-[#F3F4F6] outline-none focus-visible:ring-2 focus-visible:ring-amber-400 md:p-7 ${cardSizeClasses[project.bentoSize]}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-amber-500/[0.08] blur-3xl transition-colors duration-500 group-hover:bg-amber-400/[0.14]"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
          <Layers3 size={15} className="text-[#F59E0B]" aria-hidden="true" />
          {formatCategory(project.category)}
        </div>
        {project.bentoSize === "large" && (
          <span className="shrink-0 rounded-full border border-amber-500/20 bg-amber-500/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200">
            Case Study
          </span>
        )}
      </div>

      <div className="relative mt-7">
        <h2 className="max-w-2xl text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
          {project.name}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          {project.tagline}
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
          {project.summary}
        </p>
        <p className="mt-4 text-xs font-medium text-slate-500">
          {project.role} <span className="px-1 text-slate-700">/</span>{" "}
          {project.period}
        </p>
      </div>

      <ul className="relative mt-6 space-y-3">
        {project.results.map((result) => (
          <li
            key={result}
            className="flex items-start gap-3 rounded-2xl border border-amber-500/[0.08] bg-white/[0.025] px-4 py-3"
          >
            <Check
              size={15}
              className="mt-0.5 shrink-0 text-[#F59E0B]"
              aria-hidden="true"
            />
            <span className="text-xs leading-5 text-slate-300">
              {renderOutcome(result)}
            </span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex flex-col gap-5 pt-6">
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-amber-500/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
            >
              {technology}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded-full border border-amber-500/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-slate-400">
              +{project.stack.length - 4}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-500/[0.08] pt-4">
          <motion.button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Open ${project.name} case study`}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 text-xs font-semibold text-slate-200 transition hover:text-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            View case study
            <ArrowUpRight size={15} aria-hidden="true" />
          </motion.button>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {project.links.map((link) => (
              <a
                key={`${link.label}-${link.url}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="text-xs font-semibold text-[#F59E0B] transition hover:text-[#FBBF24]"
              >
                {link.label}
              </a>
            ))}
            {project.repoLinks.map((link) => (
              <a
                key={`${link.label}-${link.url}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="text-xs font-semibold text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
}

function ProjectDetails({
  project,
  setSelectedProject,
}: {
  project: Project;
  setSelectedProject: (project: Project | null) => void;
}) {
  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [setSelectedProject]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-black/75 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={() => setSelectedProject(null)}
      />

      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-title-${project.slug}`}
        onClick={(event) => event.stopPropagation()}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed inset-y-0 right-0 z-50 w-full max-w-4xl overflow-y-auto border-l border-amber-500/20 bg-[#0E0E10] text-[#F3F4F6] shadow-2xl"
      >
        <header className="sticky top-0 z-40 border-b border-amber-500/15 bg-[#0E0E10]/95 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/[0.08] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">
              <Layers3 size={14} aria-hidden="true" />
              {formatCategory(project.category)}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {project.links.map((link, index) => (
                <a
                  key={`${link.label}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#18181B] transition hover:bg-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  {index === 0 ? "Live Demo" : link.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
              {project.repoLinks.map((link, index) => (
                <a
                  key={`${link.label}-${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-amber-400/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  {index === 0 ? "Source Code" : link.label}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
              <motion.button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedProject(null);
                }}
                whileTap={{ scale: 0.96 }}
                className="relative z-50 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-amber-500/25 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition hover:border-amber-400/50 hover:bg-amber-500/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                aria-label="Close project details (Escape)"
              >
                Close <X size={15} aria-hidden="true" />
                <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  ESC
                </kbd>
              </motion.button>
            </div>
          </div>
        </header>

        <div className="grid gap-9 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,1fr)] lg:gap-10 lg:px-10 lg:py-10">
          <div className="min-w-0">
            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                Selected project
              </p>
              <h2
                id={`project-title-${project.slug}`}
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-[#F3F4F6] sm:text-5xl"
              >
                {project.name}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
                {project.tagline}
              </p>
            </section>

            <section
              aria-labelledby={`challenge-${project.slug}`}
              className="mt-9 rounded-2xl border border-amber-500/15 bg-[#18181B] p-5 sm:p-6"
            >
              <h3
                id={`challenge-${project.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300"
              >
                The Business Challenge
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {project.problem}
              </p>
              <p className="mt-4 border-t border-white/[0.07] pt-4 text-xs leading-6 text-slate-400">
                {project.summary}
              </p>
            </section>

            <section
              aria-labelledby={`solution-${project.slug}`}
              className="mt-9"
            >
              <h3
                id={`solution-${project.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400"
              >
                Engineering Solution &amp; Architecture
              </h3>
              <ol className="mt-4 space-y-3">
                {project.approach.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 sm:p-5"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#F59E0B]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-6 text-slate-300">{step}</p>
                  </li>
                ))}
              </ol>
              {project.architecture && project.architecture.length > 0 && (
                <ul className="mt-3 space-y-3">
                  {project.architecture.map((node) => (
                    <li
                      key={node.serviceName}
                      className="rounded-xl border border-amber-500/10 bg-amber-500/[0.035] p-4 sm:p-5"
                    >
                      <p className="text-sm font-semibold text-white">
                        {node.serviceName}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#FBBF24]">
                        {node.tech}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-slate-400">
                        {node.role}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <aside className="min-w-0 space-y-8">
            <section aria-labelledby={`outcomes-${project.slug}`}>
              <h3
                id={`outcomes-${project.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]"
              >
                Delivered Outcomes &amp; Impact
              </h3>
              <div className="mt-4 space-y-3">
                {project.outcomes?.length ? (
                  project.outcomes.map((outcome) => (
                    <article
                      key={`${outcome.label}-${outcome.value}`}
                      className="rounded-xl border border-amber-500/20 bg-amber-500/[0.07] p-4"
                    >
                      <p className="text-2xl font-semibold tracking-tight text-[#FBBF24]">
                        {outcome.value}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-200">
                        {outcome.label}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-slate-400">
                        {outcome.businessImpact}
                      </p>
                    </article>
                  ))
                ) : (
                  project.results.map((result) => (
                    <article
                      key={result}
                      className="flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.07] p-4"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-[#F59E0B]"
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-5 text-slate-300">
                        {renderOutcome(result)}
                      </p>
                    </article>
                  ))
                )}
              </div>
            </section>

            <section aria-labelledby={`stack-${project.slug}`}>
              <h3
                id={`stack-${project.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400"
              >
                Tech Stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-amber-500/15 bg-amber-500/[0.06] px-3 py-1.5 text-xs font-medium text-amber-100"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </section>

            <section
              aria-label="Project role and timeline"
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
            >
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Role
                </p>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {project.role}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Timeline
                </p>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {project.period}
                </p>
              </div>
            </section>
          </aside>
        </div>
      </motion.aside>
    </>
  );
}

export default function BentoGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [activeEcosystem, setActiveEcosystem] =
    useState<EcosystemFilter>("all");

  const handleSelectFilter = useCallback((filter: ProjectFilterId) => {
    setActiveFilter(filter);
  }, []);

  const visibleProjects = portfolioData.projects.filter(
    (project) =>
      matchesEcosystem(project, activeEcosystem) &&
      matchesTechFilter(project, activeFilter),
  );
  const activeTechFilterLabel =
    projectFilters.find((filter) => filter.id === activeFilter)?.label ??
    "Show All";
  const activeEcosystemLabel =
    ecosystemFilters.find((filter) => filter.id === activeEcosystem)?.label ??
    "Show All";

  return (
    <>
      <motion.section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
      >
        <div className="mb-6 flex flex-col gap-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                Selected work
              </p>
              <h2
                id="selected-work-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl"
              >
                Outcomes built for real operations
              </h2>
            </div>
            <div className="flex items-center justify-between gap-4 md:justify-end">
              <p aria-live="polite" className="text-xs text-slate-500">
                {visibleProjects.length} of {portfolioData.projects.length} case
                studies
              </p>
              <CommandPalette
                activeFilter={activeFilter}
                onSelect={handleSelectFilter}
                onOpen={() => undefined}
              />
            </div>
          </div>

          <nav
            aria-label="Filter projects by ecosystem"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {ecosystemFilters.map((filter) => {
              const isActive = activeEcosystem === filter.id;

              return (
                <motion.button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveEcosystem(filter.id)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    isActive
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
                          : "border-amber-500/10 bg-[#18181B] text-slate-400 hover:border-amber-500/25 hover:text-white"
                  }`}
                      whileTap={{ scale: 0.95 }}
                >
                  {filter.label}
                </motion.button>
              );
            })}
          </nav>
        </div>

        <motion.div
          layout
          variants={sectionVariants}
          className="grid auto-rows-[minmax(190px,auto)] grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4"
        >
          <AnimatePresence initial={false}>
            {visibleProjects.map((project) => (
              <BentoCard
                key={project.slug}
                project={project}
                onOpen={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleProjects.length === 0 && (
          <p className="mt-8 rounded-2xl border border-amber-500/10 bg-[#18181B] p-8 text-center text-sm text-slate-400">
            No case studies match the selected filters: {activeEcosystemLabel}{" "}
            and{" "}
            {activeTechFilterLabel}.
          </p>
        )}
      </motion.section>

      <motion.section
        aria-labelledby="services-heading"
        className="mt-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
      >
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
            How I can help
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl"
          >
            Services designed around outcomes
          </h2>
        </div>
        <motion.div variants={sectionVariants} className="grid gap-4 md:grid-cols-2">
          {portfolioData.services.map((service: FreelanceService) => {
            const ServiceIcon = serviceIcons[service.icon] ?? Layers3;

            return (
              <InteractiveCard
                key={service.id}
                className="p-6 md:p-8"
              >
                <article>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-500/15 bg-amber-500/[0.08] text-[#F59E0B]">
                  <ServiceIcon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                  {service.tagline}
                </p>
                <ul className="mt-6 space-y-3">
                  {service.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex gap-3 text-sm text-slate-300"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-[#F59E0B]"
                        aria-hidden="true"
                      />
                      {deliverable}
                    </li>
                  ))}
                </ul>
                </article>
              </InteractiveCard>
            );
          })}
        </motion.div>
      </motion.section>

      <motion.section
        id="pricing-section"
        aria-labelledby="pricing-heading"
        className="mt-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
      >
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
            Clear starting points
          </p>
          <h2
            id="pricing-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl"
          >
            Engagements built to move you forward
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Choose a focused launch or a deeper platform build. We can shape the
            scope together around your goals.
          </p>
          <div
            role="group"
            aria-label="Choose pricing currency"
            className="mt-5 inline-flex rounded-xl border border-amber-500/15 bg-[#18181B] p-1"
          >
            {(["INR", "USD"] as const).map((option) => (
              <motion.button
                key={option}
                type="button"
                aria-pressed={currency === option}
                onClick={() => setCurrency(option)}
                whileTap={{ scale: 0.95 }}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  currency === option
                    ? "bg-amber-500 text-[#18181B]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </div>
        <motion.div variants={sectionVariants} className="grid gap-4 lg:grid-cols-2">
          {portfolioData.pricing.map((tier) => (
            <InteractiveCard
              key={tier.id}
              className="p-6 md:p-8"
            >
            <article className="flex h-full flex-col">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{tier.timeline}</p>
                </div>
                <p className="text-right text-2xl font-semibold tracking-tight text-[#FBBF24]">
                  {currency === "INR" ? tier.priceINR : tier.priceUSD}
                  <span className="ml-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {currency}
                  </span>
                </p>
              </div>
              <p className="mt-5 rounded-2xl border border-amber-500/10 bg-white/[0.025] p-4 text-sm leading-6 text-slate-300">
                <span className="font-semibold text-white">Best for: </span>
                {tier.bestFor}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm leading-6 text-slate-300"
                  >
                    <Check
                      size={16}
                      className="mt-1 shrink-0 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.a
                href={`mailto:${portfolioData.profile.channels.email}?subject=${encodeURIComponent(`Project inquiry: ${tier.name}`)}`}
                whileTap={{ scale: 0.95 }}
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#F59E0B] px-5 py-3 text-center text-sm font-semibold text-[#18181B] transition hover:bg-[#FBBF24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                {tier.ctaText}
              </motion.a>
            </article>
            </InteractiveCard>
          ))}
        </motion.div>
      </motion.section>

      <AnimatePresence initial={false} mode="wait">
        {selectedProject && (
          <ProjectDetails
            key={selectedProject.slug}
            project={selectedProject}
            setSelectedProject={setSelectedProject}
          />
        )}
      </AnimatePresence>
    </>
  );
}
