function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600
     dark:border-white/10 dark:bg-[#090e1a] dark:text-slate-400">
      <div className="mx-auto max-w-295 px-5 py-8 *:flex *:items-center *:justify-center *:gap-6">
          <p>Copyright {currentYear} Tushar Keshari. All rights reserved.</p>
          <a
            className="font-semibold no-underline transition hover:text-blue-500"
            href="https://www.linkedin.com/in/tushar-keshari-6abb73222/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
      </div>
    </footer>
  );
}

export default Footer;
