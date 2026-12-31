function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600
     dark:border-white/10 dark:bg-[#090e1a] dark:text-slate-400">
      <div className="mx-auto flex max-w-295 flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <p>Copyright {currentYear} Tushar Keshari. All rights reserved.</p>
          <div className="flex items-center gap-5">
          <a
            className="grid size-9 place-items-center rounded-full border border-slate-200 text-slate-600 no-underline transition hover:border-[#0A66C2] hover:text-[#0A66C2] dark:border-white/10 dark:text-slate-300"
            href="https://www.linkedin.com/in/tushar-keshari-6abb73222/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
            </svg>
          </a>
          <a
            className="grid size-9 place-items-center rounded-full border border-slate-200 text-slate-600 no-underline transition hover:border-pink-500 hover:text-pink-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-[#E1306C]"
            href="https://www.instagram.com/lifeinthirdstate?utm_source=qr&gwpx=MWE4N2F5cTY0MWwzOQ%3D%3D"
            target="_blank"
            rel="noreferrer"
            aria-label="Life in Third State on Instagram"
            title="Instagram"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          </div>
      </div>
    </footer>
  );
}

export default Footer;
