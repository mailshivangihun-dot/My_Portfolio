import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Calendar,
  Clock,
  Phone,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  Send,
  Loader2,
  User,
  Zap,
  ExternalLink,
} from 'lucide-react';
import {
  buildAppointmentWhatsAppMessage,
  normalizeWhatsAppPhone,
  sendAppointmentWhatsApp,
} from '../lib/whatsappService';

const QUICK_TIME_SLOTS = ['09:00', '10:30', '12:00', '15:00', '17:00', '18:30'];

export default function BookAppointmentModal({
  isOpen,
  client,
  practitionerWhatsApp,
  onChangePractitionerWhatsApp,
  onClose,
  onAppointmentBooked,
}) {
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', title, message, requiredEnvVars? }

  // Set once this booking is saved, so trying again updates it instead of booking twice
  const savedAppointmentIdRef = useRef(null);

  useEffect(() => {
    if (isOpen && client) {
      savedAppointmentIdRef.current = null;
      setAppointmentDate(client.preferredDate || '');
      setAppointmentTime('');
      setAdditionalNotes('');
      setIsSending(false);
      setFeedback(null);
    }
  }, [isOpen, client]);

  if (!isOpen || !client) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const hasDateAndTime = Boolean(appointmentDate && appointmentTime);
  const clientPhoneNormalized = normalizeWhatsAppPhone(client.phone);
  const senderPhoneNormalized = normalizeWhatsAppPhone(practitionerWhatsApp);

  const previewMessage = hasDateAndTime
    ? buildAppointmentWhatsAppMessage({
        clientName: client.fullName,
        program: client.program,
        appointmentDate,
        appointmentTime,
        practitionerPhone: practitionerWhatsApp,
        notes: additionalNotes,
      })
    : '';

  const handleConfirmAppointment = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!hasDateAndTime) {
      setFeedback({
        type: 'error',
        title: 'Date & Time Required',
        message: 'Please select both an appointment date and time before confirming.',
      });
      return;
    }

    if (!senderPhoneNormalized || senderPhoneNormalized.length < 8) {
      setFeedback({
        type: 'error',
        title: 'Practitioner WhatsApp Number Required',
        message:
          'Please enter a valid WhatsApp phone number (with country code, e.g. +919876543210) from which the message will be sent.',
      });
      return;
    }

    if (!clientPhoneNormalized || clientPhoneNormalized.length < 8) {
      setFeedback({
        type: 'error',
        title: 'Client Phone Number Missing',
        message: `${client.fullName} does not have a valid phone number on file.`,
      });
      return;
    }

    setIsSending(true);
    try {
      // 1. Save the appointment
      let dbSaveResult = { success: true };
      if (onAppointmentBooked) {
        dbSaveResult = await onAppointmentBooked(client, {
          appointmentId: savedAppointmentIdRef.current,
          date: appointmentDate,
          time: appointmentTime,
          notes: additionalNotes.trim(),
          whatsappSent: false,
        });
        if (dbSaveResult?.appointmentId) {
          savedAppointmentIdRef.current = dbSaveResult.appointmentId;
        }
      }

      if (dbSaveResult && !dbSaveResult.success) {
        setFeedback({
          type: 'error',
          title: 'Failed to Save Appointment',
          message: dbSaveResult.error || 'Could not save appointment to the database.',
        });
        return;
      }

      // 2. Send automated WhatsApp confirmation
      const result = await sendAppointmentWhatsApp({
        fromNumber: practitionerWhatsApp,
        toNumber: client.phone,
        message: previewMessage,
        clientName: client.fullName,
        appointmentDate,
        appointmentTime,
      });

      if (!result.success) {
        setFeedback({
          type: 'error',
          title:
            result.errorCode === 'WHATSAPP_NOT_CONFIGURED'
              ? 'Appointment Saved to Calendar — WhatsApp API Not Configured'
              : 'Appointment Saved to Calendar — WhatsApp Delivery Failed',
          message: result.error,
          requiredEnvVars: result.requiredEnvVars,
        });
        return;
      }

      if (onAppointmentBooked) {
        await onAppointmentBooked(client, {
          appointmentId: savedAppointmentIdRef.current,
          whatsappSent: true,
        });
      }

      setFeedback({
        type: 'success',
        title: 'Appointment Confirmed & WhatsApp Sent!',
        message: `Appointment saved to Calendar and WhatsApp message delivered via ${result.provider === 'twilio' ? 'Twilio' : 'Meta Cloud API'} to ${result.to} from ${result.from}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        title: 'Network Error',
        message: err?.message || 'Could not reach the WhatsApp messaging service.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const fallbackWaUrl =
    hasDateAndTime && clientPhoneNormalized
      ? `https://wa.me/${clientPhoneNormalized.replace(/^\+/, '')}?text=${encodeURIComponent(previewMessage)}`
      : null;

  return (
    <div className="story-editor-modal-overlay" onClick={onClose}>
      <div
        className="story-editor-modal book-appt-modal"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px' }}
      >
        {/* Modal Header */}
        <div className="story-editor-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="book-appt-header-icon">
              <MessageCircle size={20} color="#059669" />
            </div>
            <div>
              <h3 style={{ margin: 0 }}>Book Appointment via WhatsApp</h3>
              <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#72847A' }}>
                Select a date and time to send an automated WhatsApp confirmation to the client.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="book-appt-close-btn"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleConfirmAppointment} className="book-appt-body">
          {/* Selected Client Summary */}
          <div className="book-appt-client-card">
            <div className="book-appt-client-row">
              <span className="book-appt-meta-item">
                <User size={14} />
                <strong>{client.fullName}</strong>
              </span>
              <span className="book-appt-meta-item">
                <Phone size={14} />
                <span>{client.phone || 'No phone number'}</span>
              </span>
            </div>
            <div className="book-appt-program-line">
              <Zap size={13} color="#C27803" />
              <span>{client.program || 'Nutrition Consultation'}</span>
            </div>
          </div>

          {/* Practitioner Sender WhatsApp Number */}
          <div className="book-appt-field">
            <label htmlFor="practitioner-wa-input" className="book-appt-label">
              Your WhatsApp Number (Sender) *
            </label>
            <div className="roster-phone-field">
              <Phone size={15} className="roster-phone-icon" />
              <input
                id="practitioner-wa-input"
                type="tel"
                value={practitionerWhatsApp}
                onChange={(e) => onChangePractitionerWhatsApp(e.target.value)}
                placeholder="e.g. +919876543210"
                className="book-appt-input book-appt-input-icon"
                required
              />
            </div>
            <span className="book-appt-hint">
              Include country code (e.g. +91 for India, +44 for UK). Messages will be sent from this number.
            </span>
          </div>

          {/* Date & Time Selection */}
          <div className="book-appt-datetime-grid">
            <div className="book-appt-field">
              <label htmlFor="appt-date-input" className="book-appt-label">
                <Calendar size={14} />
                <span>Appointment Date *</span>
              </label>
              <input
                id="appt-date-input"
                type="date"
                min={todayStr}
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="book-appt-input"
                required
              />
            </div>

            <div className="book-appt-field">
              <label htmlFor="appt-time-input" className="book-appt-label">
                <Clock size={14} />
                <span>Appointment Time *</span>
              </label>
              <input
                id="appt-time-input"
                type="time"
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="book-appt-input"
                required
              />
            </div>
          </div>

          {/* Quick Time Slots */}
          <div className="book-appt-quick-slots">
            <span className="book-appt-quick-label">Quick slots:</span>
            {QUICK_TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setAppointmentTime(slot)}
                className={`book-appt-slot-chip ${appointmentTime === slot ? 'active' : ''}`}
              >
                {slot}
              </button>
            ))}
          </div>

          {/* Optional Appointment Notes */}
          <div className="book-appt-field">
            <label htmlFor="appt-notes-input" className="book-appt-label">
              Session Link / Clinic Notes (Optional)
            </label>
            <input
              id="appt-notes-input"
              type="text"
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="e.g. Google Meet link or CSS Sree Kanteerava Stadium consultation room"
              className="book-appt-input"
            />
          </div>

          {/* Message Preview (shown once date & time are selected) */}
          {hasDateAndTime ? (
            <div className="book-appt-preview">
              <div className="book-appt-preview-header">
                <MessageCircle size={14} color="#059669" />
                <span>WhatsApp Message Preview</span>
              </div>
              <pre className="book-appt-preview-text">{previewMessage}</pre>
            </div>
          ) : (
            <div className="book-appt-select-prompt">
              <Calendar size={16} />
              <span>Select an appointment date and time above to preview the message and confirm.</span>
            </div>
          )}

          {/* Feedback Banner */}
          {feedback && (
            <div className={`book-appt-feedback ${feedback.type}`}>
              <div className="book-appt-feedback-head">
                {feedback.type === 'success' ? (
                  <CheckCircle size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}
                <strong>{feedback.title}</strong>
              </div>
              <p>{feedback.message}</p>
              {feedback.requiredEnvVars && (
                <div className="book-appt-env-box">
                  <span>Required server environment variables:</span>
                  <code>TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN</code>
                  <span style={{ opacity: 0.8 }}>or</span>
                  <code>WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID</code>
                </div>
              )}
              {feedback.type === 'error' && fallbackWaUrl && (
                <a
                  href={fallbackWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="book-appt-fallback-link"
                >
                  <ExternalLink size={14} />
                  <span>Open pre-filled message in WhatsApp Web</span>
                </a>
              )}
            </div>
          )}

          {/* Footer Actions */}
          <div className="book-appt-footer">
            <button
              type="button"
              onClick={onClose}
              className="dash-btn dash-btn-secondary"
              disabled={isSending}
            >
              {feedback?.type === 'success' ? 'Done' : 'Cancel'}
            </button>

            {hasDateAndTime && feedback?.type !== 'success' && (
              <button
                type="submit"
                className="dash-btn-primary book-appt-confirm-btn"
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    <span>Sending WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Confirm Appointment</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
