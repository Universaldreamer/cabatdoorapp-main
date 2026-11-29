// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { emailTransporter } from '@/lib/email';

// Function to send admin notification email
async function sendAdminContactEmail(contactData: any) {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'robinncharles1992@gmail.com',
    to: 'robinncharles1992@gmail.com',
    subject: `📩 New Contact Form Submission - ${contactData.subject}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .contact-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .detail-row { padding: 12px 0; border-bottom: 1px solid #e5e7eb; }
          .detail-label { font-weight: bold; color: #6b7280; display: block; margin-bottom: 5px; }
          .detail-value { color: #111827; }
          .message-box { background: #eff6ff; border: 1px solid #3b82f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
          .icon { display: inline-block; margin-right: 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">📩 New Contact Form Submission</h1>
            <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">
              Received on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
            </p>
          </div>
          
          <div class="content">
            <h2 style="color: #111827; margin-top: 0;">Contact Information</h2>
            <div class="contact-details">
              <div class="detail-row">
                <span class="detail-label"><span class="icon">👤</span>Full Name</span>
                <span class="detail-value">${contactData.name}</span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label"><span class="icon">📧</span>Email Address</span>
                <span class="detail-value">
                  <a href="mailto:${contactData.email}" style="color: #3b82f6; text-decoration: none;">
                    ${contactData.email}
                  </a>
                </span>
              </div>
              
              <div class="detail-row">
                <span class="detail-label"><span class="icon">📱</span>Phone Number</span>
                <span class="detail-value">
                  <a href="tel:${contactData.phone}" style="color: #3b82f6; text-decoration: none;">
                    ${contactData.phone}
                  </a>
                </span>
              </div>
              
              <div class="detail-row" style="border-bottom: none;">
                <span class="detail-label"><span class="icon">📝</span>Subject</span>
                <span class="detail-value">${contactData.subject}</span>
              </div>
            </div>

            <h2 style="color: #111827;">Message</h2>
            <div class="message-box">
              <p style="margin: 0; white-space: pre-wrap; color: #1e40af;">
                ${contactData.message}
              </p>
            </div>

            <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 15px; border-radius: 8px; margin-top: 20px;">
              <p style="margin: 0; color: #92400e; font-size: 14px;">
                <strong>⏰ Action Required:</strong> Please respond to this inquiry as soon as possible.
              </p>
            </div>
          </div>

          <div class="footer">
            <p>This is an automated notification from your contact form.</p>
            <p style="font-size: 12px; color: #9ca3af; margin-top: 10px;">
              Cab At Door - Contact Management System
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await emailTransporter.sendMail(mailOptions);
}

// Function to send auto-reply to user
async function sendUserAutoReply(contactData: any) {
  const mailOptions = {
    from: process.env.EMAIL_USER || 'robinncharles1992@gmail.com',
    to: contactData.email,
    subject: '✅ We Received Your Message - Cab At Door',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .success-icon { font-size: 48px; margin-bottom: 10px; }
          .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
          .summary-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 20px; border-radius: 4px; margin: 20px 0; }
          .contact-info { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; border-top: 1px solid #e5e7eb; margin-top: 20px; }
          .button { background: #10b981; color: white; padding: 12px 25px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 10px 5px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="success-icon">✅</div>
            <h1 style="margin: 0;">Message Received!</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">
              Thank you for contacting Cab At Door
            </p>
          </div>
          
          <div class="content">
            <h2 style="color: #111827; margin-top: 0;">Hello ${contactData.name}! 👋</h2>
            <p style="font-size: 16px; color: #4b5563;">
              Thank you for reaching out to us! We have successfully received your message and our team will review it shortly.
            </p>

            <div class="summary-box">
              <h3 style="margin-top: 0; color: #111827;">📋 Your Message Summary</h3>
              <p style="margin: 10px 0;"><strong>Subject:</strong> ${contactData.subject}</p>
              <p style="margin: 10px 0;"><strong>Submitted on:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
              <div style="background: #f9fafb; padding: 15px; border-radius: 6px; margin-top: 15px;">
                <strong>Your Message:</strong><br/>
                <p style="margin: 10px 0 0 0; white-space: pre-wrap; color: #6b7280;">
                  ${contactData.message}
                </p>
              </div>
            </div>

            <div class="info-box">
              <h4 style="margin-top: 0; color: #1e40af;">⏰ What's Next?</h4>
              <ul style="margin: 10px 0; padding-left: 20px; color: #4b5563;">
                <li>Our team will review your inquiry within 24 hours</li>
                <li>We'll respond to you at <strong>${contactData.email}</strong></li>
                <li>For urgent matters, call us directly at <strong>+91 7654466209</strong></li>
                <li>You can also reach us via WhatsApp for instant support</li>
              </ul>
            </div>

            <div class="contact-info">
              <h4 style="margin-top: 0; color: #111827;">📞 Contact Information</h4>
              <p style="margin: 8px 0;"><strong>Phone:</strong> +91 7654466209</p>
              <p style="margin: 8px 0;"><strong>Email:</strong> info@cabatdoor.com</p>
              <p style="margin: 8px 0;"><strong>Address:</strong> House No. 25, Jagdeo Path Rukanpura Patna, 800014 Bihar</p>
              <p style="margin: 8px 0;"><strong>Available:</strong> 24/7</p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="tel:+917654466209" class="button">📞 Call Us Now</a>
              <a href="https://wa.me/917654466209" class="button" style="background: #25d366;">💬 WhatsApp</a>
            </div>

            <div style="background: #fef2f2; border: 1px solid #ef4444; padding: 15px; border-radius: 8px;">
              <p style="margin: 0; color: #991b1b; font-size: 14px;">
                <strong>⚠️ Note:</strong> This is an automated response. Please do not reply to this email. Our team will contact you directly.
              </p>
            </div>
          </div>

          <div class="footer">
            <p><strong>Cab At Door</strong> - Your Trusted Travel Partner</p>
            <p style="font-size: 12px; color: #9ca3af; margin-top: 10px;">
              © ${new Date().getFullYear()} Cab At Door. All rights reserved.
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await emailTransporter.sendMail(mailOptions);
}

// POST - Handle contact form submission
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, phone, subject, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        {
          success: false,
          error: 'All fields are required',
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid email format',
        },
        { status: 400 }
      );
    }

    const contactData = {
      name,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString(),
      timestampIST: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    console.log('📩 New contact form submission:', contactData);

    let emailsSent = false;

    // Send emails
    try {
      console.log('📧 Sending contact form emails...');

      // Send notification to admin
      await sendAdminContactEmail(contactData);
      console.log('✅ Admin notification email sent');

      // Send auto-reply to user
      await sendUserAutoReply(contactData);
      console.log('✅ User auto-reply email sent');

      emailsSent = true;
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError);
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to send emails. Please try again or contact us directly.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Contact form submitted successfully. We will get back to you soon!',
        emailsSent,
        data: contactData,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Contact form API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to process contact form',
      },
      { status: 500 }
    );
  }
}
