import nodemailer from 'nodemailer';
import { escapeHtml } from '../utils/validation.js';

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port: Number(SMTP_PORT || 465),
    secure: SMTP_SECURE !== 'false',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

/**
 * Send booking notification email to Sukham Patia desk (and confirmation to guest if email provided).
 * Gracefully falls back to preview mode when SMTP credentials are not configured.
 */
export async function sendBookingEmails({ referenceId, booking }) {
  const transporter = createTransporter();
  const patiaEmail = process.env.PATIA_EMAIL || 'sukhamhealing2@gmail.com';
  const fromAddress = process.env.SMTP_FROM || `"Sukham Spa Patia" <${process.env.SMTP_USER || 'no-reply@sukham.co.in'}>`;

  const deskHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5dfd5; border-radius: 10px; overflow: hidden;">
      <div style="background: #441812; color: #FDFBF8; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Appointment Request — Sukham Spa Patia</h2>
        <p style="margin: 6px 0 0; color: #E2C28E; font-size: 14px;">Reference: ${escapeHtml(referenceId)}</p>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #222524;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #666;">Guest Name</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(booking.name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Mobile</td><td style="padding: 8px 0; font-weight: bold;">+91 ${escapeHtml(booking.phone)}</td></tr>
          ${booking.email ? `<tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;">${escapeHtml(booking.email)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #666;">Therapy</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(booking.serviceName)} (${escapeHtml(booking.duration)})</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Estimated Demo Rate</td><td style="padding: 8px 0;">₹${escapeHtml(booking.price)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Visit Type</td><td style="padding: 8px 0;">${escapeHtml(booking.visitType)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Preferred Date</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(booking.date)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Preferred Slot</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(booking.timeSlot)}</td></tr>
          ${booking.notes ? `<tr><td style="padding: 8px 0; color: #666;">Guest Notes</td><td style="padding: 8px 0;">${escapeHtml(booking.notes)}</td></tr>` : ''}
        </table>
      </div>
    </div>
  `;

  if (!transporter) {
    console.info(`[Booking Demo Mode] Ref=${referenceId} | ${booking.name} (+91${booking.phone}) -> ${booking.serviceName} on ${booking.date} at ${booking.timeSlot}`);
    return {
      sent: false,
      mode: 'demo-preview',
      recipient: patiaEmail,
      note: 'SMTP credentials not set in server/.env; logged locally and ready for WhatsApp handoff.',
    };
  }

  await transporter.sendMail({
    from: fromAddress,
    to: patiaEmail,
    replyTo: booking.email || undefined,
    subject: `[Booking ${referenceId}] ${booking.serviceName} - ${booking.name} (${booking.date})`,
    html: deskHtml,
  });

  if (booking.email) {
    const guestHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5dfd5; border-radius: 10px; overflow: hidden;">
        <div style="background: #441812; color: #FDFBF8; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px;">Appointment Request Received</h2>
          <p style="margin: 6px 0 0; color: #E2C28E; font-size: 14px;">Sukham Spa — Patia, Bhubaneswar</p>
        </div>
        <div style="padding: 24px; background: #ffffff; color: #222524; font-size: 14px; line-height: 1.6;">
          <p>Dear ${escapeHtml(booking.name)},</p>
          <p>Thank you for choosing Sukham Spa Patia. Your appointment request (<strong>${escapeHtml(referenceId)}</strong>) for <strong>${escapeHtml(booking.serviceName)} (${escapeHtml(booking.duration)})</strong> on <strong>${escapeHtml(booking.date)} at ${escapeHtml(booking.timeSlot)}</strong> has been received.</p>
          <p>Our Patia front desk will confirm your slot shortly. For immediate confirmation, call or WhatsApp us at <strong>+91 98611 99309</strong>.</p>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">Plot No-115, Gayatri Vihar, Patia Chhak, Patia, Bhubaneswar – 751024 | Open Daily 10:00 AM – 10:00 PM</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: fromAddress,
      to: booking.email,
      subject: `Your Sukham Spa Patia Request (${referenceId})`,
      html: guestHtml,
    });
  }

  return {
    sent: true,
    mode: 'smtp',
    recipient: patiaEmail,
  };
}

export async function sendFeedbackEmail({ referenceId, feedback }) {
  const transporter = createTransporter();
  const patiaEmail = process.env.PATIA_EMAIL || 'sukhamhealing2@gmail.com';
  const fromAddress = process.env.SMTP_FROM || `"Sukham Spa Patia" <${process.env.SMTP_USER || 'no-reply@sukham.co.in'}>`;

  if (!transporter) {
    console.info(`[Feedback Demo Mode] Ref=${referenceId} | ${feedback.name} (${feedback.rating}★): ${feedback.message}`);
    return { sent: false, mode: 'demo-preview', recipient: patiaEmail };
  }

  await transporter.sendMail({
    from: fromAddress,
    to: patiaEmail,
    subject: `[Guest Feedback ${referenceId}] ${feedback.rating}★ from ${feedback.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #EADFD1; border-radius: 8px;">
        <h3 style="color: #441812; margin-top: 0;">Private Guest Feedback — Patia</h3>
        <p><strong>Reference:</strong> ${escapeHtml(referenceId)}</p>
        <p><strong>Guest:</strong> ${escapeHtml(feedback.name)} ${feedback.phone ? `(+91 ${escapeHtml(feedback.phone)})` : ''}</p>
        <p><strong>Rating:</strong> ${escapeHtml(feedback.rating)} / 5</p>
        <p><strong>Therapy:</strong> ${escapeHtml(feedback.therapy)}</p>
        <p><strong>Comments:</strong><br/>${escapeHtml(feedback.message)}</p>
      </div>
    `,
  });

  return { sent: true, mode: 'smtp', recipient: patiaEmail };
}
