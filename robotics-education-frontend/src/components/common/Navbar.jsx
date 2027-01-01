import { useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../../config/siteConfig";

const links = [
  ["Programs", "/programs"],
  ["Curriculum", "/curriculum"],
  ["Projects", "/projects"],
  ["About", "/about"],
];

export default function Navbar({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="fixed top-0 z-50 w-full border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl">
      <div className="container-shell h-20 flex items-center justify-between">
        <Link
          to="/"
          aria-label={`${siteConfig.name} home`}
          className="flex h-full w-40 items-center"
          onClick={() => setOpen(false)}
        >
          <img
            src={theme === "dark" ? siteConfig.logoDark : siteConfig.logo}
            alt=""
            className="block h-16 w-auto max-w-[160px] object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map(([label, href]) => (
            <Link key={href} to={href} className="nav-link">{label}</Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onThemeChange}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition hover:bg-zinc-100"
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
              </svg>
            )}
          </button>
          <Link to="/portal/login" className="rounded-full border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100">
            Log in
          </Link>
          <Link to="/demo-request" className="btn-primary">{siteConfig.primaryCta}</Link>
        </div>

        <button
          className="lg:hidden rounded-xl border border-zinc-200 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span className="block h-0.5 w-5 bg-black mb-1.5" />
          <span className="block h-0.5 w-5 bg-black mb-1.5" />
          <span className="block h-0.5 w-5 bg-black" />
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-zinc-200 bg-white px-6 py-5 space-y-3">
          {links.map(([label, href]) => (
            <Link key={href} to={href} onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 font-medium hover:bg-zinc-100">
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={onThemeChange}
            aria-label={`Switch to ${nextTheme} mode`}
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-medium transition hover:bg-zinc-100"
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
              </svg>
            )}
            Switch to {nextTheme} mode
          </button>
          <Link to="/portal/login" onClick={() => setOpen(false)} className="block rounded-xl border border-zinc-300 px-4 py-3 text-center font-semibold text-zinc-800 transition hover:bg-zinc-100">
            Log in
          </Link>
          <Link to="/demo-request" onClick={() => setOpen(false)} className="btn-primary block text-center">
            {siteConfig.primaryCta}
          </Link>
        </nav>
      )}
    </header>
  );
}