/**
 * Frontend service for formatting and sending automated WhatsApp appointment messages
 * via the /api/send-whatsapp serverless endpoint.
 */

const PRACTITIONER_WA_KEY = 'shivangi_practitioner_whatsapp_number';

export function getSavedPractitionerWhatsApp() {
  try {
    return localStorage.getItem(PRACTITIONER_WA_KEY) || '';
  } catch {
    return '';
  }
}

export function savePractitionerWhatsApp(phone) {
  try {
    localStorage.setItem(PRACTITIONER_WA_KEY, (phone || '').trim());
  } catch {
    // Ignore storage quota errors
  }
}

export function normalizeWhatsAppPhone(phone) {
  if (!phone) return '';
  const trimmed = String(phone).trim();
  const digits = trimmed.replace(/[^\d]/g, '');
  if (!digits) return '';
  if (digits.length === 10 && !trimmed.startsWith('+')) {
    return `+91${digits}`;
  }
  return `+${digits}`;
}

export function formatAppointmentDateLabel(dateStr) {
  if (!dateStr) return '';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatAppointmentTimeLabel(timeStr) {
  if (!timeStr) return '';
  const [hStr, mStr] = String(timeStr).split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeStr;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function buildAppointmentWhatsAppMessage({
  clientName,
  program,
  appointmentDate,
  appointmentTime,
  practitionerPhone,
  notes,
}) {
  const formattedDate = formatAppointmentDateLabel(appointmentDate);
  const formattedTime = formatAppointmentTimeLabel(appointmentTime);

  const lines = [
    `Hello ${clientName || 'there'},`,
    '',
    `Your consultation appointment with *Shivangi Hun (Sports Nutritionist)* has been confirmed!`,
    '',
    `*Appointment Details:*`,
    `• *Date:* ${formattedDate}`,
    `• *Time:* ${formattedTime}`,
    `• *Program:* ${program || 'Nutrition Consultation'}`,
  ];

  if (notes && notes.trim()) {
    lines.push(`• *Notes:* ${notes.trim()}`);
  }

  if (practitionerPhone) {
    lines.push(`• *Practitioner WhatsApp:* ${normalizeWhatsAppPhone(practitionerPhone)}`);
  }

  lines.push(
    '',
    'Please reply to this message if you need to reschedule or have any questions before your session.',
    '',
    'Warm regards,',
    'Shivangi Hun Nutrition'
  );

  return lines.join('\n');
}

export async function sendAppointmentWhatsApp({
  fromNumber,
  toNumber,
  message,
  clientName,
  appointmentDate,
  appointmentTime,
}) {
  const response = await fetch('/api/send-whatsapp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fromNumber: normalizeWhatsAppPhone(fromNumber),
      toNumber: normalizeWhatsAppPhone(toNumber),
      message,
      clientName,
      appointmentDate,
      appointmentTime,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.success) {
    return {
      success: false,
      error: data.error || `Request failed with status ${response.status}`,
      errorCode: data.errorCode || 'REQUEST_FAILED',
      requiredEnvVars: data.requiredEnvVars || null,
    };
  }

  return {
    success: true,
    provider: data.provider,
    messageId: data.messageId,
    from: data.from,
    to: data.to,
    status: data.status,
  };
}
