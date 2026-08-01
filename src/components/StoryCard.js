import React from 'react';
import { Link } from 'react-router-dom';

function StoryCard({ story, tone = 'light' }) {
  const date = story.published_at
    ? new Date(story.published_at).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const meta = tone === 'dark' ? 'text-mango-400/70' : 'text-leaf-700/60';
  const title =
    tone === 'dark'
      ? 'text-stone-soft group-hover:text-mango-400'
      : 'text-leaf-800 group-hover:text-leaf-700';
  const body = tone === 'dark' ? 'text-stone-soft/75' : 'text-leaf-700/75';

  return (
    <Link
      to={`/stories/${story.slug}`}
      className="group block focus:outline-none focus:ring-2 focus:ring-mango-500 focus:ring-offset-2"
    >
      <div className="overflow-hidden">
        <img
          src={story.cover_image}
          alt=""
          className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="pt-4">
        <p className={`text-xs uppercase tracking-[0.18em] mb-2 ${meta}`}>
          {date}
          {story.author ? ` · ${story.author}` : ''}
        </p>
        <h3 className={`font-display text-2xl transition-colors leading-snug ${title}`}>
          {story.title}
        </h3>
        <p className={`mt-2 line-clamp-3 leading-relaxed ${body}`}>{story.excerpt}</p>
      </div>
    </Link>
  );
}

export default StoryCard;
