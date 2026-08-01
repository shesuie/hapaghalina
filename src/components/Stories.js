import React from 'react';
import { storiesByDate } from '../data';
import StoryCard from './StoryCard';

function Stories() {
  return (
    <div className="section-pad max-w-6xl mx-auto">
      <p className="text-xs uppercase tracking-[0.2em] text-mango-600 mb-2">Food Blog</p>
      <h1 className="font-display text-4xl md:text-6xl text-leaf-800 mb-4">Food Stories</h1>
      <p className="text-leaf-700/75 text-lg max-w-2xl mb-14 leading-relaxed">
        Essays and kitchen notes on Filipino flavors, hospitality, and the dishes that define Hapag
        Halina.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {storiesByDate.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
}

export default Stories;
