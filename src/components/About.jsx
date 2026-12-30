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
              className="rounded-full px-5 py-3 text-sm font-bold text-white no-underline shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500"
              href="https://www.linkedin.com/in/tushar-keshari-6abb73222/"
              target="_blank"
              rel="noreferrer"
            >
              View my LinkedIn
            </a>
            <a
              className="rounded-full px-5 py-3 text-sm font-bold text-white no-underline shadow-lg shadow-blue-600/20 
              transition hover:-translate-y-0.5 "
              href="https://github.com/Tushar-Keshari"
              target="_blank"
              rel="noreferrer"
            >
              View my GitHub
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
              src={`${import.meta.env.BASE_URL}images/tushar-profile.jpg`}
              alt="Tushar standing outside the Department of Electronics Engineering"
            />
          </div>
          <img
            className="absolute bottom-0 -right-2 aspect-16/10 w-[58%] rounded-2xl border-4 border-white object-cover shadow-xl dark:border-[#090e1a] sm:right-[-18px]"
            src={`${import.meta.env.BASE_URL}images/graduation.jpg`}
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
