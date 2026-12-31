function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-white py-16 dark:border-white/10 dark:bg-[#090e1a] md:py-24"
    >
      <div className="mx-auto grid max-w-295 items-center gap-12 px-5 lg:grid-cols-[1fr_0.82fr]">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-500">
            About me
          </p>
          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white md:text-6xl">
            Hi, I&apos;m Tushar.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            I&apos;m a Software Development Engineer-1 with 1.5+ years of experience
            building backend systems at Mastercard. I&apos;m an Electronics and
            Communication Engineering graduate from Sardar Vallabhbhai National
            Institute of Technology, Surat, and I enjoy solving problems where
            engineering fundamentals meet practical software innovation.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-[#0A66C2] hover:text-[#0A66C2] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
              href="https://www.linkedin.com/in/tushar-keshari-6abb73222/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
              </svg>
            </a>
            <a
              className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-black hover:text-black dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
              href="https://github.com/Tushar-Keshari"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                <path d="M12 .7A11.3 11.3 0 0 0 8.43 22.72c.57.1.78-.24.78-.54v-2.1c-3.17.69-3.84-1.35-3.84-1.35-.52-1.31-1.27-1.66-1.27-1.66-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.52-2.53-.29-5.19-1.27-5.19-5.64 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.14 1.17A10.9 10.9 0 0 1 12 6.04c.97 0 1.93.13 2.84.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.39-2.67 5.34-5.21 5.63.41.35.77 1.04.77 2.1v3.1c0 .3.21.65.79.54A11.3 11.3 0 0 0 12 .7z" />
              </svg>
            </a>
            <a
              className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-pink-500 hover:text-pink-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-[#E1306C]"
              href="https://www.instagram.com/lifeinthirdstate?utm_source=qr&gwpx=MWE4N2F5cTY0MWwzOQ%3D%3D"
              target="_blank"
              rel="noreferrer"
              aria-label="Life in Third State on Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 dark:border-white/10 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Education
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                ECE, Minor in CS
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Institute
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                SVNIT Surat
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Convocation
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                21st Convocation
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
              Technology stack
            </p>
            <div className="flex flex-wrap gap-2">
              {["Java", "Spring Boot", "Microservices", "REST APIs", "Docker", "Oracle", "PostgreSQL", "React Native", "LLM", "RAG", "Vector Databases"].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600 dark:border-white/10 dark:bg-white/4 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-130 pb-10 pl-5 sm:pl-10">
          <div className="absolute inset-y-8 left-0 w-20 rounded-3xl bg-blue-500/10 sm:w-28" />
          <div className="relative overflow-hidden rounded-4xl border border-white/70 bg-slate-100 shadow-2xl shadow-slate-900/15 dark:border-white/10 dark:bg-white/5">
            <img
              className="aspect-4/5 w-full object-cover object-center"
              src="/images/tushar-profile.jpg"
              alt="Tushar standing outside the Department of Electronics Engineering"
            />
          </div>
          <img
            className="absolute bottom-0 -right-2 aspect-16/10 w-[58%] rounded-2xl border-4 border-white object-cover shadow-xl dark:border-[#090e1a] sm:right-[-18px]"
            src="/images/graduation.jpg"
            alt="Tushar at the 21st convocation ceremony"
          />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-295 px-5">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-500">
              My journey
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              A timeline of growth
            </h2>
          </div>
        </div>

        <ol className="relative grid gap-0 md:grid-cols-3">
          <li className="relative border-l border-slate-200 pb-10 pl-7 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-8 md:pt-7 dark:border-white/10">
            <span className="absolute -left-1.75 top-0 size-3.5 rounded-full border-[3px] border-white bg-blue-500 shadow-sm md:left-0 md:top-[-7px] dark:border-[#090e1a]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-500">
              Present
            </p>
            <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">
              Software Development Engineer - 1
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Building backend systems at Mastercard with Java, Spring Boot,
              microservices, Docker, Oracle, REST APIs, and scalable system design.
            </p>
          </li>

          <li className="relative border-l border-slate-200 pb-10 pl-7 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-8 md:pt-7 dark:border-white/10">
            <span className="absolute -left-1.75 top-0 size-3.5 rounded-full border-[3px] border-white bg-slate-400 shadow-sm md:left-0 md:top-[-7px] dark:border-[#090e1a]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
              2025
            </p>
            <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">
              Web Development Intern
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Completed Web Development Internship at Atlas Software Technologies with proficiency in HTML, CSS, JavaScript, and React.
            </p>
          </li>

          <li className="relative border-l border-slate-200 pl-7 md:border-l-0 md:border-t md:pl-0 md:pr-8 md:pt-7 dark:border-white/10">
            <span className="absolute -left-1.75 top-0 size-3.5 rounded-full border-[3px] border-white bg-slate-400 shadow-sm md:left-0 md:top-[-7px] dark:border-[#090e1a]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
              Education
            </p>
            <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">
              SVNIT Surat
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              B.Tech. in Electronics and Communication Engineering with a Minor
              in Computer Science, CGPA 8.45/10, and strong foundations in DSA,
              databases, operating systems, and computer networks.
            </p>
          </li>
        </ol>
      </div>

      <div
        id="contact"
        className="mx-auto mt-12 max-w-295 scroll-mt-28 px-5"
      >
        <a
          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-5 text-slate-900 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-white/10 dark:bg-[#111827] dark:text-white dark:hover:border-blue-500/50"
          href="https://www.linkedin.com/in/tushar-keshari-6abb73222/"
          target="_blank"
          rel="noreferrer"
        >
          <span>
            <small className="block text-xs font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
              Let&apos;s connect
            </small>
            <strong className="mt-1.5 block text-lg text-slate-950 dark:text-white">
              Find me on LinkedIn
            </strong>
          </span>
          <span className="text-2xl text-blue-500" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default About;
