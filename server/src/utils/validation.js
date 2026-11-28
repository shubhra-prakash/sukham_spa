/**
 * Escape user-provided strings before embedding inside HTML email templates.
 */
export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Normalize and validate an Indian mobile number (10 digits, optional +91/0 prefix).
 */
export function normalizeIndianPhone(rawPhone = '') {
  const digits = String(rawPhone).replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  return null;
}

export function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function validateBookingPayload(body = {}) {
  const errors = [];
  const name = String(body.name || '').trim();
  const phone = normalizeIndianPhone(body.phone);
  const email = String(body.email || '').trim();
  const serviceName = String(body.serviceName || '').trim();
  const duration = String(body.duration || '').trim();
  const price = Number(body.price || 0);
  const visitType = String(body.visitType || 'Patia Spa Sanctuary').trim();
  const date = String(body.date || '').trim();
  const timeSlot = String(body.timeSlot || '').trim();
  const notes = String(body.notes || '').trim().slice(0, 500);

  if (name.length < 2) errors.push('Please enter your full name (at least 2 characters).');
  if (!phone) errors.push('Please enter a valid 10-digit Indian mobile number.');
  if (email && !isValidEmail(email)) errors.push('Please enter a valid email address.');
  if (!serviceName) errors.push('Please select a therapy or spa package.');
  if (!duration) errors.push('Please choose a session duration.');
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push('Please select a valid appointment date.');
  if (!timeSlot) errors.push('Please select a preferred time slot.');

  return {
    valid: errors.length === 0,
    errors,
    data: {
      name,
      phone,
      email,
      serviceName,
      duration,
      price,
      visitType,
      date,
      timeSlot,
      notes,
    },
  };
}

export function validateFeedbackPayload(body = {}) {
  const errors = [];
  const name = String(body.name || '').trim();
  const phone = body.phone ? normalizeIndianPhone(body.phone) : null;
  const rating = Number(body.rating);
  const therapy = String(body.therapy || 'General Experience').trim();
  const message = String(body.message || '').trim().slice(0, 1000);

  if (name.length < 2) errors.push('Please enter your name.');
  if (body.phone && !phone) errors.push('Please enter a valid 10-digit mobile number or leave it blank.');
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push('Please select a rating between 1 and 5.');
  if (message.length < 5) errors.push('Please share a brief comment (at least 5 characters).');

  return {
    valid: errors.length === 0,
    errors,
    data: { name, phone, rating, therapy, message },
  };
}
