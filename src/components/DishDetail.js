import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getDishBySlug } from '../data';

function DishDetail() {
  const { slug } = useParams();
  const dish = getDishBySlug(slug);

  if (!dish) {
    return (
      <div className="section-pad max-w-3xl mx-auto text-center">
        <p className="text-leaf-700 mb-6">Dish not found.</p>
        <Link to="/dishes" className="btn-primary">
          Back to dishes
        </Link>
      </div>
    );
  }

  return (
    <article>
      <div className="relative h-[50vh] min-h-[320px] overflow-hidden">
        <img src={dish.image_url} alt={dish.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf-900/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-6xl mx-auto px-5 sm:px-8 pb-10 text-stone-soft">
          <p className="text-xs uppercase tracking-[0.2em] text-mango-400 mb-2">
            {dish.category}
            {dish.region ? ` · ${dish.region}` : ''}
          </p>
          <h1 className="font-display text-4xl md:text-6xl">{dish.name}</h1>
        </div>
      </div>

      <div className="section-pad max-w-3xl mx-auto">
        <p className="text-2xl font-semibold text-mango-600 mb-6">₱{Number(dish.price).toFixed(2)}</p>
        <p className="text-lg text-leaf-700/85 leading-relaxed mb-8">{dish.description}</p>
        {dish.story && (
          <>
            <h2 className="font-display text-2xl text-leaf-800 mb-4">The story on the plate</h2>
            <p className="text-leaf-700/80 leading-relaxed whitespace-pre-line">{dish.story}</p>
          </>
        )}
        <Link to="/dishes" className="inline-block mt-12 text-leaf-700 font-medium hover:text-mango-600">
          ← All dishes
        </Link>
      </div>
    </article>
  );
}

export default DishDetail;
