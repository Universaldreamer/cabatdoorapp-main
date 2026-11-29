// app/api/admin/stats/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Booking from '@/models/Booking';
import CarType from '@/models/CarType';
import Advertisement from '@/models/Advertisement';
import { requireAdmin } from '@/lib/authMiddleware';

export async function GET(req: NextRequest) {
  try {
    const authResult = await requireAdmin(req);
    if (authResult instanceof NextResponse) {
      return authResult;
    }

    await dbConnect();

    // Get counts
    const [
      totalUsers,
      totalBookings,
      totalCarTypes,
      totalAdvertisements,
      pendingBookings,
      completedBookings,
      activeUsers,
    ] = await Promise.all([
      User.countDocuments(),
      Booking.countDocuments(),
      CarType.countDocuments(),
      Advertisement.countDocuments(),
      Booking.countDocuments({ status: 'pending' }),
      Booking.countDocuments({ status: 'completed' }),
      User.countDocuments({ isActive: true }),
    ]);

    // Get recent bookings - FIXED with type assertion
    const recentBookings = await (Booking as any).find()
      .sort({ createdAt: -1 })
      .limit(5);

    // Calculate total revenue
    const revenueData = await (Booking as any).aggregate([
      { $match: { status: { $in: ['completed', 'confirmed'] } } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalPrice' },
        },
      },
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    // Get booking trends (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const bookingTrends = await (Booking as any).aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
          revenue: { $sum: '$totalPrice' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return NextResponse.json({
      success: true,
      data: {
        counts: {
          totalUsers,
          totalBookings,
          totalCarTypes,
          totalAdvertisements,
          pendingBookings,
          completedBookings,
          activeUsers,
        },
        totalRevenue,
        recentBookings,
        bookingTrends,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch stats',
      },
      { status: 500 }
    );
  }
}