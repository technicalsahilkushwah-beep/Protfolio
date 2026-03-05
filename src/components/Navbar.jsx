import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { navLinks } from '../data/portfolioData';

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `transition hover:text-blue-400 ${isActive ? 'text-blue-400' : 'text-slate-200'}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-lg font-semibold tracking-wide text-white" onClick={() => setOpen(false)}>
          Sharad<span className="text-blue-400">.dev</span>
        </NavLink>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="text-xl">{open ? 'x' : '='}</span>
        </button>

        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink className={linkClass} to={link.to}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-black/95 px-4 py-4 md:hidden">
          <ul className="space-y-4 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink className={linkClass} to={link.to} onClick={() => setOpen(false)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
