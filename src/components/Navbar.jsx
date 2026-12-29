import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Posts", href: "/posts" },
  { label: "About", href: "/about" },
  { label: "Contact me", href: "/contact" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#090e1a]/90">
      <div className="mx-auto flex min-h-20 max-w-[1180px] items-center justify-between gap-6 px-5">
        <NavLink
          className="shrink-0 text-xl font-extrabold tracking-tight text-slate-950 no-underline dark:text-white"
          to="/"
          aria-label="Tushar - Go to home"
        >
          Tushar<span className="text-blue-500">.</span>
        </NavLink>

        <nav
          className="flex items-center gap-1 overflow-x-auto rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 dark:border-white/10 dark:bg-white/[0.06]"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.label}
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
      </div>
    </header>
  );
}

export default Navbar;