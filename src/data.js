export const restaurant = {
  id: 1,
  name: 'Hapag Halina',
  tagline: 'Welcome to the table — Filipino flavors, told plate by plate.',
  story:
    'Hapag Halina began as a family table in Manila and grew into a place where guests can taste the stories behind every dish. We cook with heritage recipes, market-fresh ingredients, and the belief that Filipino food deserves to be shared with pride — from weekday adobo to Sunday feast.',
  address: '123 Paseo de Roxas',
  city: 'Makati City, Philippines 1226',
  phone: '+63 917 123 4567',
  email: 'hello@hapaghalina.com',
  hours_weekday: 'Mon–Thu 11:00 AM – 9:00 PM',
  hours_weekend: 'Fri–Sun 11:00 AM – 11:00 PM',
  highlight_one: 'Heritage recipes passed down through three generations',
  highlight_two: 'Seasonal menus built around Philippine produce',
  highlight_three: 'A warm table for locals, travelers, and curious eaters',
  image_url: '/about-restaurant.png',
};

export const dishes = [
  {
    id: 1,
    name: 'Chicken Adobo',
    slug: 'chicken-adobo',
    category: 'Main Course',
    description:
      'Chicken braised in soy, vinegar, garlic, and bay leaf until glossy and deeply savory.',
    story:
      'Adobo is the dish we grew up smelling on rainy afternoons. Ours leans vinegar-forward with a slow reduction that clings to every bite of rice.',
    price: 214.0,
    image_url: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=800&q=80',
    is_featured: 1,
    region: 'Luzon',
  },
  {
    id: 2,
    name: 'Sinigang na Baboy',
    slug: 'sinigang-na-baboy',
    category: 'Main Course',
    description: 'Pork ribs in a bright tamarind broth with radish, kangkong, and tomatoes.',
    story:
      'Sinigang is comfort that wakes you up. We sour ours with fresh sampalok and finish with a handful of greens at the last minute.',
    price: 315.0,
    image_url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    is_featured: 1,
    region: 'Nationwide',
  },
  {
    id: 3,
    name: 'Kare-Kare',
    slug: 'kare-kare',
    category: 'Main Course',
    description: 'Oxtail and vegetables in a rich peanut sauce, served with bagoong on the side.',
    story:
      'A celebration stew. We roast peanuts in-house for a sauce that tastes nutty, not heavy — meant to be shared family-style.',
    price: 389.0,
    image_url: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80',
    is_featured: 1,
    region: 'Pampanga',
  },
  {
    id: 4,
    name: 'Crispy Lumpia',
    slug: 'crispy-lumpia',
    category: 'Starter',
    description:
      'Golden spring rolls filled with seasoned pork and vegetables, served with sweet chili dip.',
    story:
      'Our lumpia stays shatter-crisp because we fry to order and wrap thin — the kind you reach for before the first plate arrives.',
    price: 128.0,
    image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80',
    is_featured: 1,
    region: 'Nationwide',
  },
  {
    id: 5,
    name: 'Pancit Canton',
    slug: 'pancit-canton',
    category: 'Noodles',
    description: 'Stir-fried egg noodles with vegetables, shrimp, and savory soy-garlic seasoning.',
    story:
      'Pancit means long life at every gathering. Ours is wok-tossed hot so the noodles stay springy and the vegetables stay bright.',
    price: 189.0,
    image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80',
    is_featured: 0,
    region: 'Chinese-Filipino',
  },
  {
    id: 6,
    name: 'Halo-Halo',
    slug: 'halo-halo',
    category: 'Dessert',
    description: 'Shaved ice layered with sweet beans, fruits, leche flan, and ube ice cream.',
    story:
      'A summer ritual in a glass. We keep the ice fine and the ube ice cream homemade so every spoonful feels like a fiesta.',
    price: 157.0,
    image_url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cd?w=800&q=80',
    is_featured: 1,
    region: 'Nationwide',
  },
  {
    id: 7,
    name: 'Leche Flan',
    slug: 'leche-flan',
    category: 'Dessert',
    description: 'Silky caramel custard steamed until just set, with a deep amber top.',
    story:
      'We use duck eggs for a richer custard and a slow steam so the caramel stays bitter-sweet, never burnt.',
    price: 136.0,
    image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    is_featured: 0,
    region: 'Nationwide',
  },
  {
    id: 8,
    name: 'Tocino Breakfast',
    slug: 'tocino-breakfast',
    category: 'Breakfast',
    description: 'Sweet cured pork with garlic rice and a sunny-side egg.',
    story:
      'Morning on a plate — caramelized edges, sticky-sweet pork, and rice that soaks up every bit of yolk.',
    price: 198.0,
    image_url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80',
    is_featured: 0,
    region: 'Pampanga',
  },
];

export const stories = [
  {
    id: 1,
    title: 'Why Adobo Never Needs a Recipe Card',
    slug: 'why-adobo-never-needs-a-recipe-card',
    excerpt: 'Every Filipino household cooks adobo differently — and that is exactly the point.',
    content:
      'Ask ten Filipino cooks how they make adobo and you will get ten different answers. Some swear by coconut milk. Others add potatoes. Ours keeps the classic soy-vinegar balance and lets garlic do the heavy lifting.\n\nAt Hapag Halina, adobo is not a fixed formula. It is a way of cooking that teaches patience: brown the meat, deglaze the pan, simmer until the sauce turns lacquer-thick. Guests often tell us it tastes like home — even when home is a different island.\n\nThat is the beauty of Filipino food. Identity lives in the variations, not in perfection.',
    cover_image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=1200&q=80',
    author: 'Chef Ana Reyes',
    dish_id: 1,
    dish_name: 'Chicken Adobo',
    dish_slug: 'chicken-adobo',
    published_at: '2025-11-12',
  },
  {
    id: 2,
    title: 'The Sour Broth That Feels Like Home',
    slug: 'the-sour-broth-that-feels-like-home',
    excerpt:
      'Sinigang is more than soup. It is a reminder that Filipino comfort can be bright, not only rich.',
    content:
      'Sinigang shows up when the weather turns, when someone is under the weather, or when the table simply needs something lively. We build ours around pork ribs and a tamarind base that tastes clean rather than sharp.\n\nThe greens go in last. Kangkong should still have snap. Guests who grew up with guava or calamansi versions often smile when they taste ours — different fruit, same idea: sourness as hospitality.\n\nOrder it with rice and you will understand why this dish never leaves our menu.',
    cover_image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200&q=80',
    author: 'Hapag Halina Kitchen',
    dish_id: 2,
    dish_name: 'Sinigang na Baboy',
    dish_slug: 'sinigang-na-baboy',
    published_at: '2025-12-03',
  },
  {
    id: 3,
    title: 'Kare-Kare and the Art of Sharing',
    slug: 'kare-kare-and-the-art-of-sharing',
    excerpt: 'Peanut sauce, oxtail, and a side of bagoong — a feast meant for many hands.',
    content:
      'Kare-kare is not a solo dish. The pot arrives at the center of the table, bagoong on the side, and everyone leans in. That ritual matters as much as the sauce.\n\nWe roast peanuts in small batches so the gravy stays fragrant. The oxtail cooks until it yields without falling apart. Vegetables keep their color so the bowl looks as generous as it tastes.\n\nIf you are celebrating, start here.',
    cover_image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1200&q=80',
    author: 'Chef Ana Reyes',
    dish_id: 3,
    dish_name: 'Kare-Kare',
    dish_slug: 'kare-kare',
    published_at: '2026-01-18',
  },
  {
    id: 4,
    title: 'Halo-Halo: A Fiesta in a Glass',
    slug: 'halo-halo-a-fiesta-in-a-glass',
    excerpt: 'Shaved ice, ube, leche flan, and the joy of mixing everything together.',
    content:
      'Halo-halo means mix-mix — and that instruction is the whole philosophy. Sweet beans, fruit preserves, leche flan, ube ice cream, and fine ice come together only when you dig through the layers.\n\nWe make our ube ice cream in-house and keep the ice soft enough to yield without turning watery. It is dessert as memory: childhood summers, barrio fiestas, and sticky spoons.\n\nSave room for it. Always.',
    cover_image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cd?w=1200&q=80',
    author: 'Hapag Halina Kitchen',
    dish_id: 6,
    dish_name: 'Halo-Halo',
    dish_slug: 'halo-halo',
    published_at: '2026-02-09',
  },
  {
    id: 5,
    title: 'A Table Built for Stories',
    slug: 'a-table-built-for-stories',
    excerpt: 'How Hapag Halina became a food blog on a plate — and a restaurant you can visit.',
    content:
      'We started writing about our dishes because guests kept asking for the stories behind them. Where did this recipe come from? Why vinegar in this one and coconut milk in that one?\n\nThis site is that conversation made public. Each featured dish and food story is pulled from our kitchen notes and served alongside the restaurant experience in Makati.\n\nCome for the reading. Stay for the rice.',
    cover_image: '/about-restaurant.png',
    author: 'Hapag Halina Team',
    dish_id: null,
    dish_name: null,
    dish_slug: null,
    published_at: '2026-03-01',
  },
];

export const featuredDishes = dishes.filter((d) => d.is_featured);

export function getDishBySlug(slug) {
  return dishes.find((d) => d.slug === slug) || null;
}

export function getStoryBySlug(slug) {
  return stories.find((s) => s.slug === slug) || null;
}

export const storiesByDate = [...stories].sort((a, b) =>
  String(b.published_at).localeCompare(String(a.published_at))
);
