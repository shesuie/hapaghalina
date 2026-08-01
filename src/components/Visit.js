import React, { useState } from 'react';
import { restaurant } from '../data';

function Visit() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="section-pad max-w-6xl mx-auto">
      <p className="text-xs uppercase tracking-[0.2em] text-mango-600 mb-2">Come by</p>
      <h1 className="font-display text-4xl md:text-6xl text-leaf-800 mb-4">Visit Us</h1>
      <p className="text-leaf-700/75 text-lg max-w-2xl mb-14 leading-relaxed">
        Read the blog, then pull up a chair. Find us in Makati for the full table experience.
      </p>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl text-leaf-800 mb-3">Location</h2>
            <p className="text-leaf-700/85 leading-relaxed">
              {restaurant.address}
              <br />
              {restaurant.city}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-leaf-800 mb-3">Contact</h2>
            <p className="text-leaf-700/85 leading-relaxed">
              {restaurant.phone}
              <br />
              {restaurant.email}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-leaf-800 mb-3">Hours</h2>
            <p className="text-leaf-700/85 leading-relaxed">
              {restaurant.hours_weekday}
              <br />
              {restaurant.hours_weekend}
            </p>
          </div>

          <div className="overflow-hidden h-64 bg-leaf-800/10">
            <iframe
              title="Hapag Halina map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.8026!2d121.0244!3d14.5547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c90264a0ed01%3A0x2b066ed57830afad!2sMakati%2C%20Metro%20Manila!5e0!3m2!1sen!2sph!4v1700000000000"
              allowFullScreen
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="font-display text-2xl text-leaf-800">Send a note</h2>
          {sent && (
            <p className="text-leaf-800 bg-leaf-50 border border-leaf-100 px-4 py-3 text-sm">
              Salamat! We received your message.
            </p>
          )}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-leaf-800 mb-1.5">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full border border-leaf-800/20 bg-white/70 px-4 py-3 focus:outline-none focus:border-mango-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-leaf-800 mb-1.5">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full border border-leaf-800/20 bg-white/70 px-4 py-3 focus:outline-none focus:border-mango-500"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-leaf-800 mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="w-full border border-leaf-800/20 bg-white/70 px-4 py-3 focus:outline-none focus:border-mango-500 resize-y"
            />
          </div>
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Visit;
