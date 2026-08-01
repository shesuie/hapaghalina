import React from 'react';
import { Link } from 'react-router-dom';
import { restaurant } from '../data';

function About() {
  const highlights = [
    restaurant.highlight_one,
    restaurant.highlight_two,
    restaurant.highlight_three,
  ];

  return (
    <div>
      <div className="relative h-[40vh] min-h-[260px] overflow-hidden">
        <img src={restaurant.image_url} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-leaf-900/55" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 pb-10 text-stone-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-mango-400 mb-2">Our Identity</p>
            <h1 className="font-display text-4xl md:text-6xl">Restaurant Highlights</h1>
          </div>
        </div>
      </div>

      <div className="section-pad max-w-6xl mx-auto grid lg:grid-cols-2 gap-14">
        <div>
          <h2 className="font-display text-3xl text-leaf-800 mb-5">{restaurant.name}</h2>
          <p className="text-mango-600 font-medium mb-6">{restaurant.tagline}</p>
          <p className="text-leaf-700/85 leading-relaxed text-lg whitespace-pre-line">
            {restaurant.story}
          </p>
          <Link to="/visit" className="btn-primary mt-10 inline-flex">
            Plan a visit
          </Link>
        </div>

        <div>
          <h3 className="font-display text-2xl text-leaf-800 mb-6">What we stand for</h3>
          <ul className="space-y-6">
            {highlights.map((item, index) => (
              <li key={item} className="flex gap-5">
                <span className="font-display text-3xl text-mango-500 leading-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-lg text-leaf-800 leading-relaxed pt-1">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
