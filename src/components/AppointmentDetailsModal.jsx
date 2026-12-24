import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Ban,
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  Leaf,
  Loader2,
  Mail,
  Phone,
  Save,
  User,
  X,
  Zap,
} from 'lucide-react';
import {
  formatAppointmentDateLabel,
  formatAppointmentTimeLabel,
} from '../lib/whatsappService';
import { parseDateKey, parseMinutes } from '../lib/calendarDates';

/** HH:MM for the time input; empty when the stored slot is not a clock time. */
function toTimeInput(timeSlot) {
  const minutes = parseMinutes(timeSlot);
  if (minutes === null) return '';
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

/** View, reschedule or cancel a booked appointment. */
export default function AppointmentDetailsModal({ appointment, onClose, onUpdateAppointment }) {
  const [editDate, setEditDate] = useState(parseDateKey(appointment.preferredDate) || '');
  const [editTime, setEditTime] = useState(() => toTimeInput(appointment.timeSlot));
  const [editStatus, setEditStatus] = useState((appointment.status || 'pending').toLowerCase());
  const [editNotes, setEditNotes] = useState(appointment.notes || '');
  const [isSaving, setIsSaving] = useState(false);
  const [modalFeedback, setModalFeedback] = useState(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // Move focus into the dialog, and back to where it was on close
  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = dialogRef.current.querySelectorAll(
      'button:not(:disabled), input, select, textarea'
    );
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const save = async (status, successText, errorText) => {
    setIsSaving(true);
    setModalFeedback(null);
    const res = await onUpdateAppointment(appointment._id, {
      // Keep the stored values if a field is blank, e.g. an older text time slot
      preferredDate: editDate || appointment.preferredDate,
      timeSlot: editTime || appointment.timeSlot,
      status,
      notes: editNotes,
    });
    setIsSaving(false);
    if (res?.success) {
      setEditStatus(status);
      setModalFeedback({ type: 'success', text: successText });
    } else {
      setModalFeedback({ type: 'error', text: res?.error || errorText });
    }
  };

  const handleSaveDetails = (e) => {
    e.preventDefault();
    save(editStatus, 'Appointment details updated and synced.', 'Could not update appointment.');
  };

  const handleQuickCancel = () =>
    save('cancelled', 'Appointment marked as Cancelled.', 'Could not cancel appointment.');

  return (
    <div className="story-editor-modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className="story-editor-modal book-appt-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cal-details-title"
        onKeyDown={handleKeyDown}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px' }}
      >
        <div className="story-editor-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="book-appt-header-icon">
              <CalendarIcon size={20} color="#059669" />
            </div>
            <div>
              <h3 id="cal-details-title" style={{ margin: 0 }}>Appointment Details</h3>
              <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#72847A' }}>
                {formatAppointmentDateLabel(appointment.preferredDate)} •{' '}
                {formatAppointmentTimeLabel(appointment.timeSlot)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            ref={closeRef}
            className="book-appt-close-btn"
            aria-label="Close appointment details"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSaveDetails} className="book-appt-body">
          {/* Client Summary */}
          <div className="book-appt-client-card">
            <div className="book-appt-client-row">
              <span className="book-appt-meta-item">
                <User size={14} />
                <strong>{appointment.fullName}</strong>
              </span>
              <span className="book-appt-meta-item">
                <Phone size={14} />
                <span>{appointment.phone || 'No phone on file'}</span>
              </span>
            </div>
            {appointment.email && (
              <div className="book-appt-meta-item" style={{ fontSize: '0.82rem', color: '#475569' }}>
                <Mail size={13} />
                <span>{appointment.email}</span>
              </div>
            )}
            <div className="book-appt-program-line">
              <Zap size={13} color="#C27803" />
              <span>{appointment.program || 'Nutrition Consultation'}</span>
              {appointment.dietPreference && (
                <span style={{ marginLeft: '8px', color: '#047857' }}>
                  <Leaf size={12} style={{ verticalAlign: 'middle' }} /> {appointment.dietPreference}
                </span>
              )}
            </div>
          </div>

          {/* Editable Date & Time */}
          <div className="book-appt-datetime-grid">
            <div className="book-appt-field">
              <label htmlFor="cal-edit-date" className="book-appt-label">
                <CalendarIcon size={14} />
                <span>Appointment Date</span>
              </label>
              <input
                id="cal-edit-date"
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className="book-appt-input"
                required
              />
            </div>

            <div className="book-appt-field">
              <label htmlFor="cal-edit-time" className="book-appt-label">
                <Clock size={14} />
                <span>Appointment Time</span>
              </label>
              <input
                id="cal-edit-time"
                type="time"
                value={editTime}
                onChange={(e) => setEditTime(e.target.value)}
                className="book-appt-input"
                required
              />
            </div>
          </div>

          {/* Status */}
          <div className="book-appt-field">
            <label htmlFor="cal-edit-status" className="book-appt-label">
              Appointment Status
            </label>
            <select
              id="cal-edit-status"
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
              className="book-appt-input"
            >
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="contacted">Contacted</option>
            </select>
          </div>

          {/* Notes */}
          <div className="book-appt-field">
            <label htmlFor="cal-edit-notes" className="book-appt-label">
              Client / Session Notes
            </label>
            <textarea
              id="cal-edit-notes"
              rows={3}
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              className="book-appt-input"
              placeholder="Consultation goals or session notes..."
            />
          </div>

          {modalFeedback && (
            <div className={`book-appt-feedback ${modalFeedback.type}`} role="status">
              <div className="book-appt-feedback-head">
                {modalFeedback.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                <strong>{modalFeedback.text}</strong>
              </div>
            </div>
          )}

          <div className="book-appt-footer" style={{ justifyContent: 'space-between' }}>
            {editStatus !== 'cancelled' ? (
              <button
                type="button"
                onClick={handleQuickCancel}
                className="dash-btn cal-cancel-btn"
                disabled={isSaving}
              >
                <Ban size={15} />
                <span>Cancel Appointment</span>
              </button>
            ) : (
              <span />
            )}

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={onClose}
                className="dash-btn dash-btn-secondary"
                disabled={isSaving}
              >
                Close
              </button>
              <button type="submit" className="dash-btn-primary book-appt-confirm-btn" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 size={15} className="spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={15} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
