import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getStoryBySlug } from '../data';

function StoryDetail() {
  const { slug } = useParams();
  const story = getStoryBySlug(slug);

  if (!story) {
    return (
      <div className="section-pad max-w-3xl mx-auto text-center">
        <p className="text-leaf-700 mb-6">Story not found.</p>
        <Link to="/stories" className="btn-primary">
          Back to stories
        </Link>
      </div>
    );
  }

  const date = story.published_at
    ? new Date(story.published_at).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const paragraphs = (story.content || '').split(/\n\n+/);

  return (
    <article>
      <div className="relative h-[45vh] min-h-[280px] overflow-hidden">
        <img src={story.cover_image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf-900/85 to-transparent" />
      </div>

      <div className="section-pad max-w-3xl mx-auto -mt-24 relative z-10">
        <div className="bg-stone-soft/95 p-6 sm:p-10 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-mango-600 mb-3">
            {date}
            {story.author ? ` · ${story.author}` : ''}
          </p>
          <h1 className="font-display text-3xl md:text-5xl text-leaf-800 leading-tight mb-6">
            {story.title}
          </h1>
          <p className="text-lg text-leaf-700/80 italic mb-10 leading-relaxed">{story.excerpt}</p>

          <div className="space-y-5 text-leaf-800/90 leading-relaxed text-[1.05rem]">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          {story.dish_slug && (
            <p className="mt-10 pt-8 border-t border-leaf-800/10">
              <span className="text-leaf-700/60">Related dish: </span>
              <Link
                to={`/dishes/${story.dish_slug}`}
                className="font-semibold text-leaf-800 hover:text-mango-600"
              >
                {story.dish_name} →
              </Link>
            </p>
          )}

          <Link to="/stories" className="inline-block mt-8 text-leaf-700 font-medium hover:text-mango-600">
            ← All stories
          </Link>
        </div>
      </div>
    </article>
  );
}

export default StoryDetail;
