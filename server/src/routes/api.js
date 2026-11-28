import { Router } from 'express';
import crypto from 'crypto';
import { validateBookingPayload, validateFeedbackPayload } from '../utils/validation.js';
import { sendBookingEmails, sendFeedbackEmail } from '../services/mailer.js';

const router = Router();

function createRef(prefix) {
  return `${prefix}-${crypto.randomInt(1000, 9999)}`;
}

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'Sukham Spa Patia Booking API',
    timestamp: new Date().toISOString(),
  });
});

router.post('/bookings', async (req, res) => {
  const { valid, errors, data } = validateBookingPayload(req.body);
  if (!valid) {
    return res.status(400).json({ success: false, errors });
  }

  const referenceId = createRef('SKM-PAT');
  const whatsappNumber = process.env.PATIA_WHATSAPP || '919861199309';

  const whatsappText = [
    `Hello Sukham Spa Patia! I would like to confirm my appointment:`,
    `Ref: ${referenceId}`,
    `Name: ${data.name}`,
    `Phone: +91 ${data.phone}`,
    `Therapy: ${data.serviceName} (${data.duration})`,
    `Est. Rate: ₹${data.price}`,
    `Visit Type: ${data.visitType}`,
    `Date & Time: ${data.date} at ${data.timeSlot}`,
    data.notes ? `Notes: ${data.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  try {
    const emailStatus = await sendBookingEmails({ referenceId, booking: data });
    return res.status(201).json({
      success: true,
      referenceId,
      whatsappUrl,
      emailStatus,
      booking: data,
    });
  } catch (error) {
    console.error('Booking email error:', error);
    return res.status(201).json({
      success: true,
      referenceId,
      whatsappUrl,
      emailStatus: {
        sent: false,
        mode: 'fallback',
        note: 'Email delivery unavailable right now; please tap Confirm on WhatsApp.',
      },
      booking: data,
    });
  }
});

router.post('/feedback', async (req, res) => {
  const { valid, errors, data } = validateFeedbackPayload(req.body);
  if (!valid) {
    return res.status(400).json({ success: false, errors });
  }

  const referenceId = createRef('SKM-FB');
  try {
    const emailStatus = await sendFeedbackEmail({ referenceId, feedback: data });
    return res.status(201).json({ success: true, referenceId, emailStatus });
  } catch (error) {
    console.error('Feedback email error:', error);
    return res.status(500).json({
      success: false,
      errors: ['Unable to send feedback right now. Please try again shortly.'],
    });
  }
});

export default router;
