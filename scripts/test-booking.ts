// scripts/test-booking.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Import models
import Booking from '../models/Booking';
import CarType from '../models/CarType';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in environment variables');
  process.exit(1);
}

async function testBooking() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if we have car types
    console.log('🚗 Checking car types...');
    const carTypes = await (CarType as any).find({ isActive: true });
    console.log(`📊 Found ${carTypes.length} active car types`);

    if (carTypes.length === 0) {
      console.log('❌ No active car types found. Please create car types first.');
      return;
    }

    // Use the first available car type
    const carType = carTypes[0];
    console.log(`🚘 Using car type: ${carType.name} (₹${carType.pricePerKm}/km)`);

    // Create a test booking
    console.log('📝 Creating test booking...');
    const testBooking = await (Booking as any).create({
      userId: 'guest-' + Date.now(),
      userName: 'Test Guest User',
      userPhone: '+919876543210',
      userEmail: 'test@example.com',
      pickupLocation: {
        address: 'Connaught Place, New Delhi, India',
        lat: 28.6328,
        lng: 77.2197,
      },
      destinationLocation: {
        address: 'India Gate, New Delhi, India',
        lat: 28.6129,
        lng: 77.2295,
      },
      carType: carType.name,
      distance: 5.2,
      pricePerKm: carType.pricePerKm,
      totalPrice: 5.2 * carType.pricePerKm,
      numberOfPersons: 2,
      numberOfLuggage: 1,
      status: 'pending',
      whatsappMessageSent: false,
    });

    console.log('✅ Test booking created successfully!');
    console.log('📋 Booking Details:');
    console.log(`   ID: ${testBooking._id}`);
    console.log(`   User: ${testBooking.userName}`);
    console.log(`   Phone: ${testBooking.userPhone}`);
    console.log(`   From: ${testBooking.pickupLocation.address}`);
    console.log(`   To: ${testBooking.destinationLocation.address}`);
    console.log(`   Car Type: ${testBooking.carType}`);
    console.log(`   Distance: ${testBooking.distance} km`);
    console.log(`   Total Price: ₹${testBooking.totalPrice}`);
    console.log(`   Status: ${testBooking.status}`);

    // Test fetching the booking
    console.log('\n🔍 Fetching created booking...');
    const fetchedBooking = await (Booking as any).findById(testBooking._id);
    if (fetchedBooking) {
      console.log('✅ Successfully fetched booking from database');
    } else {
      console.log('❌ Failed to fetch booking');
    }

  } catch (error) {
    console.error('❌ Error during test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the test
testBooking();