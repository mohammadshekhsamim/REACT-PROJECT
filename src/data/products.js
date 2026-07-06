export const products = [
  // Men's Apparel
  {
    id: 'm1',
    name: 'Classic Vintage Leather Jacket',
    category: 'Men',
    price: 189.99,
    originalPrice: 249.99,
    rating: 4.8,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
    description: 'Crafted from premium full-grain leather, this jacket features vintage styling, robust metal hardware, and a soft quilted interior lining. Built to last a lifetime and age beautifully.',
    features: ['100% genuine full-grain leather', 'Quilted satin inner lining', 'Heavy-duty YKK zippers', 'Three exterior zippered pockets, two interior pockets']
  },
  {
    id: 'm2',
    name: 'Minimalist Camel Wool Coat',
    category: 'Men',
    price: 220.00,
    originalPrice: 280.00,
    rating: 4.7,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
    description: 'An elegant long-cut overcoat woven from a premium wool blend. Designed with clean lines, a concealed button placket, and a tailored silhouette that effortlessly transitions from work to weekend.',
    features: ['70% Wool, 30% Cashmere blend', 'Classic notched lapels', 'Two handwarmer pockets, one chest pocket', 'Single rear vent for mobility']
  },
  {
    id: 'm3',
    name: 'Premium Washed Denim Jacket',
    category: 'Men',
    price: 85.00,
    originalPrice: 110.00,
    rating: 4.5,
    reviewsCount: 245,
    image: 'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600&auto=format&fit=crop&q=80',
    description: 'A timeless denim jacket made from heavy-weight organic cotton denim with a vintage light wash. Features classic contrast stitching, button-flap chest pockets, and adjustable waist tabs.',
    features: ['100% organic cotton rigid denim', 'Vintage light-wash treatment', 'Branded metal shank buttons', 'Adjustable button tabs at back waist']
  },
  {
    id: 'm4',
    name: 'Signature Organic Cotton Crewneck',
    category: 'Men',
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.6,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80',
    description: 'The ultimate daily sweatshirt. Crafted from loopback organic cotton French terry, offering an incredibly soft hand-feel, structured fit, and classic rib-knit details.',
    features: ['100% organic cotton French terry', 'Pre-shrunk fabric to maintain fit', 'Classic double-needle stitching', 'Ribbed cuffs, collar, and hem']
  },

  // Women's Apparel
  {
    id: 'w1',
    name: 'Luxury Ribbed Cashmere Knit',
    category: 'Women',
    price: 165.00,
    originalPrice: 199.99,
    rating: 4.9,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1574164904299-3a102b110380?w=600&auto=format&fit=crop&q=80',
    description: 'Knitted from pure grade-A Mongolian cashmere, this rib-knit sweater offers unparalleled softness and warmth. Designed with an elegant mock neck and relaxed drop shoulders.',
    features: ['100% pure grade-A cashmere', 'Chunky 7-gauge ribbed knit', 'Elegant mock neckline', 'Relaxed fit with ribbed cuffs and hem']
  },
  {
    id: 'w2',
    name: 'French Linen Wrap Dress',
    category: 'Women',
    price: 110.00,
    originalPrice: 140.00,
    rating: 4.4,
    reviewsCount: 115,
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&auto=format&fit=crop&q=80',
    description: 'A breathable and versatile wrap dress made from premium washed French linen. Features an adjustable waist tie and midi length, perfect for warm summer days or elegant evenings.',
    features: ['100% French flax linen', 'Classic wrap design with internal tie', 'Elegant V-neckline', 'Side seam pockets for utility']
  },
  {
    id: 'w3',
    name: 'Heritage Double-Breasted Trench',
    category: 'Women',
    price: 195.00,
    originalPrice: 245.00,
    rating: 4.7,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
    description: 'Our signature trench coat crafted from water-resistant cotton gabardine. Designed with heritage epaulets, a double-breasted button front, and a waist-defining buckle belt.',
    features: ['Water-resistant cotton gabardine', 'Double-breasted front closure', 'Removable belt with tortoiseshell buckle', 'Storm flap and throat latch']
  },
  {
    id: 'w4',
    name: 'Boho Linen Summer Jumpsuit',
    category: 'Women',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.5,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&auto=format&fit=crop&q=80',
    description: 'A breezy, wide-leg jumpsuit styled with thin adjustable spaghetti straps and a relaxed waistline. Crafted from lightweight linen-blend fabric to keep you cool and chic.',
    features: ['55% Linen, 45% Viscose blend', 'Wide-leg relaxed silhouette', 'Adjustable shoulder straps', 'Cozy front patch pockets']
  },

  // Kids' Apparel
  {
    id: 'k1',
    name: 'Organic Cotton Kids Dungaree Set',
    category: 'Kids',
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.8,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80',
    description: 'An adorable set featuring premium cotton dungarees and a soft striped long-sleeve tee. Designed with snap buttons at the bottom for easy changing and adjustable shoulder buttons.',
    features: ['100% organic knit cotton', 'Adjustable button straps', 'Bottom snap fasteners for diaper access', 'Includes matching striped cotton tee']
  },
  {
    id: 'k2',
    name: 'Cozy Teddy Fleece Jacket',
    category: 'Kids',
    price: 45.00,
    originalPrice: 55.00,
    rating: 4.7,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=80',
    description: 'Extremely soft and thick teddy fleece jacket designed to keep kids warm during outdoor playtime. Features contrasting chest pocket and smooth zipper guard to prevent pinching.',
    features: ['High-pile recycled teddy fleece', 'Chin-protecting zipper guard', 'Nylon contrasting breast zipper pocket', 'Elastic bound cuffs and bottom hem']
  },
  {
    id: 'k3',
    name: 'Playful Cotton Striped Tee',
    category: 'Kids',
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.6,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1471286174240-e1a485abfe53?w=600&auto=format&fit=crop&q=80',
    description: 'A soft, stretchable, and durable cotton tee featuring beautiful colored stripes. Perfect for everyday mix-and-match outfits, built to withstand active playtime and frequent washes.',
    features: ['95% cotton, 5% elastane for stretch', 'Ribbed round neck for easy dressing', 'Hypoallergenic tagless collar', 'Double-stitched seams']
  },
  {
    id: 'k4',
    name: 'Waterproof Hooded Adventure Parka',
    category: 'Kids',
    price: 65.00,
    originalPrice: 79.99,
    rating: 4.9,
    reviewsCount: 51,
    image: 'https://images.unsplash.com/photo-1543269608-832626e25d2c?w=600&auto=format&fit=crop&q=80',
    description: 'Windproof and waterproof outerwear with fully taped seams and a cozy microfleece lining. Features reflective safety piping to ensure visibility during darker evenings.',
    features: ['Waterproof rating up to 5000mm', 'Warm microfleece interior lining', 'Detachable hood with storm peak', 'Reflective safety striping on sleeves and back']
  }
];
