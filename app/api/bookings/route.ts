// app/api/bookings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { sendWhatsAppMessage, generateWhatsAppLink } from '@/lib/whatsapp';
import { notifyNewBooking } from '@/lib/notification-service';
import { assignScratchCard } from '@/lib/scratch-service';
import { formatBookingDate, formatBookingDateTime, formatBookingTime, normalizeBookingDateTime } from '@/lib/booking-date';
import { emailTransporter, buildUserConfirmationEmail, buildAdminAlertEmail } from '@/lib/email';

// Function to send admin email
async function sendAdminEmail(bookingData: any) {
  const pickupDate = formatBookingDate(bookingData.pickupDateTime);
  const pickupTime = formatBookingTime(bookingData.pickupDateTime);
  const pickupDateTime = formatBookingDateTime(bookingData.pickupDateTime);

  const mailOptions = {
    from: process.env.EMAIL_USER || 'robinncharles1992@gmail.com',
    to: 'robinncharles1992@gmail.com',
    subject: '🚗 New Cab Booking Request',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .detail-row { display: flex; padding: 12px 0; border-bottom: 1px solid #e5e7eb; }
          .detail-label { font-weight: bold; min-width: 150px; color: #6b7280; }
          .detail-value { color: #111827; }
          .location-box { background: #f0f9ff; border-left: 4px solid #3b82f6; padding: 15px; margin: 10px 0; border-radius: 4px; }
          .pickup { background: #f0fdf4; border-left-color: #10b981; }
          .destination { background: #fef2f2; border-left-color: #ef4444; }
          .price-highlight { background: #fef3c7; padding: 15px; border-radius: 8px; text-align: center; font-size: 24px; font-weight: bold; color: #92400e; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">🚗 New Booking Request</h1>
            <p style="margin: 10px 0 0 0;">Booking ID: ${bookingData.bookingId}</p>
          </div>
          
          <div class="content">
            <h2 style="color: #111827; margin-top: 0;">Customer Details</h2>
            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">👤 Name:</span>
                <span class="detail-value">${bookingData.userName}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">📱 Phone:</span>
                <span class="detail-value">${bookingData.userPhone}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">📧 Email:</span>
                <span class="detail-value">${bookingData.userEmail}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">👥 Passengers:</span>
                <span class="detail-value">${bookingData.numberOfPersons}</span>
              </div>
              <div class="detail-row" style="border-bottom: none;">
                <span class="detail-label">🧳 Luggage:</span>
                <span class="detail-value">${bookingData.numberOfLuggage}</span>
              </div>
            </div>

            <h2 style="color: #111827;">Trip Details</h2>
            <div class="location-box pickup">
              <strong>📍 Pickup Location</strong><br/>
              ${bookingData.pickupAddress}
            </div>
            <div class="location-box destination">
              <strong>🎯 Destination</strong><br/>
              ${bookingData.destinationAddress}
            </div>

            <div class="booking-details">
              <div class="detail-row">
                <span class="detail-label">🚙 Car Type:</span>
                <span class="detail-value">${bookingData.carType}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">📏 Distance:</span>
                <span class="detail-value">${bookingData.distance} km</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">📅 Pickup Date:</span>
                <span class="detail-value">${pickupDate}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">⏰ Pickup Time:</span>
                <span class="detail-value">${pickupTime}</span>
              </div>
              <div class="detail-row" style="border-bottom: none;">
                <span class="detail-label">💰 Price/km:</span>
                <span class="detail-value">₹${bookingData.pricePerKm}</span>
              </div>
            </div>

            <div class="price-highlight">
              Total Price: ₹${bookingData.totalPrice}
            </div>

            <div style="background: #eff6ff; border: 1px solid #3b82f6; padding: 15px; border-radius: 8px; margin-top: 20px;">
              <p style="margin: 0; color: #1e40af;">
                <strong>⏰ Scheduled Pickup:</strong> ${pickupDateTime}
              </p>
            </div>
          </div>

          <div class="footer">
            <p>This is an automated email from your cab booking system.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await emailTransporter.sendMail(mailOptions);
}

// Function to send user confirmation email
async function sendUserEmail(bookingData: any) {
  const pickupDate = formatBookingDate(bookingData.pickupDateTime);
  const pickupTime = formatBookingTime(bookingData.pickupDateTime);
  const pickupDateTime = formatBookingDateTime(bookingData.pickupDateTime);

  const mailOptions = {
    from: process.env.EMAIL_USER || 'robinncharles1992@gmail.com',
    to: bookingData.userEmail,
    subject: '✅ Booking Confirmation - Your Ride is Confirmed!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .success-badge { background: #10b981; color: white; padding: 10px 20px; border-radius: 20px; display: inline-block; margin: 10px 0; }
          .booking-summary { background: white; padding: 25px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .detail-row { padding: 12px 0; border-bottom: 1px solid #e5e7eb; }
          .detail-label { font-weight: bold; color: #6b7280; }
          .detail-value { color: #111827; margin-top: 5px; }
          .location-card { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-left: 4px solid #3b82f6; padding: 15px; margin: 15px 0; border-radius: 4px; }
          .price-box { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0; }
          .price-amount { font-size: 32px; font-weight: bold; color: #92400e; }
          .info-box { background: #eff6ff; border: 1px solid #3b82f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .button { background: #10b981; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 10px 5px; font-weight: bold; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; border-top: 1px solid #e5e7eb; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">✅ Booking Confirmed!</h1>
            <div class="success-badge">Your ride is confirmed</div>
            <p style="margin: 10px 0 0 0;">Booking ID: <strong>${bookingData.bookingId}</strong></p>
          </div>
          
          <div class="content">
            <h2 style="color: #111827; margin-top: 0;">Hello ${bookingData.userName}! 👋</h2>
            <p style="font-size: 16px; color: #4b5563;">
              Thank you for choosing our service! Your cab booking has been confirmed and our team will contact you shortly.
            </p>

            <div class="booking-summary">
              <h3 style="margin-top: 0; color: #111827;">📋 Your Trip Details</h3>
              
              <div class="location-card">
                <strong style="color: #1e40af;">📍 Pickup Location</strong><br/>
                <span style="font-size: 15px;">${bookingData.pickupAddress}</span>
              </div>

              <div class="location-card">
                <strong style="color: #1e40af;">🎯 Drop Location</strong><br/>
                <span style="font-size: 15px;">${bookingData.destinationAddress}</span>
              </div>

              <div class="detail-row">
                <div class="detail-label">🚙 Vehicle Type</div>
                <div class="detail-value">${bookingData.carType}</div>
              </div>

              <div class="detail-row">
                <div class="detail-label">📏 Distance</div>
                <div class="detail-value">${bookingData.distance} km</div>
              </div>

              <div class="detail-row">
                <div class="detail-label">📅 Pickup Date</div>
                <div class="detail-value">${pickupDate}</div>
              </div>

              <div class="detail-row">
                <div class="detail-label">⏰ Pickup Time</div>
                <div class="detail-value">${pickupTime}</div>
              </div>

              <div class="detail-row">
                <div class="detail-label">👥 Passengers</div>
                <div class="detail-value">${bookingData.numberOfPersons} person(s)</div>
              </div>

              <div class="detail-row" style="border-bottom: none;">
                <div class="detail-label">🧳 Luggage</div>
                <div class="detail-value">${bookingData.numberOfLuggage} bag(s)</div>
              </div>
            </div>

            <div class="price-box">
              <div style="color: #92400e; font-size: 16px; margin-bottom: 10px;">Total Fare</div>
              <div class="price-amount">₹${bookingData.totalPrice}</div>
            </div>

            <div class="info-box">
              <h4 style="margin-top: 0; color: #1e40af;">📱 Next Steps:</h4>
              <p style="margin: 0 0 12px 0; color: #1e40af;">
                <strong>Scheduled Pickup:</strong> ${pickupDateTime}
              </p>
              <ul style="margin: 10px 0; padding-left: 20px; color: #4b5563;">
                <li>Our team will contact you on <strong>${bookingData.userPhone}</strong> within 15 minutes</li>
                <li>You'll receive driver details via WhatsApp</li>
                <li>10% advance payment required for confirmation</li>
                <li>Balance payment can be made to the driver</li>
              </ul>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="tel:${bookingData.userPhone}" class="button">📞 Call Us</a>
              <a href="https://wa.me/91${bookingData.userPhone}" class="button" style="background: #25d366;">💬 WhatsApp</a>
            </div>

            <div style="background: #fef2f2; border: 1px solid #ef4444; padding: 15px; border-radius: 8px; margin-top: 20px;">
              <p style="margin: 0; color: #991b1b; font-size: 14px;">
                <strong>⚠️ Important:</strong> Toll charges, parking fees, and state taxes are not included in the fare.
              </p>
            </div>
          </div>

          <div class="footer">
            <p><strong>Need help?</strong> Contact us at robinncharles1992@gmail.com</p>
            <p style="font-size: 12px; color: #9ca3af;">
              This is an automated confirmation email. Please do not reply to this email.
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await emailTransporter.sendMail(mailOptions);
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const searchParams = req.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');

    const query: any = {};
    if (userId) query.userId = userId;
    if (status) query.status = status;

    const bookings = await (Booking as any).find(query).sort({ createdAt: -1 }).lean();

    // Handle missing fields for backward compatibility
    const processedBookings = bookings.map((booking: any) => ({
      ...booking,
      pickupDateTime: booking.pickupDateTime || booking.createdAt,
      emailSent: booking.emailSent || false,
      driverId: booking.driverId || null,
      driverName: booking.driverName || null,
      driverPhone: booking.driverPhone || null,
      vehicleNumber: booking.vehicleNumber || null,
      vehicleModel: booking.vehicleModel || null,
      driverAssignedAt: booking.driverAssignedAt || null,
    }));

    return NextResponse.json({
      success: true,
      data: processedBookings,
    });
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch bookings',
      },
      { status: 500 }
    );
  }
}

// POST - Create new booking
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();

    const {
      userId,
      userName,
      userPhone,
      userEmail,
      pickupLocation,
      destinationLocation,
      carType,
      distance,
      pricePerKm,
      totalPrice,
      numberOfPersons = 1,
      numberOfLuggage = 0,
      pickupDateTime,
      advancePayment,
      tripType,
      paymentMode = 'NOW', // Default to NOW
    } = body;

    // Validate required fields
    if (
      !userId ||
      !userName ||
      !userPhone ||
      !userEmail ||
      !pickupLocation?.address ||
      !destinationLocation?.address ||
      !carType ||
      !distance ||
      !pricePerKm ||
      !totalPrice
    ) {
      return NextResponse.json(
        {
          success: false,
          error: 'All required booking details are missing',
        },
        { status: 400 }
      );
    }

    // Validate coordinates
    if (typeof pickupLocation.lat !== 'number' || typeof pickupLocation.lng !== 'number') {
      return NextResponse.json(
        {
          success: false,
          error: 'Valid pickup coordinates are required',
        },
        { status: 400 }
      );
    }

    if (typeof destinationLocation.lat !== 'number' || typeof destinationLocation.lng !== 'number') {
      return NextResponse.json(
        {
          success: false,
          error: 'Valid destination coordinates are required',
        },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await (Booking as any).create({
      userId,
      userName,
      userPhone,
      userEmail,
      pickupLocation,
      destinationLocation,
      carType,
      distance: parseFloat(distance),
      pricePerKm: parseFloat(pricePerKm),
      totalPrice: parseFloat(totalPrice),
      numberOfPersons: parseInt(numberOfPersons),
      numberOfLuggage: parseInt(numberOfLuggage),
      pickupDateTime: normalizeBookingDateTime(pickupDateTime),
      advancePayment: advancePayment ? parseFloat(advancePayment) : 0,
      tripType: tripType || 'oneWay',
      status: paymentMode === 'AFTER_RIDE' ? 'confirmed' : 'pending', // Confirm if Pay Later
      paymentMode,
      whatsappMessageSent: false,
      emailSent: false,
    });

    // Assign Scratch Card for Pay Later (since it is considered confirmed)
    let scratchCard = null;
    if (paymentMode === 'AFTER_RIDE') {
      try {
        scratchCard = await assignScratchCard(userId, booking._id.toString());
      } catch (err) {
        console.error("Failed to assign scratch card:", err);
      }
    }

    let whatsappLink = '';
    let emailsSent = false;

    // Prepare booking data for emails
    const bookingEmailData = {
      bookingId: booking._id.toString(),
      userName,
      userPhone,
      userEmail,
      pickupAddress: pickupLocation.address,
      destinationAddress: destinationLocation.address,
      carType,
      distance,
      pricePerKm,
      totalPrice,
      numberOfPersons,
      numberOfLuggage,
      pickupDateTime: normalizeBookingDateTime(pickupDateTime),
      tripType: tripType || 'oneWay',
    };

    // Send emails (admin + user)
    try {
      console.log('📧 Sending booking confirmation emails...');

      // Send admin email
      await sendAdminEmail(bookingEmailData);
      console.log('✅ Admin email sent successfully');

      // Send user confirmation email
      await sendUserEmail(bookingEmailData);
      console.log('✅ User confirmation email sent successfully');

      emailsSent = true;

      // Update booking with email status
      await (Booking as any).findByIdAndUpdate(booking._id, {
        emailSent: true,
      });
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError);
      // Continue even if email fails
    }

    // Send WhatsApp message - FIXED: Added userEmail field
    try {
      const whatsappDetails = {
        userName,
        userPhone,
        userEmail, // Added this required field
        pickupAddress: pickupLocation.address,
        destinationAddress: destinationLocation.address,
        carType,
        distance,
        totalPrice,
        bookingId: booking._id.toString(),
        numberOfPersons,
        numberOfLuggage,
        pricePerKm,
      };

      const whatsappSent = await sendWhatsAppMessage(whatsappDetails);

      if (whatsappSent) {
        await (Booking as any).findByIdAndUpdate(booking._id, {
          whatsappMessageSent: true,
        });
      }

      // Generate WhatsApp link for frontend
      whatsappLink = generateWhatsAppLink(whatsappDetails);
    } catch (whatsappError) {
      console.error('WhatsApp sending failed:', whatsappError);
      // Continue even if WhatsApp fails
    }

    // Send push notifications
    try {
      console.log('📱 Sending push notifications...');
      await notifyNewBooking({
        bookingId: booking._id.toString(),
        userId,
        userName,
        pickupAddress: pickupLocation.address,
        destinationAddress: destinationLocation.address,
        carType,
        totalPrice,
      });
      console.log('✅ Push notifications sent successfully');
    } catch (notificationError) {
      console.error('❌ Push notification failed:', notificationError);
      // Continue even if notification fails
    }

    return NextResponse.json(
      {
        success: true,
        data: booking,
        whatsappLink,
        emailsSent,
        scratchCard, // Return scratch card
        message: 'Booking created successfully. Confirmation emails sent!',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to create booking',
      },
      { status: 500 }
    );
  }
}
