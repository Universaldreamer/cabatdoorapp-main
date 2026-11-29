// scripts/test-scratch-system.ts
import mongoose, { Schema } from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.join(process.cwd(), '.env') });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('❌ MONGODB_URI is not defined in environment variables');
    process.exit(1);
}

// --- DEFINE SCHEMAS INLINE TO AVOID IMPORT ISSUES ---

// Booking Schema (Simplified for test)
const BookingSchema: Schema = new Schema(
    {
        userId: { type: String, required: true },
        userName: String,
        userPhone: String,
        userEmail: String,
        pickupLocation: {
            address: String,
            lat: Number,
            lng: Number,
        },
        destinationLocation: {
            address: String,
            lat: Number,
            lng: Number,
        },
        carType: String,
        distance: Number,
        pricePerKm: Number,
        totalPrice: Number,
        numberOfPersons: Number,
        numberOfLuggage: Number,
        paymentMode: {
            type: String,
            enum: ['NOW', 'AFTER_RIDE'],
            default: 'NOW',
        },
        status: { type: String, default: 'pending' },
    },
    { timestamps: true }
);

// ScratchReward Schema
const ScratchRewardSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        rewardItems: [{
            itemName: { type: String, required: true },
            quantity: { type: Number, default: 1 }
        }],
        probability: { type: Number, required: true },
        isEnabled: { type: Boolean, default: true },
        expiryDays: { type: Number, default: 30 },
    },
    { timestamps: true }
);

// ScratchCard Schema
const ScratchCardSchema: Schema = new Schema(
    {
        userId: { type: String, required: true },
        bookingId: { type: String, required: true },
        rewardId: { type: Schema.Types.ObjectId, required: true },
        title: { type: String, required: true },
        description: { type: String },
        rewardItems: [{
            itemName: { type: String, required: true },
            quantity: { type: Number, default: 1 }
        }],
        status: {
            type: String,
            enum: ['ASSIGNED', 'SCRATCHED', 'REDEEMED', 'EXPIRED'],
            default: 'ASSIGNED',
        },
        expiryDate: { type: Date, required: true },
        scratchedAt: { type: Date },
    },
    { timestamps: true }
);

async function testScratchSystem() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI as string);
        console.log('✅ Connected to MongoDB');

        // Register Models
        const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
        const ScratchReward = mongoose.models.ScratchReward || mongoose.model('ScratchReward', ScratchRewardSchema);
        const ScratchCard = mongoose.models.ScratchCard || mongoose.model('ScratchCard', ScratchCardSchema);

        // 1. Create a Test Reward
        console.log('\n🎁 Creating Test Scratch Reward...');
        const testReward = await ScratchReward.create({
            title: "Test Jackpot",
            description: "You won a test reward!",
            rewardItems: [{ itemName: "Gold Coin", quantity: 1 }],
            probability: 100,
            expiryDays: 7,
            isEnabled: true
        });
        console.log(`✅ Created Reward: ${testReward.title} (ID: ${testReward._id})`);

        // 2. Create a Test Booking (Pay Later)
        // Note: In real app, API creates this. Here we simulate DB insertion.
        console.log('\n📝 Creating Test Booking (Pay Later)...');
        const userId = `test-user-${Date.now()}`;
        const testBooking = await Booking.create({
            userId: userId,
            userName: 'Scratch Tester',
            userPhone: '+919999999999',
            userEmail: 'tester@example.com',
            pickupLocation: { address: 'Test Pickup', lat: 0, lng: 0 },
            destinationLocation: { address: 'Test Drop', lat: 0, lng: 0 },
            carType: 'Sedan',
            distance: 10,
            pricePerKm: 10,
            totalPrice: 100,
            numberOfPersons: 1,
            numberOfLuggage: 0,
            paymentMode: 'AFTER_RIDE',
            status: 'confirmed',
        });
        console.log(`✅ Created Booking: ${testBooking._id}`);

        // 3. Simulate Assignment Logic
        console.log('\n🎲 Simulating Card Assignment...');

        // Logic from assignScratchCard
        // We manually pick our test reward
        const selectedReward = testReward;

        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + selectedReward.expiryDays);

        const scratchCard = await ScratchCard.create({
            userId: userId,
            bookingId: testBooking._id.toString(),
            rewardId: selectedReward._id,
            title: selectedReward.title,
            description: selectedReward.description,
            rewardItems: selectedReward.rewardItems,
            expiryDate,
            status: 'ASSIGNED',
        });

        console.log(`✅ Scratch Card Assigned! (ID: ${scratchCard._id})`);
        console.log(`   Reward: ${scratchCard.title}`);
        console.log(`   Status: ${scratchCard.status}`);

        // 4. Verify User fetching
        console.log('\n🔍 Verifying User Fetch...');
        const userCards = await ScratchCard.find({ userId: userId });
        console.log(`✅ Found ${userCards.length} cards for user ${userId}`);

        // 5. Simulate Scratching
        console.log('\n💅 Simulating Scratch Action...');
        scratchCard.status = 'SCRATCHED';
        scratchCard.scratchedAt = new Date();
        await scratchCard.save();
        console.log(`✅ Card Scratched! Status: ${scratchCard.status}`);

        // Cleanup
        console.log('\n🧹 Cleaning up test data...');
        await ScratchCard.deleteOne({ _id: scratchCard._id });
        await Booking.deleteOne({ _id: testBooking._id });
        await ScratchReward.deleteOne({ _id: testReward._id });
        console.log('✅ Cleanup complete');

    } catch (error) {
        console.error('❌ Error during test:', error);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Disconnected from MongoDB');
        process.exit(0);
    }
}

testScratchSystem();
