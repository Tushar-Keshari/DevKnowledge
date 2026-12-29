import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import MarkdownRenderer from "../components/MarkdownRenderer";
import { getPostBySlug } from "../posts";

function Article() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  useEffect(() => {
    const theme = localStorage.getItem("theme") || "dark";
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, []);

  if (!post) {
    return <Navigate to="/posts" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 transition-colors duration-300 dark:bg-[#090e1a] dark:text-slate-300">
      <main className="mx-auto max-w-[1180px] px-5 pb-24 pt-7">
        <div className="mb-9 flex items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
          <Link className="no-underline hover:text-blue-500" to="/">Home</Link>
          <span>/</span>
          <Link className="no-underline hover:text-blue-500" to="/posts">Posts</Link>
          <span>/</span>
          <span>{post.title}</span>
        </div>

        <section className="mb-12 border-b border-slate-200 pb-8 dark:border-white/10 lg:ml-[245px]">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-500">{post.category}</p>
          <h1 className="mb-4 text-5xl font-bold leading-[1.02] tracking-tight text-slate-950 dark:text-white md:text-[58px]">{post.title}</h1>
          <p className="mb-6 max-w-2xl text-lg leading-8 text-slate-500 dark:text-slate-400">
            {post.description}
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
            <span className="grid size-9 place-items-center rounded-full bg-blue-50 text-[11px] font-extrabold text-blue-600 dark:bg-blue-500/15">DK</span>
            <span className="flex flex-col">
              <strong>{post.author}</strong>
              {post.updated && <small className="text-slate-400">{post.updated}</small>}
            </span>
          </div>
        </section>

        <div className="grid items-start gap-8 lg:grid-cols-[215px_minmax(0,820px)]">
          <aside className="hidden lg:block" aria-label="On this page">
            <div className="sticky top-24 flex flex-col border-l border-slate-200 pl-4 dark:border-white/10">
              <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-slate-500">Contents</h2>
              {post.contents.map(([label, href], index) => (
                <a
                  key={href}
                  className={`py-1 pl-2 text-[13px] no-underline hover:text-blue-500 dark:text-slate-400 ${
                    index === 0
                      ? "-ml-[17px] border-l-2 border-blue-500 font-bold text-blue-500"
                      : "text-slate-500"
                  }`}
                  href={href}
                >
                  {label}
                </a>
              ))}
            </div>
          </aside>

          <article className="min-w-0">
            <MarkdownRenderer content={post.content} />
          </article>
        </div>
      </main>
    </div>
  );
}

export default Article;
