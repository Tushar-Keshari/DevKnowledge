import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 text-slate-700 dark:bg-[#090e1a] dark:text-slate-300">
      <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 py-16 md:min-h-[620px] md:grid-cols-[1fr_0.78fr] md:py-24">
        <div>
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500">
            Welcome to my portfolio
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 dark:text-white md:text-7xl">
            Learning, building,
            <span className="block text-blue-500">and sharing.</span>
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
              src={`${import.meta.env.BASE_URL}images/tushar-profile.jpg`}
              alt="Tushar Keshari"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;