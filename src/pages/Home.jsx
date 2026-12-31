import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { posts } from "../posts";

function formatPublishDate(date) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

const headlinePhrases = [
  "and sharing.",
  "and improving.",
  "and growing.",
];

function Home() {
  const latestPosts = posts.slice(0, 6);
  const [activePhrase, setActivePhrase] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = headlinePhrases[activePhrase];
    const timer = window.setTimeout(() => {
      if (!deleting && visibleText === phrase) {
        window.setTimeout(() => setDeleting(true), 1200);
        return;
      }

      if (deleting && visibleText === "") {
        setDeleting(false);
        setActivePhrase((current) => (current + 1) % headlinePhrases.length);
        return;
      }

      setVisibleText(
        deleting
          ? phrase.slice(0, visibleText.length - 1)
          : phrase.slice(0, visibleText.length + 1),
      );
    }, deleting ? 55 : 85);

    return () => window.clearTimeout(timer);
  }, [activePhrase, deleting, visibleText]);

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 text-slate-700 dark:bg-[#090e1a] dark:text-slate-300">
      <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 py-16 md:min-h-[620px] md:grid-cols-[1fr_0.78fr] md:py-24">
        <div>
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500">
            Welcome to my portfolio
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 dark:text-white md:text-7xl">
            Learning, building,
            <span
              className="block min-h-[1.05em] text-blue-500"
              aria-label={headlinePhrases[activePhrase]}
            >
              {visibleText && visibleText.startsWith("Learning, building,")
                ? visibleText.slice("Learning, building,".length).trimStart()
                : visibleText}
              <span className="ml-1 inline-block h-[0.82em] w-[3px] animate-pulse align-[-0.05em] bg-blue-500" aria-hidden="true" />
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            I&apos;m Tushar Keshari, an Electronics Engineering graduate exploring
            software, algorithms, and practical technology.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white no-underline shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500"
              to="/posts"
            >
              Read my posts
            </Link>
            <Link
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 no-underline transition hover:border-blue-400 hover:text-blue-600 dark:border-white/15 dark:text-slate-200"
              to="/about"
            >
              About me
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]">
          <div className="absolute -left-5 top-10 h-28 w-28 rounded-full bg-blue-500/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-white/[0.04]">
            <img
              className="aspect-[4/5] w-full rounded-[1.45rem] object-cover object-center"
              src="/images/tushar-profile.jpg"
              alt="Tushar Keshari"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white/70 px-5 py-10 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-500">Latest blogs</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Recently published
              </h2>
            </div>
            <Link className="shrink-0 text-sm font-bold text-blue-600 no-underline hover:text-blue-500" to="/posts">
              View all →
            </Link>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                className="group flex min-h-24 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 no-underline shadow-sm transition hover:border-blue-300 hover:bg-blue-50/40 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/[0.07]"
                to={`/posts/${post.slug}`}
              >
                <div className="min-w-0">
                  <span className="block truncate text-xs font-bold uppercase tracking-wider text-blue-500">
                    {post.category}
                  </span>
                  <h3 className="mt-1 line-clamp-2 text-[15px] font-bold leading-5 text-slate-950 dark:text-white">
                    {post.title}
                  </h3>
                  {post.published && (
                    <time className="mt-1 block text-xs text-slate-400" dateTime={post.published}>
                      {formatPublishDate(post.published)}
                    </time>
                  )}
                </div>
                <span className="text-lg text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-500">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;