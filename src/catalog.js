'use strict';

/**
 * Sriram Hub — demo catalogue.
 *
 * This is the single source of truth for the storefront and the API.
 * Every product, price, colour and description here is fictional.
 * Images are generic local SVG illustrations, never real product photos.
 */

const STORE = {
  name: 'Sriram Hub',
  tagline: 'Familiar style. Fictional everything.',
  description:
    'A lighthearted men\'s wear demo store with big sportswear energy and absolutely no real products, orders or payments.',
  demo_notice:
    'Sriram Hub is a demo store for example purposes only. No real products, orders, payments or customer data.',
  currency: 'INR',
  currency_symbol: '₹',
  free_shipping_threshold: 1999,
  delivery_fee: 79,
  max_qty_per_item: 10,
};

const CATEGORIES = [
  {
    slug: 'shirts',
    name: 'Shirts',
    blurb: 'Oxford, linen and evening-ready button-ups for work and weekends.',
  },
  {
    slug: 't-shirts',
    name: 'T-Shirts',
    blurb: 'Easy crew necks, pocket tees and oversized fits for off-duty days.',
  },
  {
    slug: 'jeans',
    name: 'Jeans',
    blurb: 'Straight, slim and relaxed denim cut for everyday wear.',
  },
  {
    slug: 'jackets',
    name: 'Jackets',
    blurb: 'Bombers, denim and windbreakers for whatever the weather is doing.',
  },
];

const PRODUCTS = [
  {
    id: 1,
    slug: 'everyday-oxford-shirt',
    name: 'Everyday Oxford Shirt',
    category: 'shirts',
    price: 1249,
    mrp: 1699,
    colour: 'Sky Blue',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A crisp cotton oxford with a button-down collar and an easy regular fit. The one you reach for on Monday mornings and Saturday brunches.',
    material: '100% cotton oxford',
    fit: 'Regular fit',
    care: 'Machine wash cold, warm iron',
    image: '/images/products/everyday-oxford-shirt.svg',
    featured: true,
  },
  {
    id: 2,
    slug: 'linen-weekend-shirt',
    name: 'Linen Weekend Shirt',
    category: 'shirts',
    price: 1449,
    mrp: 1899,
    colour: 'Warm Sand',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Airy linen-blend shirt with a relaxed camp collar, built for hot afternoons and slow weekends.',
    material: '55% linen, 45% cotton',
    fit: 'Relaxed fit',
    care: 'Gentle machine wash, line dry',
    image: '/images/products/linen-weekend-shirt.svg',
    featured: false,
  },
  {
    id: 3,
    slug: 'midnight-formal-shirt',
    name: 'Midnight Formal Shirt',
    category: 'shirts',
    price: 1399,
    mrp: 1849,
    colour: 'Midnight Navy',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'A clean, dark formal shirt with a sharp collar and covered placket, ready for dinners and big meetings.',
    material: 'Cotton-satin blend',
    fit: 'Tailored fit',
    care: 'Machine wash cold, hang dry',
    image: '/images/products/midnight-formal-shirt.svg',
    featured: true,
  },
  {
    id: 4,
    slug: 'classic-crew-tee',
    name: 'Classic Crew Tee',
    category: 't-shirts',
    price: 549,
    mrp: 749,
    colour: 'Charcoal',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Heavyweight cotton crew neck with a soft hand feel and a shape that holds up wash after wash.',
    material: '100% combed cotton, 220 gsm',
    fit: 'Regular fit',
    care: 'Machine wash cold, tumble dry low',
    image: '/images/products/classic-crew-tee.svg',
    featured: true,
  },
  {
    id: 5,
    slug: 'striped-pocket-tee',
    name: 'Striped Pocket Tee',
    category: 't-shirts',
    price: 649,
    mrp: 849,
    colour: 'Off White',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A soft cotton tee with yarn-dyed stripes and a chest pocket. Quietly better than a plain basic.',
    material: '100% cotton jersey',
    fit: 'Regular fit',
    care: 'Machine wash cold, inside out',
    image: '/images/products/striped-pocket-tee.svg',
    featured: false,
  },
  {
    id: 6,
    slug: 'oversized-print-tee',
    name: 'Oversized Print Tee',
    category: 't-shirts',
    price: 699,
    mrp: 899,
    colour: 'Sage Green',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'Boxy, dropped-shoulder tee in garment-dyed cotton with an abstract Hub chest print. Room to move, easy to style.',
    material: '100% garment-dyed cotton',
    fit: 'Oversized fit',
    care: 'Machine wash cold, line dry',
    image: '/images/products/oversized-print-tee.svg',
    featured: true,
  },
  {
    id: 7,
    slug: 'straight-fit-indigo-jeans',
    name: 'Straight-Fit Indigo Jeans',
    category: 'jeans',
    price: 1649,
    mrp: 2299,
    colour: 'Indigo',
    sizes: ['28', '30', '32', '34', '36', '38'],
    description:
      'Classic straight-leg jeans in mid-weight indigo denim with a comfortable mid-rise and zero fuss.',
    material: '99% cotton, 1% elastane denim',
    fit: 'Straight fit, mid-rise',
    care: 'Machine wash cold, inside out',
    image: '/images/products/straight-fit-indigo-jeans.svg',
    featured: true,
  },
  {
    id: 8,
    slug: 'slim-tapered-black-jeans',
    name: 'Slim Tapered Black Jeans',
    category: 'jeans',
    price: 1749,
    mrp: 2399,
    colour: 'Jet Black',
    sizes: ['28', '30', '32', '34', '36'],
    description:
      'Slim through the thigh and tapered below the knee in stretch black denim that moves with you.',
    material: '92% cotton, 6% polyester, 2% elastane',
    fit: 'Slim tapered fit',
    care: 'Machine wash cold, hang dry',
    image: '/images/products/slim-tapered-black-jeans.svg',
    featured: false,
  },
  {
    id: 9,
    slug: 'relaxed-cargo-denim',
    name: 'Relaxed Cargo Denim',
    category: 'jeans',
    price: 1849,
    mrp: 2499,
    colour: 'Washed Blue',
    sizes: ['30', '32', '34', '36', '38'],
    description:
      'Relaxed denim with roomy cargo pockets and a slightly wider leg. Built for weekends that do not stand still.',
    material: '100% cotton denim',
    fit: 'Relaxed fit, straight leg',
    care: 'Machine wash cold, line dry',
    image: '/images/products/relaxed-cargo-denim.svg',
    featured: true,
  },
  {
    id: 10,
    slug: 'lightweight-bomber-jacket',
    name: 'Lightweight Bomber Jacket',
    category: 'jackets',
    price: 2149,
    mrp: 2899,
    colour: 'Olive',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A light bomber with ribbed trims and a clean zip front. Easy layering from October to February.',
    material: 'Recycled polyester shell, mesh lining',
    fit: 'Regular fit',
    care: 'Machine wash cold, hang dry',
    image: '/images/products/lightweight-bomber-jacket.svg',
    featured: true,
  },
  {
    id: 11,
    slug: 'classic-denim-jacket',
    name: 'Classic Denim Jacket',
    category: 'jackets',
    price: 2249,
    mrp: 2999,
    colour: 'Washed Blue',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A timeless trucker-style denim jacket in washed blue with chest pockets and a relaxed fit.',
    material: '100% cotton denim',
    fit: 'Relaxed fit',
    care: 'Machine wash cold, inside out',
    image: '/images/products/classic-denim-jacket.svg',
    featured: false,
  },
  {
    id: 12,
    slug: 'everyday-windbreaker',
    name: 'Everyday Windbreaker',
    category: 'jackets',
    price: 1949,
    mrp: 2599,
    colour: 'Black',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'A packable, water-resistant windbreaker with a zip-through front and adjustable hood. Fictional weather protection, real style.',
    material: 'Water-resistant nylon',
    fit: 'Regular fit',
    care: 'Wipe clean or gentle hand wash',
    image: '/images/products/everyday-windbreaker.svg',
    featured: true,
  },
];

function getCategoryBySlug(slug) {
  return CATEGORIES.find((category) => category.slug === slug) || null;
}

function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}

module.exports = {
  STORE,
  CATEGORIES,
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
};
