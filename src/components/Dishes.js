import React from 'react';
import { dishes } from '../data';
import DishCard from './DishCard';

function Dishes() {
  const categories = [...new Set(dishes.map((d) => d.category))];

  return (
    <div className="section-pad max-w-6xl mx-auto">
      <p className="text-xs uppercase tracking-[0.2em] text-mango-600 mb-2">Menu Stories</p>
      <h1 className="font-display text-4xl md:text-6xl text-leaf-800 mb-4">Featured Dishes</h1>
      <p className="text-leaf-700/75 text-lg max-w-2xl mb-14 leading-relaxed">
        Explore authentic Filipino plates from our kitchen — each with its story, region, and price.
      </p>

      {categories.map((category) => (
        <section key={category} className="mb-16">
          <h2 className="font-display text-2xl text-leaf-800 border-b border-leaf-800/15 pb-3 mb-8">
            {category}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {dishes
              .filter((d) => d.category === category)
              .map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Dishes;
