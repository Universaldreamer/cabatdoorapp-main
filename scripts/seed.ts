// scripts/seed.ts
import mongoose, { Model } from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import bcryptjs from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: resolve(__dirname, '..', '.env') });

// Define interfaces
interface IUser {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  isActive: boolean;
}

interface ICarType {
  name: string;
  pricePerKm: number;
  description: string;
  image: string;
  capacity: number;
  isActive: boolean;
}

interface IAdvertisement {
  title: string;
  description: string;
  image: string;
  link: string;
  position: string;
  isActive: boolean;
  order: number;
}

interface IScratchReward {
  title: string;
  description: string;
  rewardItems: { itemName: string; quantity: number }[];
  probability: number;
  isEnabled: boolean;
  expiryDays: number;
  imageUrl?: string;
}

// Define schemas
const UserSchema = new mongoose.Schema<IUser>({
  name: String,
  email: String,
  password: String,
  phone: String,
  role: String,
  isActive: Boolean,
}, { timestamps: true });

const CarTypeSchema = new mongoose.Schema<ICarType>({
  name: String,
  pricePerKm: Number,
  description: String,
  image: String,
  capacity: Number,
  isActive: Boolean,
}, { timestamps: true });

const AdvertisementSchema = new mongoose.Schema<IAdvertisement>({
  title: String,
  description: String,
  image: String,
  link: String,
  position: String,
  isActive: Boolean,
  order: Number,
}, { timestamps: true });

const ScratchRewardSchema = new mongoose.Schema<IScratchReward>({
  title: String,
  description: String,
  rewardItems: [{
    itemName: String,
    quantity: Number,
  }],
  probability: Number,
  isEnabled: Boolean,
  expiryDays: Number,
  imageUrl: String,
}, { timestamps: true });

async function seed() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
      throw new Error('❌ MONGODB_URI is not defined in .env.local file');
    }

    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Get or create models with proper typing
    const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
    const CarType: Model<ICarType> = mongoose.models.CarType || mongoose.model<ICarType>('CarType', CarTypeSchema);
    const Advertisement: Model<IAdvertisement> = mongoose.models.Advertisement || mongoose.model<IAdvertisement>('Advertisement', AdvertisementSchema);
    const ScratchReward: Model<IScratchReward> = mongoose.models.ScratchReward || mongoose.model<IScratchReward>('ScratchReward', ScratchRewardSchema);

    // Clear existing data
    await User.deleteMany({});
    await CarType.deleteMany({});
    await Advertisement.deleteMany({});
    await ScratchReward.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Admin User (password: admin123)
    const adminPassword = await bcryptjs.hash('admin123', 10);
    
    await User.create({
      name: 'Admin User',
      email: 'admin@cabbook.com',
      password: adminPassword,
      phone: '+919876543210',
      role: 'admin',
      isActive: true,
    });
    console.log('✅ Admin user created (email: admin@cabbook.com, password: admin123)');

    // Create Test User (password: user123)
    const userPassword = await bcryptjs.hash('user123', 10);
    
    await User.create({
      name: 'Test User',
      email: 'user@cabbook.com',
      password: userPassword,
      phone: '+919876543211',
      role: 'user',
      isActive: true,
    });
    console.log('✅ Test user created (email: user@cabbook.com, password: user123)');

    // Create Car Types
    const carTypes = [
      {
        name: 'Mini',
        pricePerKm: 10,
        description: 'Affordable rides for solo travelers',
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400',
        capacity: 4,
        isActive: true,
      },
      {
        name: 'Sedan',
        pricePerKm: 15,
        description: 'Comfortable rides for small groups',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
        capacity: 4,
        isActive: true,
      },
      {
        name: 'SUV',
        pricePerKm: 20,
        description: 'Spacious rides for families',
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400',
        capacity: 6,
        isActive: true,
      },
      {
        name: 'Luxury',
        pricePerKm: 35,
        description: 'Premium rides with top comfort',
        image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=400',
        capacity: 4,
        isActive: true,
      },
    ];

    await CarType.insertMany(carTypes);
    console.log('✅ Car types created');

    // Create Advertisements
    const advertisements = [
      {
        title: 'Winter Sale - 20% Off',
        description: 'Book now and save 20% on all rides!',
        image: 'https://images.unsplash.com/photo-1551830820-330a71b99659?w=800',
        link: '/booking',
        position: 'top',
        isActive: true,
        order: 1,
      },
      {
        title: 'Refer & Earn',
        description: 'Invite friends and earn rewards',
        image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800',
        link: '/referral',
        position: 'banner',
        isActive: true,
        order: 2,
      },
      {
        title: 'Download Our App',
        description: 'Get exclusive app-only deals',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
        link: '/app',
        position: 'sidebar',
        isActive: true,
        order: 3,
      },
    ];

    await Advertisement.insertMany(advertisements);

    const scratchRewards = [
      {
        title: '₹50 Cashback',
        description: 'Enjoy cashback on your next ride.',
        rewardItems: [{ itemName: 'Cashback Voucher', quantity: 1 }],
        probability: 50,
        isEnabled: true,
        expiryDays: 30,
      },
      {
        title: '10% Discount Voucher',
        description: 'Use this on your next CabAtDoor booking.',
        rewardItems: [{ itemName: 'Discount Voucher', quantity: 1 }],
        probability: 35,
        isEnabled: true,
        expiryDays: 30,
      },
      {
        title: 'Free Airport Pickup Upgrade',
        description: 'Complimentary upgrade on your next airport ride.',
        rewardItems: [{ itemName: 'Airport Upgrade', quantity: 1 }],
        probability: 15,
        isEnabled: true,
        expiryDays: 45,
      },
    ];

    await ScratchReward.insertMany(scratchRewards);
    console.log('✅ Advertisements created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Credentials:');
    console.log('   Admin - Email: admin@cabbook.com, Password: admin123');
    console.log('   User  - Email: user@cabbook.com, Password: user123');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
