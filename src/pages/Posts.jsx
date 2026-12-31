import { Link } from "react-router-dom";
import { posts } from "../posts";

function Posts() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-5 py-16 dark:bg-[#090e1a] md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-500">
          Blog
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white md:text-6xl">
          Latest posts
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
          Practical notes on algorithms, data structures, and programming concepts.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              className="group rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
              to={`/posts/${post.slug}`}
            >
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-blue-500">
                {post.category}
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-950 dark:text-white">
                {post.title}
              </h2>
              {post.description && (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {post.description}
                </p>
              )}
              {post.published && (
                <time className="mt-2 block text-xs text-slate-400" dateTime={post.published}>
                  {new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${post.published}T00:00:00`))}
                </time>
              )}
              <span className="mt-3 flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-200">
                Read article
                <span className="text-xl text-blue-500 transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Posts;
