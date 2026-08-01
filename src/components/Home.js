import React from 'react';
import { Link } from 'react-router-dom';
import { restaurant, featuredDishes, storiesByDate } from '../data';
import DishCard from './DishCard';
import StoryCard from './StoryCard';

function Home() {
  const dishes = featuredDishes.slice(0, 4);
  const stories = storiesByDate.slice(0, 3);

  return (
    <div>
      <section className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden text-stone-soft">
        <img
          src="/hero-image.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf-900 via-leaf-900/70 to-leaf-900/35" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pb-24 md:pb-0 pt-28">
          <p className="animate-fade-up text-mango-400 text-sm uppercase tracking-[0.28em] mb-4">
            Manila · Food Blog & Table
          </p>
          <h1 className="animate-fade-up-delay font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] max-w-3xl">
            Hapag Halina
          </h1>
          <p className="animate-fade-up-late mt-6 text-lg md:text-xl text-stone-soft/90 max-w-xl leading-relaxed">
            {restaurant.tagline}
          </p>
          <div className="animate-fade-up-late mt-10 flex flex-wrap gap-4">
            <Link to="/dishes" className="btn-primary">
              Explore Dishes
            </Link>
            <Link
              to="/stories"
              className="btn-ghost text-stone-soft border-stone-soft/50 hover:border-mango-400 hover:text-mango-400"
            >
              Read Stories
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-scroll-pulse text-mango-400/80 text-xs tracking-[0.2em] uppercase">
          Scroll
        </div>
      </section>

      <section className="section-pad max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-mango-600 mb-2">Featured Dishes</p>
            <h2 className="font-display text-4xl md:text-5xl text-leaf-800">On the table</h2>
          </div>
          <Link to="/dishes" className="text-leaf-700 font-medium hover:text-mango-600 transition-colors">
            View all dishes →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      <section className="bg-leaf-800 text-stone-soft">
        <div className="section-pad max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-mango-400 mb-2">Food Stories</p>
              <h2 className="font-display text-4xl md:text-5xl">From the kitchen notebook</h2>
            </div>
            <Link
              to="/stories"
              className="text-stone-soft/80 font-medium hover:text-mango-400 transition-colors"
            >
              All stories →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} tone="dark" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="overflow-hidden">
            <img
              src={restaurant.image_url}
              alt="Hapag Halina dining room"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-mango-600 mb-2">Restaurant Highlights</p>
            <h2 className="font-display text-4xl md:text-5xl text-leaf-800 mb-6">More than a menu</h2>
            <p className="text-leaf-700/80 leading-relaxed text-lg mb-8">
              {restaurant.story.slice(0, 220)}…
            </p>
            <ul className="space-y-4 mb-10">
              {[restaurant.highlight_one, restaurant.highlight_two, restaurant.highlight_three].map(
                (item) => (
                  <li key={item} className="flex gap-3 text-leaf-800">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-mango-500 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                )
              )}
            </ul>
            <Link to="/about" className="btn-primary">
              Our Highlights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
