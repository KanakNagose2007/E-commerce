const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./src/models/Product');
const products = [
  { name: 'Premium Wireless Headphones', price: 299.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', category: 'Electronics', isNew: true, stock: 50, description: 'High-fidelity audio with active noise cancellation.' },
  { name: 'Minimalist Leather Watch', price: 150.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', category: 'Accessories', isNew: false, stock: 30, description: 'Timeless design with genuine Italian leather strap.' },
  { name: 'Smart Home Hub v2', price: 89.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1558002038-103792e17730?w=500&q=80', category: 'Home Tech', isNew: true, stock: 20, description: 'Control your entire home with your voice.' },
  { name: 'Eco-Friendly Yoga Mat', price: 45.00, rating: 4.6, image: 'https://images.unsplash.com/photo-1592432676556-28453d078d1d?w=500&q=80', category: 'Fitness', isNew: false, stock: 100, description: 'Non-slip surface made from sustainable materials.' },
  { name: 'Ultra Slim Laptop Pro', price: 1299.00, rating: 4.9, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80', category: 'Electronics', isNew: true, stock: 15, description: 'Powerful performance in a stunningly thin design.' },
  { name: 'Ergonomic Desk Chair', price: 249.50, rating: 4.5, image: 'https://images.unsplash.com/photo-1505797149-35ebcb05a6fd?w=500&q=80', category: 'Furniture', isNew: false, stock: 25, description: 'Superior lumbar support for long working hours.' },
  { name: 'Noise Cancelling Earbuds', price: 129.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80', category: 'Electronics', isNew: false, stock: 40, description: 'True wireless freedom with deep bass.' },
  { name: 'Designer Coffee Table', price: 180.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&q=80', category: 'Furniture', isNew: false, stock: 10, description: 'Modern aesthetic for your living room.' },
  { name: 'Smart Fitness Tracker', price: 75.00, rating: 4.4, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80', category: 'Fitness', isNew: false, stock: 60, description: 'Track your steps, heart rate, and sleep.' },
  { name: 'Portable Bluetooth Speaker', price: 59.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=500&q=80', category: 'Electronics', isNew: false, stock: 35, description: 'Crystal clear sound on the go.' },
  { name: 'Leather Messenger Bag', price: 110.00, rating: 4.5, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80', category: 'Accessories', isNew: true, stock: 20, description: 'Stylish and functional for daily commute.' },
  { name: 'Ceramic Table Lamp', price: 65.00, rating: 4.7, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80', category: 'Home Decor', isNew: false, stock: 15, description: 'Elegant lighting for your bedside.' },
];

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Database Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
