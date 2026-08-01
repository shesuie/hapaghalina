import React from 'react';
import { Link } from 'react-router-dom';

function Footer({ restaurant }) {
  return (
    <footer className="bg-leaf-900 text-stone-soft mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/logo.png" alt="" className="h-11 w-auto brightness-110" />
            <p className="font-display text-2xl">Hapag Halina</p>
          </div>
          <p className="text-stone-soft/75 leading-relaxed max-w-sm">
            {restaurant?.tagline ||
              'A Filipino food blog and table — authentic dishes, kitchen stories, and restaurant culture.'}
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-mango-400 mb-4">Explore</h3>
          <ul className="space-y-2 text-stone-soft/80">
            <li>
              <Link to="/dishes" className="hover:text-mango-400 transition-colors">
                Featured Dishes
              </Link>
            </li>
            <li>
              <Link to="/stories" className="hover:text-mango-400 transition-colors">
                Food Stories
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-mango-400 transition-colors">
                Restaurant Highlights
              </Link>
            </li>
            <li>
              <Link to="/visit" className="hover:text-mango-400 transition-colors">
                Visit Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-mango-400 mb-4">Visit</h3>
          <div className="space-y-2 text-stone-soft/80 text-sm leading-relaxed">
            <p>
              {restaurant?.address}
              <br />
              {restaurant?.city}
            </p>
            <p>{restaurant?.phone}</p>
            <p>{restaurant?.email}</p>
            <p className="pt-2">
              {restaurant?.hours_weekday}
              <br />
              {restaurant?.hours_weekend}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-stone-soft/50">
        © {new Date().getFullYear()} Hapag Halina. Crafted in the Philippines.
      </div>
    </footer>
  );
}

export default Footer;
