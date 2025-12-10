const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        name: 'Wireless Bluetooth Headphones',
        description: 'Noise cancelling wireless headphones with 30 hours battery life',
        price: 129.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        stock: 50,
        rating: 4.5
    },
    {
        name: 'Smart Watch Series 5',
        description: 'Fitness tracker with heart rate monitor and GPS',
        price: 249.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        stock: 30,
        rating: 4.8
    },
    {
        name: 'Casual T-Shirt',
        description: '100% cotton comfortable t-shirt in various colors',
        price: 24.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w-400&h=400&fit=crop',
        stock: 100,
        rating: 4.3
    },
    {
        name: 'Running Shoes',
        description: 'Lightweight running shoes with cushion technology',
        price: 89.99,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
        stock: 40,
        rating: 4.7
    },
    {
        name: 'Programming Book',
        description: 'Complete guide to modern web development',
        price: 39.99,
        category: 'Books',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
        stock: 25,
        rating: 4.6
    },
    {
        name: 'Coffee Maker',
        description: 'Automatic coffee maker with programmable timer',
        price: 79.99,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
        stock: 20,
        rating: 4.4
    },

    {
        name: 'Apple AirPods Pro',
        description: 'Active noise cancellation for immersive sound. Transparency mode for hearing and connecting with the world around you.',
        price: 249.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1591370874773-67022e9f1c0f?w=500&h=500&fit=crop',
        stock: 25,
        rating: 4.8
    },
    {
        name: 'Nike Air Max 270',
        description: 'Incredible comfort and iconic style. The Nike Air Max 270 delivers fresh colors and a sleek design.',
        price: 150.00,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
        stock: 40,
        rating: 4.6
    },
    {
        name: 'Amazon Echo Dot (4th Gen)',
        description: 'Smart speaker with Alexa. Voice control your music, get news and weather, and control smart home devices.',
        price: 49.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500&h=500&fit=crop',
        stock: 100,
        rating: 4.5
    },
    {
        name: 'Levi\'s Jeans',
        description: 'Classic straight fit jeans. Made with durable denim and featuring the iconic red tab.',
        price: 68.50,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop',
        stock: 60,
        rating: 4.3
    },
    {
        name: 'Instant Pot Duo 7-in-1',
        description: '7-in-1 multi-functional pressure cooker that replaces 7 kitchen appliances.',
        price: 89.95,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop',
        stock: 30,
        rating: 4.7
    },
    {
        name: 'JavaScript: The Definitive Guide',
        description: 'Comprehensive guide to JavaScript programming. Covers ES6 and modern web development practices.',
        price: 59.99,
        category: 'Books',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop',
        stock: 20,
        rating: 4.4
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Clear existing products
        await Product.deleteMany({});
        console.log('Products cleared');
        
        // Insert new products
        await Product.insertMany(products);
        console.log('Database seeded successfully');
        
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();