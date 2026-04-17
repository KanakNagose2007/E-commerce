export const categories = [
  { id: 1, name: 'Electronics', count: '1,240', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80', description: 'Latest gadgets and tech essentials' },
  { id: 2, name: 'Fashion', count: '850', image: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?w=800&q=80', description: 'Trendy apparel and accessories' },
  { id: 3, name: 'Home Decor', count: '420', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80', description: 'Modern furniture and interior decor' },
  { id: 4, name: 'Wellness', count: '310', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80', description: 'Health, fitness, and self-care products' },
  { id: 5, name: 'Books', count: '150', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80', description: 'Knowledge and stories for everyone' },
  { id: 6, name: 'Toys', count: '210', image: 'https://images.unsplash.com/photo-1532330393533-443990a51d10?w=800&q=80', description: 'Fun and educational toys for kids' },
];

export const products = [
  { id: 1, name: 'Premium Wireless Headphones', price: 299.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', category: 'Electronics', isNew: true, description: 'High-fidelity audio with active noise cancellation.' },
  { id: 2, name: 'Minimalist Leather Watch', price: 150.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', category: 'Accessories', isNew: false, description: 'Timeless design with genuine Italian leather strap.' },
  { id: 3, name: 'Smart Home Hub v2', price: 89.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1558002038-103792e17730?w=500&q=80', category: 'Home Tech', isNew: true, description: 'Control your entire home with your voice.' },
  { id: 4, name: 'Eco-Friendly Yoga Mat', price: 45.00, rating: 4.6, image: 'https://images.unsplash.com/photo-1592432676556-28453d078d1d?w=500&q=80', category: 'Fitness', isNew: false, description: 'Non-slip surface made from sustainable materials.' },
  { id: 5, name: 'Ultra Slim Laptop Pro', price: 1299.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80', category: 'Electronics', isNew: true, description: 'Powerful performance in a stunningly thin design.' },
  { id: 6, name: 'Ergonomic Desk Chair', price: 249.50, rating: 4.5, image: 'https://images.unsplash.com/photo-1505797149-35ebcb05a6fd?w=500&q=80', category: 'Furniture', isNew: false, description: 'Superior lumbar support for long working hours.' },
  { id: 7, name: 'Noise Cancelling Earbuds', price: 129.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80', category: 'Electronics', isNew: false, description: 'True wireless freedom with deep bass.' },
  { id: 8, name: 'Designer Coffee Table', price: 180.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&q=80', category: 'Furniture', isNew: false, description: 'Modern aesthetic for your living room.' },
  { id: 9, name: 'Smart Fitness Tracker', price: 75.00, rating: 4.4, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80', category: 'Fitness', isNew: false, description: 'Track your steps, heart rate, and sleep.' },
  { id: 10, name: 'Portable Bluetooth Speaker', price: 59.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=500&q=80', category: 'Electronics', isNew: false, description: 'Crystal clear sound on the go.' },
  { id: 11, name: 'Leather Messenger Bag', price: 110.00, rating: 4.5, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80', category: 'Accessories', isNew: true, description: 'Stylish and functional for daily commute.' },
  { id: 12, name: 'Ceramic Table Lamp', price: 65.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80', category: 'Home Decor', isNew: false, description: 'Elegant lighting for your bedside.' },
];

export const orders = [
  {
    id: 'ORD-8291',
    date: '2026-04-10',
    status: 'Delivered',
    total: 345.00,
    items: [
      { name: 'Premium Wireless Headphones', price: 299.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80' },
      { name: 'Eco-Friendly Yoga Mat', price: 45.00, image: 'https://images.unsplash.com/photo-1592432676556-28453d078d1d?w=100&q=80' }
    ]
  },
  {
    id: 'ORD-7742',
    date: '2026-04-14',
    status: 'Shipped',
    total: 150.00,
    items: [
      { name: 'Minimalist Leather Watch', price: 150.00, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80' }
    ]
  },
  {
    id: 'ORD-9910',
    date: '2026-04-15',
    status: 'Pending',
    total: 89.00,
    items: [
      { name: 'Smart Home Hub v2', price: 89.00, image: 'https://images.unsplash.com/photo-1558002038-103792e17730?w=100&q=80' }
    ]
  }
];

export const wishlist = [
  { id: 5, name: 'Ultra Slim Laptop Pro', price: 1299.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80', category: 'Electronics' },
  { id: 9, name: 'Smart Fitness Tracker', price: 75.00, rating: 4.4, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80', category: 'Fitness' },
];
