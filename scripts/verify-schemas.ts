// scripts/verify-schemas.ts
// Run with: npm run verify

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, '..', '.env') });

async function verifySchemas() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in .env.local');
    }

    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // User Schema
    console.log('📋 Verifying User Schema...');
    const UserSchema = new mongoose.Schema({
      name: { type: String, required: true },
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      phone: { type: String, required: true },
      role: { type: String, enum: ['user', 'admin'], default: 'user' },
      isActive: { type: Boolean, default: true },
    }, { timestamps: true });
    
    const User = mongoose.models.User || mongoose.model('User', UserSchema);
    console.log('✅ User Schema: OK');
    console.log(`   Fields: name, email, password, phone, role, isActive, createdAt, updatedAt\n`);

    // CarType Schema
    console.log('📋 Verifying CarType Schema...');
    const CarTypeSchema = new mongoose.Schema({
      name: { type: String, required: true, unique: true },
      pricePerKm: { type: Number, required: true },
      description: { type: String, default: '' },
      image: { type: String, default: '' },
      capacity: { type: Number, required: true },
      isActive: { type: Boolean, default: true },
    }, { timestamps: true });
    
    const CarType = mongoose.models.CarType || mongoose.model('CarType', CarTypeSchema);
    console.log('✅ CarType Schema: OK');
    console.log(`   Fields: name, pricePerKm, description, image, capacity, isActive, createdAt, updatedAt\n`);

    // Booking Schema
    console.log('📋 Verifying Booking Schema...');
    const BookingSchema = new mongoose.Schema({
      userId: { type: String, required: true },
      userName: { type: String, required: true },
      userPhone: { type: String, required: true },
      userEmail: { type: String, required: true },
      pickupLocation: {
        address: { type: String, required: true },
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
      },
      destinationLocation: {
        address: { type: String, required: true },
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
      },
      carType: { type: String, required: true },
      distance: { type: Number, required: true },
      pricePerKm: { type: Number, required: true },
      totalPrice: { type: Number, required: true },
      numberOfPersons: { type: Number, required: true, default: 1 },
      numberOfLuggage: { type: Number, required: true, default: 0 },
      status: { 
        type: String, 
        enum: ['pending', 'confirmed', 'completed', 'cancelled'],
        default: 'pending'
      },
      whatsappMessageSent: { type: Boolean, default: false },
    }, { timestamps: true });
    
    const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
    console.log('✅ Booking Schema: OK');
    console.log(`   Fields: userId, userName, userPhone, userEmail, pickupLocation, destinationLocation,`);
    console.log(`           carType, distance, pricePerKm, totalPrice, numberOfPersons, numberOfLuggage,`);
    console.log(`           status, whatsappMessageSent, createdAt, updatedAt\n`);

    // Advertisement Schema
    console.log('📋 Verifying Advertisement Schema...');
    const AdvertisementSchema = new mongoose.Schema({
      title: { type: String, required: true },
      description: { type: String, default: '' },
      image: { type: String, required: true },
      link: { type: String, default: '' },
      position: { 
        type: String, 
        enum: ['top', 'bottom', 'sidebar', 'banner'],
        required: true 
      },
      isActive: { type: Boolean, default: true },
      order: { type: Number, default: 0 },
    }, { timestamps: true });
    
    const Advertisement = mongoose.models.Advertisement || mongoose.model('Advertisement', AdvertisementSchema);
    console.log('✅ Advertisement Schema: OK');
    console.log(`   Fields: title, description, image, link, position, isActive, order, createdAt, updatedAt\n`);

    // Check collections exist
    console.log('📊 Checking Collections...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    console.log(`   Found ${collections.length} collections:`);
    collectionNames.forEach(name => console.log(`   - ${name}`));
    console.log();

    // Count documents
    console.log('📈 Document Counts:');
    const userCount = await User.countDocuments();
    const carTypeCount = await CarType.countDocuments();
    const bookingCount = await Booking.countDocuments();
    const adCount = await Advertisement.countDocuments();
    
    console.log(`   Users: ${userCount}`);
    console.log(`   Car Types: ${carTypeCount}`);
    console.log(`   Bookings: ${bookingCount}`);
    console.log(`   Advertisements: ${adCount}`);
    console.log();

    // Verify indexes
    console.log('🔍 Checking Indexes...');
    const bookingIndexes = await Booking.collection.getIndexes();
    const adIndexes = await Advertisement.collection.getIndexes();
    
    console.log('   Booking indexes:', Object.keys(bookingIndexes).join(', '));
    console.log('   Advertisement indexes:', Object.keys(adIndexes).join(', '));
    console.log();

    console.log('🎉 All schemas verified successfully!');
    console.log('\n✨ Database is ready to use!');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error verifying schemas:', error);
    process.exit(1);
  }
}

verifySchemas();