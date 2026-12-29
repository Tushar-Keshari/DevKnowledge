import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-5 py-16 dark:bg-[#090e1a] md:py-24">
      <section className="mx-auto max-w-[780px]">
        <div className="mb-9">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-500">
            Contact me
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white md:text-6xl">
            Let&apos;s start a conversation.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Share a few details about your project, opportunity, or question,
            or book a meeting directly.
          </p>
          <a
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white no-underline shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500"
            href="https://topmate.io/keshari10"
            target="_blank"
            rel="noreferrer"
          >
            Book or schedule a meet
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-white/[0.04] sm:p-8 md:p-10">
          {submitted ? (
            <div
              className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-6 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
              role="status"
            >
              <h2 className="text-xl font-bold">Thank you for reaching out.</h2>
              <p className="mt-2 text-sm leading-6">
                Your message has been received. I&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                className="mt-5 rounded-full border border-emerald-300 px-4 py-2 text-sm font-bold transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:hover:bg-emerald-500/10"
                onClick={() => setSubmitted(false)}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                  Full name
                  <input
                    className="h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090e1a] dark:text-white"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                  Email address
                  <input
                    className="h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090e1a] dark:text-white"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                Phone number <span className="text-slate-400">(optional)</span>
                <input
                  className="h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090e1a] dark:text-white"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                Subject
                <input
                  className="h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090e1a] dark:text-white"
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                Message
                <textarea
                  className="min-h-36 resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#090e1a] dark:text-white"
                  name="message"
                  placeholder="Write your message here..."
                  required
                />
              </label>

              <button
                type="submit"
                className="mt-1 h-12 rounded-full bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default Contact;
