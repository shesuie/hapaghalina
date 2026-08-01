import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/dishes', label: 'Dishes' },
  { to: '/stories', label: 'Stories' },
  { to: '/about', label: 'Highlights' },
  { to: '/visit', label: 'Visit' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive ? 'text-mango-400' : 'text-stone-soft/90 hover:text-mango-400'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-leaf-900/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" className="h-10 w-auto brightness-110" />
          <div>
            <p className="font-display text-xl text-stone-soft leading-none">Hapag Halina</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-mango-400/80 mt-0.5">
              Filipino Food Blog
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="md:hidden text-stone-soft text-2xl p-2"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 px-5 py-4 flex flex-col gap-4 bg-leaf-900">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
