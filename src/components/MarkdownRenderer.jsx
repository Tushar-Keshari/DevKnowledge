import { useState } from "react";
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
            src={src}
            alt={alt}
            className="my-6 h-auto max-w-full rounded-lg border border-slate-200 bg-white object-contain dark:border-white/10"
            loading="lazy"
          />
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
  const { before, implementations, after } = splitImplementations(content);

  return (
    <div className="max-w-none text-[17px] leading-[1.78] text-slate-600 dark:text-slate-300">
      {before && <MarkdownElements content={before} />}
      {implementations.length > 0 && <ImplementationTabs implementations={implementations} />}
      {after && <MarkdownElements content={after} />}
    </div>
  );
}

export default MarkdownRenderer;
