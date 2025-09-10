import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.model';

dotenv.config();

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/supplyx');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create demo users
    const users = [
      {
        name: 'John Buyer',
        email: 'buyer@demo.com',
        password: 'password123',
        role: 'buyer',
        company: 'Hilton Hotels',
        phone: '+1 555-0101'
      },
      {
        name: 'Alice Admin',
        email: 'admin@demo.com',
        password: 'password123',
        role: 'admin',
        company: 'SupplyX',
        phone: '+1 555-0102'
      },
      {
        name: 'Mike Rodriguez',
        email: 'supplier1@demo.com',
        password: 'password123',
        role: 'supplier',
        company: 'Global Hospitality Furniture',
        phone: '+1 555-0201'
      },
      {
        name: 'Sarah Johnson',
        email: 'supplier2@demo.com',
        password: 'password123',
        role: 'supplier',
        company: 'Coastal Contract Solutions',
        phone: '+1 555-0202'
      },
      {
        name: 'David Chen',
        email: 'supplier3@demo.com',
        password: 'password123',
        role: 'supplier',
        company: 'Premium Office Interiors',
        phone: '+1 555-0203'
      },
      {
        name: 'Emma Williams',
        email: 'supplier4@demo.com',
        password: 'password123',
        role: 'supplier',
        company: 'Luxury Outdoor Living',
        phone: '+1 555-0204'
      },
      {
        name: 'Robert Taylor',
        email: 'supplier5@demo.com',
        password: 'password123',
        role: 'supplier',
        company: 'Modern Workspace Solutions',
        phone: '+1 555-0205'
      }
    ];

    const createdUsers = await User.create(users);
    console.log(`Created ${createdUsers.length} demo users`);

    console.log('\nDemo accounts:');
    console.log('Buyer: buyer@demo.com / password123');
    console.log('Admin: admin@demo.com / password123');
    console.log('Suppliers: supplier1-5@demo.com / password123');

    console.log('\nSeed data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();