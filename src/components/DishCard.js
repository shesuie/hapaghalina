import React from 'react';
import { Link } from 'react-router-dom';

function DishCard({ dish }) {
  return (
    <Link
      to={`/dishes/${dish.slug}`}
      className="group block focus:outline-none focus:ring-2 focus:ring-mango-500 focus:ring-offset-2"
    >
      <div className="overflow-hidden">
        <img
          src={dish.image_url}
          alt={dish.name}
          className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="pt-4">
        <p className="text-xs uppercase tracking-[0.18em] text-leaf-700/60 mb-1">
          {dish.category}
          {dish.region ? ` · ${dish.region}` : ''}
        </p>
        <h3 className="font-display text-2xl text-leaf-800 group-hover:text-leaf-700 transition-colors">
          {dish.name}
        </h3>
        <p className="mt-2 text-leaf-700/75 line-clamp-2 leading-relaxed">{dish.description}</p>
        <p className="mt-3 font-semibold text-mango-600">₱{Number(dish.price).toFixed(2)}</p>
      </div>
    </Link>
  );
}

export default DishCard;
