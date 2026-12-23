/**
 * Vercel Serverless Function: /api/send-whatsapp
 *
 * Automatically sends a WhatsApp appointment confirmation message to a client
 * using either Twilio WhatsApp API (supports dynamic `From` number entered by
 * the Practitioner) or Meta WhatsApp Cloud API.
 *
 * Required Server Environment Variables (configure in .env / Vercel Project Settings):
 *   Option A — Twilio WhatsApp API (recommended for dynamic practitioner sender number):
 *     - TWILIO_ACCOUNT_SID
 *     - TWILIO_AUTH_TOKEN
 *     - TWILIO_WHATSAPP_FROM (optional fallback if practitioner number not passed)
 *
 *   Option B — Meta WhatsApp Cloud API:
 *     - WHATSAPP_ACCESS_TOKEN
 *     - WHATSAPP_PHONE_NUMBER_ID
 */

export function normalizeE164(phone) {
  if (!phone) return '';
  const trimmed = String(phone).trim();
  const digits = trimmed.replace(/[^\d]/g, '');
  if (!digits) return '';
  // If 10-digit local Indian number without country code, default to +91
  if (digits.length === 10 && !trimmed.startsWith('+')) {
    return `+91${digits}`;
  }
  return `+${digits}`;
}

export async function processWhatsAppSend(body, env = process.env) {
  const { fromNumber, toNumber, message } = body || {};

  const normalizedTo = normalizeE164(toNumber);
  const normalizedFrom = normalizeE164(fromNumber || env.TWILIO_WHATSAPP_FROM || '');

  if (!normalizedTo || normalizedTo.length < 8) {
    return {
      status: 400,
      payload: {
        success: false,
        errorCode: 'INVALID_CLIENT_PHONE',
        error: 'Client phone number is missing or invalid. Please ensure the client has a valid WhatsApp/phone number with country code.',
      },
    };
  }

  if (!normalizedFrom || normalizedFrom.length < 8) {
    return {
      status: 400,
      payload: {
        success: false,
        errorCode: 'INVALID_SENDER_PHONE',
        error: 'Please enter a valid Practitioner WhatsApp phone number (including country code, e.g. +919876543210).',
      },
    };
  }

  if (!message || !String(message).trim()) {
    return {
      status: 400,
      payload: {
        success: false,
        errorCode: 'EMPTY_MESSAGE',
        error: 'Appointment message body cannot be empty.',
      },
    };
  }

  // Option A: Twilio WhatsApp API
  const twilioSid = env.TWILIO_ACCOUNT_SID;
  const twilioToken = env.TWILIO_AUTH_TOKEN;
  if (twilioSid && twilioToken) {
    const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`;
    const authHeader = 'Basic ' + Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');

    const formParams = new URLSearchParams();
    formParams.append('From', `whatsapp:${normalizedFrom}`);
    formParams.append('To', `whatsapp:${normalizedTo}`);
    formParams.append('Body', String(message).trim());

    const twilioRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formParams.toString(),
    });

    const twilioData = await twilioRes.json().catch(() => ({}));
    if (!twilioRes.ok) {
      return {
        status: twilioRes.status >= 400 ? twilioRes.status : 502,
        payload: {
          success: false,
          provider: 'twilio',
          errorCode: twilioData.code ? `TWILIO_${twilioData.code}` : 'TWILIO_API_ERROR',
          error: twilioData.message || 'Failed to send WhatsApp message via Twilio.',
        },
      };
    }

    return {
      status: 200,
      payload: {
        success: true,
        provider: 'twilio',
        messageId: twilioData.sid,
        from: normalizedFrom,
        to: normalizedTo,
        status: twilioData.status || 'queued',
      },
    };
  }

  // Option B: Meta WhatsApp Cloud API
  const metaToken = env.WHATSAPP_ACCESS_TOKEN;
  const metaPhoneId = env.WHATSAPP_PHONE_NUMBER_ID;
  if (metaToken && metaPhoneId) {
    const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(metaPhoneId)}/messages`;
    const metaRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${metaToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: normalizedTo.replace(/^\+/, ''),
        type: 'text',
        text: {
          preview_url: false,
          body: String(message).trim(),
        },
      }),
    });

    const metaData = await metaRes.json().catch(() => ({}));
    if (!metaRes.ok) {
      return {
        status: metaRes.status >= 400 ? metaRes.status : 502,
        payload: {
          success: false,
          provider: 'meta',
          errorCode: metaData?.error?.code ? `META_${metaData.error.code}` : 'META_API_ERROR',
          error: metaData?.error?.message || 'Failed to send WhatsApp message via Meta WhatsApp Cloud API.',
        },
      };
    }

    return {
      status: 200,
      payload: {
        success: true,
        provider: 'meta',
        messageId: metaData?.messages?.[0]?.id || null,
        from: normalizedFrom,
        to: normalizedTo,
        status: 'sent',
      },
    };
  }

  // Neither provider configured
  return {
    status: 503,
    payload: {
      success: false,
      errorCode: 'WHATSAPP_NOT_CONFIGURED',
      error:
        'WhatsApp API credentials are not configured on the server. Set TWILIO_ACCOUNT_SID & TWILIO_AUTH_TOKEN (or WHATSAPP_ACCESS_TOKEN & WHATSAPP_PHONE_NUMBER_ID) in your environment variables.',
      requiredEnvVars: [
        'TWILIO_ACCOUNT_SID',
        'TWILIO_AUTH_TOKEN',
        'WHATSAPP_ACCESS_TOKEN',
        'WHATSAPP_PHONE_NUMBER_ID',
      ],
    },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const result = await processWhatsAppSend(req.body, process.env);
    return res.status(result.status).json(result.payload);
  } catch (err) {
    return res.status(500).json({
      success: false,
      errorCode: 'INTERNAL_SERVER_ERROR',
      error: err?.message || 'Unexpected error while sending WhatsApp message.',
    });
  }
}
