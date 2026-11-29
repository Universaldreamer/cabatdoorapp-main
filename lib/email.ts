import nodemailer from 'nodemailer';

export const emailTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'robinncharles1992@gmail.com',
    pass: process.env.EMAIL_PASS || 'xijy aspe nicd qmfl',
  },
});

// ─── Shared layout wrapper ────────────────────────────────────────────────────
function layout(body: string, previewText = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>CabAtDoor</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:#f1f5f9;font-family:'Inter',Arial,sans-serif;color:#0f172a;-webkit-font-smoothing:antialiased}
    a{color:inherit;text-decoration:none}
    img{border:0;display:block}
  </style>
</head>
<body style="background:#f1f5f9;padding:32px 16px">
  ${previewText ? `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${previewText}&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌</div>` : ''}
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
    <tr><td align="center">
      <table width="100%" style="max-width:600px" cellpadding="0" cellspacing="0" role="presentation">

        <!-- Logo bar -->
        <tr><td style="padding-bottom:20px;text-align:center">
          <table cellpadding="0" cellspacing="0" role="presentation" style="margin:0 auto">
            <tr>
              <td style="background:#111827;border-radius:12px;padding:10px 20px">
                <span style="font-size:18px;font-weight:900;color:#f59e0b;letter-spacing:-0.02em">CabAtDoor</span>
                <span style="font-size:10px;color:rgba(255,255,255,0.4);font-weight:600;text-transform:uppercase;letter-spacing:0.15em;margin-left:10px">Premium Cab Service</span>
              </td>
            </tr>
          </table>
        </td></tr>

        <!-- Card -->
        <tr><td style="background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,0.08);border:1px solid #e2e8f0">
          ${body}
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:24px 0;text-align:center">
          <p style="font-size:12px;color:#94a3b8;margin-bottom:6px">CabAtDoor · Jagdeo Path, Patna, Bihar 800014</p>
          <p style="font-size:12px;color:#94a3b8">+91-7654466209 · info@cabatdoor.com</p>
          <p style="font-size:11px;color:#cbd5e1;margin-top:12px">This is an automated email. Please do not reply.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ─── Shared components ────────────────────────────────────────────────────────
function header(title: string, subtitle: string, color = '#111827') {
  return `
  <tr><td style="background:${color};padding:32px 32px 28px">
    <p style="font-size:10px;font-weight:700;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:0.2em;margin-bottom:10px">CabAtDoor</p>
    <h1 style="font-size:26px;font-weight:900;color:#ffffff;letter-spacing:-0.02em;margin-bottom:8px;line-height:1.2">${title}</h1>
    <p style="font-size:14px;color:rgba(255,255,255,0.75);font-weight:500">${subtitle}</p>
  </td></tr>`;
}

function sectionLabel(text: string) {
  return `<p style="font-size:9px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.2em;margin-bottom:10px">${text}</p>`;
}

function detailRow(label: string, value: string, last = false) {
  return `
  <tr>
    <td style="padding:10px 0;${last ? '' : 'border-bottom:1px solid #f1f5f9'}">
      <span style="font-size:11px;font-weight:600;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em">${label}</span>
      <p style="font-size:13px;font-weight:600;color:#0f172a;margin-top:3px">${value}</p>
    </td>
  </tr>`;
}

function routeBlock(pickup: string, dropoff: string) {
  return `
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;overflow:hidden;margin-bottom:20px">
    <tr><td style="padding:16px 20px;border-bottom:1px solid #e2e8f0">
      <table cellpadding="0" cellspacing="0" role="presentation">
        <tr>
          <td style="width:10px;vertical-align:top;padding-top:3px">
            <div style="width:10px;height:10px;border-radius:50%;border:2px solid #10b981;background:#ffffff"></div>
          </td>
          <td style="padding-left:12px">
            <p style="font-size:9px;font-weight:700;color:#10b981;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:3px">Pickup</p>
            <p style="font-size:13px;font-weight:600;color:#0f172a">${pickup}</p>
          </td>
        </tr>
      </table>
    </td></tr>
    <tr><td style="padding:16px 20px">
      <table cellpadding="0" cellspacing="0" role="presentation">
        <tr>
          <td style="width:10px;vertical-align:top;padding-top:3px">
            <div style="width:10px;height:10px;border-radius:50%;border:2px solid #f43f5e;background:#ffffff"></div>
          </td>
          <td style="padding-left:12px">
            <p style="font-size:9px;font-weight:700;color:#f43f5e;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:3px">Drop-off</p>
            <p style="font-size:13px;font-weight:600;color:#0f172a">${dropoff}</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>`;
}

function priceBar(label: string, amount: string | number) {
  return `
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#111827;border-radius:12px;margin-top:4px">
    <tr>
      <td style="padding:16px 20px">
        <p style="font-size:9px;font-weight:700;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:0.2em;margin-bottom:4px">${label}</p>
      </td>
      <td style="padding:16px 20px;text-align:right">
        <p style="font-size:24px;font-weight:900;color:#f59e0b;letter-spacing:-0.02em">₹${amount}</p>
      </td>
    </tr>
  </table>`;
}

function gridCell(label: string, value: string) {
  return `
  <td style="width:33.33%;padding:4px">
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0">
      <tr><td style="padding:12px">
        <p style="font-size:9px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px">${label}</p>
        <p style="font-size:12px;font-weight:700;color:#0f172a">${value}</p>
      </td></tr>
    </table>
  </td>`;
}

// ─── User booking confirmation email ─────────────────────────────────────────
export function buildUserConfirmationEmail(data: {
  userName: string;
  bookingId: string;
  pickupAddress: string;
  destinationAddress: string;
  carType: string;
  distance: number | string;
  pickupDate: string;
  pickupTime: string;
  numberOfPersons: number | string;
  numberOfLuggage: number | string;
  totalPrice: number | string;
  userPhone: string;
}) {
  const body = `
  ${header('Booking Confirmed!', `Hi ${data.userName}, your ride has been booked successfully.`, '#059669')}

  <!-- Status badge -->
  <tr><td style="background:#f0fdf4;padding:14px 32px;border-bottom:1px solid #dcfce7">
    <table cellpadding="0" cellspacing="0" role="presentation">
      <tr>
        <td style="background:#dcfce7;border-radius:6px;padding:4px 12px">
          <span style="font-size:10px;font-weight:700;color:#15803d;text-transform:uppercase;letter-spacing:0.1em">✓ Confirmed</span>
        </td>
        <td style="padding-left:12px">
          <span style="font-size:11px;color:#6b7280;font-weight:500">Booking ID: <strong style="color:#0f172a;font-family:monospace">${data.bookingId}</strong></span>
        </td>
      </tr>
    </table>
  </td></tr>

  <!-- Body -->
  <tr><td style="padding:28px 32px">

    ${sectionLabel('Route')}
    ${routeBlock(data.pickupAddress, data.destinationAddress)}

    ${sectionLabel('Trip Details')}
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-bottom:20px">
      <tr>
        ${gridCell('Vehicle', data.carType)}
        ${gridCell('Distance', `${data.distance} km`)}
        ${gridCell('Passengers', `${data.numberOfPersons}`)}
      </tr>
      <tr>
        ${gridCell('Date', data.pickupDate)}
        ${gridCell('Time', data.pickupTime)}
        ${gridCell('Luggage', `${data.numberOfLuggage}`)}
      </tr>
    </table>

    ${sectionLabel('Payment')}
    ${priceBar('Total Fare', data.totalPrice)}

    <!-- Next steps -->
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#eff6ff;border-radius:12px;border:1px solid #bfdbfe;margin-top:20px">
      <tr><td style="padding:18px 20px">
        <p style="font-size:11px;font-weight:700;color:#1d4ed8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px">What happens next?</p>
        <p style="font-size:13px;color:#1e40af;margin-bottom:6px">• Our team will call you on <strong>${data.userPhone}</strong> within 15 minutes</p>
        <p style="font-size:13px;color:#1e40af;margin-bottom:6px">• Driver details will be shared via WhatsApp</p>
        <p style="font-size:13px;color:#1e40af">• Balance payment can be made to the driver after the ride</p>
      </td></tr>
    </table>

    <!-- Warning -->
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#fff7ed;border-radius:12px;border:1px solid #fed7aa;margin-top:12px">
      <tr><td style="padding:14px 18px">
        <p style="font-size:12px;color:#c2410c;font-weight:500">⚠️ Toll charges, parking fees, and state taxes are not included in the fare.</p>
      </td></tr>
    </table>

  </td></tr>`;

  return layout(body, `Your CabAtDoor booking is confirmed — ₹${data.totalPrice}`);
}

// ─── Admin new booking alert email ───────────────────────────────────────────
export function buildAdminAlertEmail(data: {
  bookingId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupAddress: string;
  destinationAddress: string;
  carType: string;
  distance: number | string;
  pickupDate: string;
  pickupTime: string;
  numberOfPersons: number | string;
  numberOfLuggage: number | string;
  pricePerKm: number | string;
  totalPrice: number | string;
}) {
  const body = `
  ${header('New Booking Request', `A new cab booking has been placed and requires attention.`, '#111827')}

  <!-- Meta strip -->
  <tr><td style="background:#f8fafc;padding:14px 32px;border-bottom:1px solid #e2e8f0">
    <table cellpadding="0" cellspacing="0" role="presentation">
      <tr>
        <td style="background:#fef3c7;border-radius:6px;padding:4px 12px">
          <span style="font-size:10px;font-weight:700;color:#92400e;text-transform:uppercase;letter-spacing:0.1em">⏳ Pending</span>
        </td>
        <td style="padding-left:12px">
          <span style="font-size:11px;color:#6b7280;font-weight:500">ID: <strong style="color:#0f172a;font-family:monospace">${data.bookingId}</strong></span>
        </td>
      </tr>
    </table>
  </td></tr>

  <tr><td style="padding:28px 32px">

    ${sectionLabel('Customer')}
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:20px">
      <tbody>
        ${detailRow('Name', data.userName)}
        ${detailRow('Phone', data.userPhone)}
        ${detailRow('Email', data.userEmail, true)}
      </tbody>
    </table>

    ${sectionLabel('Route')}
    ${routeBlock(data.pickupAddress, data.destinationAddress)}

    ${sectionLabel('Trip Details')}
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-bottom:20px">
      <tr>
        ${gridCell('Vehicle', data.carType)}
        ${gridCell('Distance', `${data.distance} km`)}
        ${gridCell('Passengers', `${data.numberOfPersons}`)}
      </tr>
      <tr>
        ${gridCell('Date', data.pickupDate)}
        ${gridCell('Time', data.pickupTime)}
        ${gridCell('Luggage', `${data.numberOfLuggage}`)}
      </tr>
    </table>

    ${sectionLabel('Pricing')}
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:8px">
      <tbody>
        ${detailRow('Rate per km', `₹${data.pricePerKm}`)}
        ${detailRow('Distance', `${data.distance} km`, true)}
      </tbody>
    </table>
    ${priceBar('Total Fare', data.totalPrice)}

  </td></tr>`;

  return layout(body, `New booking from ${data.userName} — ₹${data.totalPrice}`);
}

// ─── Generic template (kept for backward compat) ─────────────────────────────
export function renderEmailTemplate({
  title,
  subtitle = '',
  contentHtml,
  accentColor = '#111827',
}: {
  title: string;
  subtitle?: string;
  contentHtml: string;
  accentColor?: string;
  companyName?: string;
  footerText?: string;
}) {
  const body = `
  ${header(title, subtitle, accentColor)}
  <tr><td style="padding:28px 32px">${contentHtml}</td></tr>`;
  return layout(body);
}
