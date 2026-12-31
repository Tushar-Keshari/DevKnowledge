import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Posts", href: "/posts" },
  { label: "About", href: "/about" },
  { label: "Contact me", href: "/contact" },
];

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-300/90 bg-slate-50/95 shadow-sm shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#090e1a]/90 dark:shadow-none">
      <div className="relative mx-auto flex min-h-20 max-w-[1180px] items-center justify-between gap-4 px-5">
        <NavLink
          className="shrink-0 text-xl font-extrabold tracking-tight text-slate-950 no-underline dark:text-white"
          to="/"
          aria-label="Tushar - Go to home"
        >
          Tushar<span className="text-blue-500">.</span>
        </NavLink>

        <div className="ml-auto flex min-w-0 items-center gap-2">
          <nav
            className="hidden items-center gap-1 overflow-x-auto rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 md:flex dark:border-white/10 dark:bg-white/[0.06]"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold no-underline transition-colors sm:px-4 ${
                    isActive
                      ? "bg-white text-slate-950 shadow-sm dark:bg-blue-500 dark:text-white"
                      : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`
                }
                to={item.href}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-lg text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600 md:hidden dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav
            className="absolute left-5 right-5 top-[calc(100%-0.25rem)] grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl md:hidden dark:border-white/10 dark:bg-[#111827]"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold no-underline transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                  }`
                }
                to={item.href}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export default Navbar;