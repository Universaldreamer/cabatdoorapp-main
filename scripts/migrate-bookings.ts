// scripts/migrate-bookings.ts
// Run this once to add pickupDateTime to existing bookings
// Usage: npx ts-node scripts/migrate-bookings.ts

import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';

async function migrateBookings() {
  try {
    console.log('🔄 Connecting to database...');
    await dbConnect();
    
    console.log('📊 Fetching bookings without pickupDateTime...');
    
    // Find all bookings that don't have pickupDateTime
    const bookings = await (Booking as any).find({
      $or: [
        { pickupDateTime: { $exists: false } },
        { pickupDateTime: null }
      ]
    });
    
    console.log(`Found ${bookings.length} bookings to update`);
    
    if (bookings.length === 0) {
      console.log('✅ All bookings already have pickupDateTime');
      return;
    }
    
    // Update each booking
    let updated = 0;
    for (const booking of bookings) {
      try {
        // Use createdAt as the pickupDateTime for old bookings
        await (Booking as any).findByIdAndUpdate(booking._id, {
          $set: {
            pickupDateTime: booking.createdAt,
            emailSent: booking.emailSent || false,
            driverId: booking.driverId || null,
            driverName: booking.driverName || null,
            driverPhone: booking.driverPhone || null,
            vehicleNumber: booking.vehicleNumber || null,
            vehicleModel: booking.vehicleModel || null,
            driverAssignedAt: booking.driverAssignedAt || null,
          }
        });
        updated++;
        console.log(`✅ Updated booking: ${booking._id}`);
      } catch (error) {
        console.error(`❌ Failed to update booking ${booking._id}:`, error);
      }
    }
    
    console.log(`\n🎉 Migration complete! Updated ${updated} bookings`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrateBookings();