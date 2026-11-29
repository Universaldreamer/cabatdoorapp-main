// lib/whatsapp.ts

const WHATSAPP_API_TOKEN = process.env.WHATSAPP_API_TOKEN || '';
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || '';
const ADMIN_WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || WHATSAPP_PHONE_NUMBER_ID;

export interface BookingDetails {
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupAddress: string;
  destinationAddress: string;
  carType: string;
  distance: number;
  totalPrice: number;
  bookingId: string;
  numberOfPersons?: number;
  numberOfLuggage?: number;
  pricePerKm?: number;
}

export async function sendWhatsAppMessage(booking: BookingDetails): Promise<boolean> {
  try {
    // If WhatsApp Business API is not configured, return false
    if (!WHATSAPP_API_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
      console.log('WhatsApp Business API not configured. Skipping message send.');
      return false;
    }

    // Remove any non-numeric characters from user phone
    const userPhone = booking.userPhone.replace(/\D/g, '');
    
    // Format the message to user
    const message = `
🚖 *Booking Confirmation*

Hello ${booking.userName}!

Your cab has been booked successfully.

📍 *Pickup:* ${booking.pickupAddress}
📍 *Destination:* ${booking.destinationAddress}
🚗 *Car Type:* ${booking.carType}
📏 *Distance:* ${booking.distance.toFixed(2)} km
💰 *Total Price:* ₹${booking.totalPrice.toFixed(2)}

*Booking ID:* ${booking.bookingId}

Thank you for choosing our service!
    `.trim();

    // Using WhatsApp Business API to send to USER
    const url = `https://graph.facebook.com/v17.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WHATSAPP_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: userPhone,
        type: 'text',
        text: {
          body: message,
        },
      }),
    });

    const data = await response.json();

    if (data.messages && data.messages.length > 0) {
      console.log('WhatsApp message sent to user successfully:', data);
      return true;
    }

    console.log('WhatsApp message send failed:', data);
    return false;
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    return false;
  }
}

// Function to generate WhatsApp link that opens chat with ADMIN (with booking details)
export function generateWhatsAppLink(booking: BookingDetails): string {
  if (!ADMIN_WHATSAPP_NUMBER) {
    console.error('Admin WhatsApp number not configured');
    return '';
  }

  // Remove any non-numeric characters from admin number
  const adminPhone = ADMIN_WHATSAPP_NUMBER.replace(/\D/g, '');
  
  // Format the message that will be pre-filled for admin
  const message = `🚖 New Booking Request

Booking ID: ${booking.bookingId}

Customer Details:
👤 Name: ${booking.userName}
📱 Phone: ${booking.userPhone}
📧 Email: ${booking.userEmail}
👥 Passengers: ${booking.numberOfPersons || 1}
🧳 Luggage: ${booking.numberOfLuggage || 0}

Trip Details:
📍 Pickup: ${booking.pickupAddress}
🎯 Destination: ${booking.destinationAddress}
🚗 Car Type: ${booking.carType}
📏 Distance: ${booking.distance} km
💵 Total Price: ₹${booking.totalPrice}

Please contact the customer to confirm the booking.`;

  return `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
}

// Function to generate simple admin contact link (without booking details)
export function generateAdminContactLink(): string {
  if (!ADMIN_WHATSAPP_NUMBER) {
    console.error('Admin WhatsApp number not configured');
    return '';
  }

  const adminPhone = ADMIN_WHATSAPP_NUMBER.replace(/\D/g, '');
  const message = `Hello! I need assistance with cab booking.`;
  
  return `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
}