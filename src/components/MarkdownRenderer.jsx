import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github-dark.css";

const rendererPlugins = [remarkGfm, remarkMath];
const rehypePlugins = [rehypeHighlight, rehypeKatex];
const implementationMarker = "<!-- implementation-tabs -->";

const animationLessons = {
  cap: {
    title: "CAP trade-off during a partition",
    steps: [
      ["Partition", "A network link separates the replicas", "blue"],
      ["Consistency", "Reject writes or route reads to the majority", "amber"],
      ["Availability", "Serve limited results from the reachable side", "violet"],
      ["Recovery", "Reconcile and restore a single correct state", "emerald"],
    ],
  },
  raft: {
    title: "Raft consensus round",
    steps: [
      ["Follower", "A replica waits for a valid leader heartbeat", "blue"],
      ["Candidate", "The follower starts an election", "amber"],
      ["Leader", "A majority grants the node leadership", "violet"],
      ["Replicate", "Entries reach replicas and are committed", "emerald"],
    ],
  },
  mvcc: {
    title: "MVCC snapshot isolation",
    steps: [
      ["Snapshot", "Reader sees committed versions only", "blue"],
      ["Update", "Writer creates a new row version", "amber"],
      ["Isolation", "Old transactions keep reading the old version", "violet"],
      ["Cleanup", "Vacuum removes versions no reader needs", "emerald"],
    ],
  },
  saga: {
    title: "Saga with compensating action",
    steps: [
      ["Reserve", "Inventory reservation succeeds", "blue"],
      ["Payment", "Payment service rejects the charge", "rose"],
      ["Detect", "The orchestrator records the failure", "amber"],
      ["Compensate", "The inventory reservation is reversed", "emerald"],
    ],
  },
  cqrs: {
    title: "CQRS command and query flow",
    steps: [
      ["Command", "A client submits an intent", "blue"],
      ["Write model", "The domain validates and stores changes", "amber"],
      ["Event", "A projection update is published", "violet"],
      ["Read model", "Queries use the optimized view", "emerald"],
    ],
  },
  "vector-clock": {
    title: "Vector clock conflict detection",
    steps: [
      ["A writes", "A updates data and increments [A]", "blue"],
      ["B writes", "B updates independently and increments [B]", "amber"],
      ["Merge", "The replica combines both histories", "violet"],
      ["Conflict", "Concurrent vectors reveal competing versions", "rose"],
    ],
  },
};

const animationColors = {
  blue: "border-blue-400 bg-blue-500/15 text-blue-700 dark:text-blue-300",
  amber: "border-amber-400 bg-amber-500/15 text-amber-700 dark:text-amber-300",
  violet: "border-violet-400 bg-violet-500/15 text-violet-700 dark:text-violet-300",
  emerald: "border-emerald-400 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  rose: "border-rose-400 bg-rose-500/15 text-rose-700 dark:text-rose-300",
};

function AnimatedConcept({ lessonKey }) {
  const lesson = animationLessons[lessonKey];
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !lesson) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % lesson.steps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [lesson, paused]);

  if (!lesson) return null;

  return (
    <div className="my-7 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-xl dark:border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <h3 className="text-sm font-bold tracking-wide text-white">{lesson.title}</h3>
        <button
          type="button"
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-300 transition hover:border-blue-400 hover:text-white"
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {lesson.steps.map(([label, description, color], index) => (
          <button
            key={label}
            type="button"
            aria-current={activeStep === index ? "step" : undefined}
            onClick={() => setActiveStep(index)}
            className={`min-h-32 rounded-xl border p-4 text-left transition-all duration-500 ${
              activeStep === index
                ? `${animationColors[color]} scale-[1.03] shadow-lg`
                : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-white/25"
            }`}
          >
            <span className="mb-3 block text-xs font-black uppercase tracking-widest opacity-70">
              {String(index + 1).padStart(2, "0")}
            </span>
            <strong className="block text-base text-inherit">{label}</strong>
            <span className="mt-2 block text-sm leading-6 text-inherit opacity-80">{description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function headingText(children) {
  return String(children).replace(/\s+/g, " ").trim();
}

function headingId(children) {
  return headingText(children)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function MarkdownElements({ content }) {
  return (
    <ReactMarkdown
      remarkPlugins={rendererPlugins}
      rehypePlugins={rehypePlugins}
      components={{
        h2: ({ children }) => (
          <h2 id={headingId(children)} className="mb-4 mt-11 scroll-mt-24 text-[27px] font-bold tracking-tight text-slate-950 first:mt-0 dark:text-white">
            {children}
          </h2>
        ),
        p: ({ children }) => (
          <p className="mb-5 leading-7 text-slate-600 dark:text-slate-300">{children}</p>
        ),
        strong: ({ children }) => (
          <strong className="font-bold text-slate-900 dark:text-slate-100">{children}</strong>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-6 rounded-lg border border-blue-200 border-l-[3px] border-l-blue-500 bg-blue-50 px-5 py-4 text-slate-700 dark:border-blue-500/20 dark:border-l-blue-400 dark:bg-blue-500/10 dark:text-slate-200">
            {children}
          </blockquote>
        ),
        ul: ({ children }) => (
          <ul className="mb-5 list-disc pl-6 marker:text-blue-500">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-5 list-decimal pl-6 marker:text-blue-500">{children}</ol>
        ),
        li: ({ children }) => <li className="mb-2 pl-1">{children}</li>,
        img: ({ src, alt }) => (
          <img
            src={src?.startsWith("images/")
              ? `/images/system-design/${src.replace(/^images\//, "")}`
              : src}
            alt={alt}
            className="my-6 h-auto max-w-full rounded-lg border border-slate-200 bg-white object-contain dark:border-white/10"
            loading="lazy"
          />
        ),
        a: ({ href, children }) => (
          <a
            href={href?.startsWith("animations/")
              ? `/animations/system-design/${href.replace(/^animations\//, "")}`
              : href}
          >
            {children}
          </a>
        ),
        table: ({ children }) => (
          <div className="my-6 overflow-x-auto rounded-lg border border-slate-200 dark:border-white/10">
            <table className="w-full border-collapse text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th className="border-b border-slate-200 bg-slate-100 px-4 py-3 text-left font-bold text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border-b border-slate-200 px-4 py-3 text-left last:border-b-0 dark:border-white/10">
            {children}
          </td>
        ),
        pre: ({ children }) => (
          <pre className="my-6 overflow-x-auto rounded-lg border border-slate-700 bg-[#0d1117] shadow-lg">{children}</pre>
        ),
        code: ({ className, children }) => (
          className
            ? <code className={`${className} block p-5 font-mono text-sm leading-6 text-slate-100`}>{children}</code>
            : <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-900 dark:bg-white/10 dark:text-slate-100">{children}</code>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

function ImplementationTabs({ implementations }) {
  const [activeLanguage, setActiveLanguage] = useState(implementations[0].language);
  const activeImplementation =
    implementations.find((implementation) => implementation.language === activeLanguage) ??
    implementations[0];

  return (
    <div className="my-5 flex h-[340px] flex-col overflow-hidden rounded-lg border border-slate-700 bg-[#0d1117] shadow-lg">
      <div className="flex shrink-0 gap-1 border-b border-slate-700 bg-[#161b22] p-1.5" role="tablist" aria-label="Implementation language">
        {implementations.map(({ language, label }) => (
          <button
            key={language}
            type="button"
            role="tab"
            aria-selected={activeLanguage === language}
            className={`rounded-md px-3.5 py-1.5 text-sm font-bold transition ${
              activeLanguage === language
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-slate-100"
            }`}
            onClick={() => setActiveLanguage(language)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-auto" role="tabpanel" key={activeImplementation.language}>
        <ReactMarkdown
          remarkPlugins={rendererPlugins}
          rehypePlugins={rehypePlugins}
          components={{
            pre: ({ children }) => <pre className="m-0 w-max min-w-full">{children}</pre>,
            code: ({ className, children }) => (
              <code className={`${className || ""} block w-max min-w-full whitespace-pre p-5 font-mono text-sm leading-6 text-slate-100`}>{children}</code>
            ),
          }}
        >
          {`\`\`\`${activeImplementation.language}\n${activeImplementation.code}\n\`\`\``}
        </ReactMarkdown>
      </div>
    </div>
  );
}

function splitImplementations(content) {
  const markerIndex = content.indexOf(implementationMarker);
  if (markerIndex === -1) return { before: content, implementations: [], after: "" };

  const tabContent = content.slice(markerIndex + implementationMarker.length);
  const codeBlockPattern = /```(java|python|cpp)\r?\n([\s\S]*?)```/g;
  const implementations = [];
  let match;

  while ((match = codeBlockPattern.exec(tabContent)) !== null) {
    implementations.push({
      language: match[1],
      label: match[1] === "java" ? "Java" : match[1] === "python" ? "Python" : "C++",
      code: match[2].trim(),
    });
  }

  return {
    before: content.slice(0, markerIndex),
    implementations,
    after: tabContent.replace(codeBlockPattern, "").trim(),
  };
}

function MarkdownRenderer({ content }) {
  const segments = [];
  let lastIndex = 0;
  const animationMatches = [...content.matchAll(/<!--\s*animation:([a-z-]+)\s*-->/g)];

  for (const match of animationMatches) {
    segments.push({ type: "markdown", content: content.slice(lastIndex, match.index) });
    segments.push({ type: "animation", lessonKey: match[1] });
    lastIndex = match.index + match[0].length;
  }
  segments.push({ type: "markdown", content: content.slice(lastIndex) });

  return (
    <div className="max-w-none text-[17px] leading-[1.78] text-slate-600 dark:text-slate-300">
      {segments.map((segment, index) => {
        if (segment.type === "animation") {
          return <AnimatedConcept key={`animation-${segment.lessonKey}-${index}`} lessonKey={segment.lessonKey} />;
        }

        const { before, implementations, after } = splitImplementations(segment.content);
        return (
          <div key={`markdown-${index}`}>
            {before && <MarkdownElements content={before} />}
            {implementations.length > 0 && <ImplementationTabs implementations={implementations} />}
            {after && <MarkdownElements content={after} />}
          </div>
        );
      })}
    </div>
  );
}

export default MarkdownRenderer;
