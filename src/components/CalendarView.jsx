import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  Mail,
  User,
  Zap,
  Leaf,
  CheckCircle,
  X,
  Save,
  Loader2,
  Ban,
  Filter,
} from 'lucide-react';
import {
  formatAppointmentDateLabel,
  formatAppointmentTimeLabel,
} from '../lib/whatsappService';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const HOURS = Array.from({ length: 15 }, (_, i) => i + 7); // 07:00 to 21:00

const STATUS_META = {
  confirmed: { label: 'Confirmed', dot: '#10b981', bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' },
  completed: { label: 'Completed', dot: '#6366f1', bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' },
  cancelled: { label: 'Cancelled', dot: '#94a3b8', bg: '#F1F5F9', text: '#475569', border: '#CBD5E1' },
  pending: { label: 'Pending', dot: '#f59e0b', bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
  contacted: { label: 'Contacted', dot: '#3b82f6', bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
};

function toDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 9999;
  const match = String(timeStr).match(/^(\d{1,2}):(\d{2})/);
  if (!match) return 9999;
  return Number(match[1]) * 60 + Number(match[2]);
}

function parseHourFromTime(timeStr) {
  if (!timeStr) return null;
  const match = String(timeStr).match(/^(\d{1,2}):(\d{2})/);
  return match ? Number(match[1]) : null;
}

function startOfWeek(dateObj) {
  const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  d.setDate(d.getDate() - d.getDay());
  return d;
}

function formatHourLabel(hour) {
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return `${h12}:00 ${period}`;
}

export default function CalendarView({ appointments = [], onUpdateAppointment }) {
  const [viewMode, setViewMode] = useState('month'); // 'month' | 'week' | 'day'
  const [cursorDate, setCursorDate] = useState(() => new Date());
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAppt, setSelectedAppt] = useState(null);

  // Modal edit form state
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editStatus, setEditStatus] = useState('confirmed');
  const [editNotes, setEditNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [modalFeedback, setModalFeedback] = useState(null);

  const todayKey = toDateKey(new Date());

  // Scheduled appointments from database (must have preferredDate YYYY-MM-DD and timeSlot)
  const scheduledAppointments = useMemo(() => {
    return appointments
      .filter((app) => Boolean(app.preferredDate && app.timeSlot))
      .filter((app) => {
        if (statusFilter === 'all') return true;
        return (app.status || 'pending').toLowerCase() === statusFilter;
      })
      .slice()
      .sort((a, b) => {
        const dateCmp = String(a.preferredDate).localeCompare(String(b.preferredDate));
        if (dateCmp !== 0) return dateCmp;
        return parseTimeToMinutes(a.timeSlot) - parseTimeToMinutes(b.timeSlot);
      });
  }, [appointments, statusFilter]);

  // Group by YYYY-MM-DD
  const apptsByDate = useMemo(() => {
    const map = {};
    for (const appt of scheduledAppointments) {
      const key = appt.preferredDate;
      if (!map[key]) map[key] = [];
      map[key].push(appt);
    }
    return map;
  }, [scheduledAppointments]);

  // Period date keys & header label
  const { periodTitle, periodAppointments, monthCells, weekDays } = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();

    if (viewMode === 'month') {
      const firstOfMonth = new Date(year, month, 1);
      const startDay = firstOfMonth.getDay();
      const gridStart = new Date(year, month, 1 - startDay);
      const cells = Array.from({ length: 42 }, (_, idx) => {
        const d = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + idx);
        return {
          date: d,
          key: toDateKey(d),
          inMonth: d.getMonth() === month,
        };
      });

      const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
      const inPeriod = scheduledAppointments.filter((a) => String(a.preferredDate).startsWith(monthPrefix));
      const title = firstOfMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      return { periodTitle: title, periodAppointments: inPeriod, monthCells: cells, weekDays: [] };
    }

    if (viewMode === 'week') {
      const wStart = startOfWeek(cursorDate);
      const days = Array.from({ length: 7 }, (_, idx) => {
        const d = new Date(wStart.getFullYear(), wStart.getMonth(), wStart.getDate() + idx);
        return { date: d, key: toDateKey(d) };
      });
      const keysSet = new Set(days.map((d) => d.key));
      const inPeriod = scheduledAppointments.filter((a) => keysSet.has(a.preferredDate));
      const endD = days[6].date;
      const startFmt = wStart.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      const endFmt = endD.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      return { periodTitle: `${startFmt} – ${endFmt}`, periodAppointments: inPeriod, monthCells: [], weekDays: days };
    }

    // Day view
    const key = toDateKey(cursorDate);
    const inPeriod = apptsByDate[key] || [];
    const title = cursorDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return { periodTitle: title, periodAppointments: inPeriod, monthCells: [], weekDays: [{ date: cursorDate, key }] };
  }, [cursorDate, viewMode, scheduledAppointments, apptsByDate]);

  // Navigation handlers
  const handleNavigate = (dir) => {
    setCursorDate((prev) => {
      if (viewMode === 'month') {
        return new Date(prev.getFullYear(), prev.getMonth() + dir, 1);
      }
      if (viewMode === 'week') {
        return new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() + dir * 7);
      }
      return new Date(prev.getFullYear(), prev.getMonth(), prev.getDate() + dir);
    });
  };

  const handleToday = () => {
    setCursorDate(new Date());
  };

  const openAppointmentModal = (appt) => {
    setSelectedAppt(appt);
    setEditDate(appt.preferredDate || '');
    setEditTime(appt.timeSlot || '');
    setEditStatus((appt.status || 'confirmed').toLowerCase());
    setEditNotes(appt.notes || '');
    setModalFeedback(null);
  };

  const handleSaveDetails = async (e) => {
    e.preventDefault();
    if (!selectedAppt || !onUpdateAppointment) return;
    setIsSaving(true);
    setModalFeedback(null);
    const res = await onUpdateAppointment(selectedAppt._id, {
      preferredDate: editDate,
      timeSlot: editTime,
      status: editStatus,
      notes: editNotes,
    });
    setIsSaving(false);
    if (res?.success) {
      setSelectedAppt((prev) =>
        prev
          ? {
              ...prev,
              preferredDate: editDate,
              timeSlot: editTime,
              status: editStatus,
              notes: editNotes,
            }
          : null
      );
      setModalFeedback({ type: 'success', text: 'Appointment details updated and synced.' });
    } else {
      setModalFeedback({ type: 'error', text: res?.error || 'Could not update appointment.' });
    }
  };

  const handleQuickCancel = async () => {
    if (!selectedAppt || !onUpdateAppointment) return;
    setIsSaving(true);
    setModalFeedback(null);
    const res = await onUpdateAppointment(selectedAppt._id, {
      preferredDate: editDate,
      timeSlot: editTime,
      status: 'cancelled',
      notes: editNotes,
    });
    setIsSaving(false);
    if (res?.success) {
      setEditStatus('cancelled');
      setSelectedAppt((prev) => (prev ? { ...prev, status: 'cancelled' } : null));
      setModalFeedback({ type: 'success', text: 'Appointment marked as Cancelled.' });
    } else {
      setModalFeedback({ type: 'error', text: res?.error || 'Could not cancel appointment.' });
    }
  };

  const renderApptPill = (appt, compact = true) => {
    const st = (appt.status || 'confirmed').toLowerCase();
    const meta = STATUS_META[st] || STATUS_META.confirmed;
    return (
      <button
        key={appt._id}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          openAppointmentModal(appt);
        }}
        className={`cal-appt-pill ${compact ? 'compact' : ''}`}
        style={{
          background: meta.bg,
          color: meta.text,
          borderColor: meta.border,
          textDecoration: st === 'cancelled' ? 'line-through' : 'none',
        }}
        title={`${formatAppointmentTimeLabel(appt.timeSlot)} • ${appt.fullName} (${meta.label})`}
      >
        <span className="cal-appt-dot" style={{ backgroundColor: meta.dot }} />
        <span className="cal-appt-time">{formatAppointmentTimeLabel(appt.timeSlot)}</span>
        <span className="cal-appt-name">{appt.fullName}</span>
      </button>
    );
  };

  return (
    <div className="dash-enquiries-view">
      {/* Banner */}
      <div className="dashboard-banner">
        <div>
          <h1 className="dashboard-title">Appointment Calendar</h1>
          <p className="dashboard-subtitle">
            View, filter, and manage scheduled client consultations across Month, Week, and Day timelines.
          </p>
        </div>

        <div className="dashboard-banner-tag">
          <CalendarIcon size={18} color="#4ade80" />
          <span>
            {periodAppointments.length} {periodAppointments.length === 1 ? 'Appointment' : 'Appointments'} in View
          </span>
        </div>
      </div>

      {/* Calendar Toolbar: Navigation, View Switcher & Status Filter */}
      <div className="cal-toolbar">
        <div className="cal-nav-group">
          <button type="button" onClick={handleToday} className="cal-today-btn">
            Today
          </button>
          <div className="cal-arrow-group">
            <button
              type="button"
              onClick={() => handleNavigate(-1)}
              className="cal-icon-btn"
              aria-label="Previous period"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(1)}
              className="cal-icon-btn"
              aria-label="Next period"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <h2 className="cal-period-title">{periodTitle}</h2>
        </div>

        <div className="cal-controls-right">
          {/* Status Filter */}
          <div className="cal-filter-wrap">
            <Filter size={14} color="#64748b" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="cal-status-select"
              aria-label="Filter appointments by status"
            >
              <option value="all">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* View Switcher */}
          <div className="cal-view-switcher" role="tablist" aria-label="Calendar View">
            {['month', 'week', 'day'].map((mode) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={`cal-view-btn ${viewMode === mode ? 'active' : ''}`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Status Legend */}
      <div className="cal-legend-bar">
        {['confirmed', 'pending', 'completed', 'cancelled'].map((st) => (
          <div key={st} className="cal-legend-item">
            <span className="cal-legend-dot" style={{ backgroundColor: STATUS_META[st].dot }} />
            <span>{STATUS_META[st].label}</span>
          </div>
        ))}
      </div>

      {/* MONTH VIEW */}
      {viewMode === 'month' && (
        <div className="cal-month-card">
          <div className="cal-month-weekdays">
            {WEEKDAYS.map((day) => (
              <div key={day} className="cal-weekday-head">
                {day}
              </div>
            ))}
          </div>

          <div className="cal-month-grid">
            {monthCells.map((cell) => {
              const dayAppts = apptsByDate[cell.key] || [];
              const isToday = cell.key === todayKey;
              return (
                <div
                  key={cell.key}
                  className={`cal-day-cell ${cell.inMonth ? '' : 'outside'} ${isToday ? 'today' : ''}`}
                  onClick={() => {
                    setCursorDate(cell.date);
                    setViewMode('day');
                  }}
                >
                  <div className="cal-day-header">
                    <span className={`cal-day-num ${isToday ? 'today-badge' : ''}`}>
                      {cell.date.getDate()}
                    </span>
                    {dayAppts.length > 0 && (
                      <span className="cal-day-count">{dayAppts.length}</span>
                    )}
                  </div>
                  <div className="cal-day-events">
                    {dayAppts.map((appt) => renderApptPill(appt, true))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WEEK VIEW */}
      {viewMode === 'week' && (
        <div className="cal-week-card">
          <div className="cal-week-grid">
            {/* Header row */}
            <div className="cal-week-corner">Time</div>
            {weekDays.map((d) => {
              const isToday = d.key === todayKey;
              return (
                <div
                  key={d.key}
                  className={`cal-week-day-head ${isToday ? 'today' : ''}`}
                  onClick={() => {
                    setCursorDate(d.date);
                    setViewMode('day');
                  }}
                >
                  <span className="cal-week-day-name">
                    {d.date.toLocaleDateString('en-IN', { weekday: 'short' })}
                  </span>
                  <span className={`cal-week-day-num ${isToday ? 'today-badge' : ''}`}>
                    {d.date.getDate()}
                  </span>
                </div>
              );
            })}

            {/* Hourly rows */}
            {HOURS.map((hour) => (
              <React.Fragment key={hour}>
                <div className="cal-time-gutter">{formatHourLabel(hour)}</div>
                {weekDays.map((d) => {
                  const slotAppts = (apptsByDate[d.key] || []).filter(
                    (a) => parseHourFromTime(a.timeSlot) === hour
                  );
                  return (
                    <div key={`${d.key}-${hour}`} className="cal-week-slot">
                      {slotAppts.map((appt) => renderApptPill(appt, true))}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* DAY VIEW */}
      {viewMode === 'day' && (
        <div className="cal-day-view-card">
          {periodAppointments.length === 0 ? (
            <div className="empty-state" style={{ padding: '48px 20px' }}>
              <CalendarIcon size={44} color="#94a3b8" style={{ marginBottom: '12px' }} />
              <h3>No Appointments Scheduled</h3>
              <p>
                There are no appointments matching the current filter for{' '}
                {cursorDate.toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
                .
              </p>
            </div>
          ) : (
            <div className="cal-day-timeline">
              {HOURS.map((hour) => {
                const hourAppts = periodAppointments.filter(
                  (a) => parseHourFromTime(a.timeSlot) === hour
                );
                return (
                  <div key={hour} className="cal-day-hour-row">
                    <div className="cal-day-hour-label">{formatHourLabel(hour)}</div>
                    <div className="cal-day-hour-content">
                      {hourAppts.map((appt) => {
                        const st = (appt.status || 'confirmed').toLowerCase();
                        const meta = STATUS_META[st] || STATUS_META.confirmed;
                        return (
                          <div
                            key={appt._id}
                            className="cal-day-event-card"
                            style={{ borderLeftColor: meta.dot }}
                            onClick={() => openAppointmentModal(appt)}
                          >
                            <div className="cal-day-event-top">
                              <div className="cal-day-event-title">
                                <strong>{appt.fullName}</strong>
                                <span
                                  className="cal-status-chip"
                                  style={{
                                    background: meta.bg,
                                    color: meta.text,
                                    borderColor: meta.border,
                                  }}
                                >
                                  {meta.label}
                                </span>
                              </div>
                              <span className="cal-day-event-time">
                                <Clock size={14} />
                                {formatAppointmentTimeLabel(appt.timeSlot)}
                              </span>
                            </div>
                            <div className="cal-day-event-meta">
                              <span>
                                <Zap size={13} color="#C27803" /> {appt.program || 'Nutrition Consultation'}
                              </span>
                              {appt.phone && (
                                <span>
                                  <Phone size={13} /> {appt.phone}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* APPOINTMENT DETAILS MODAL */}
      {selectedAppt && (
        <div className="story-editor-modal-overlay" onClick={() => setSelectedAppt(null)}>
          <div
            className="story-editor-modal book-appt-modal"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '580px' }}
          >
            <div className="story-editor-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="book-appt-header-icon">
                  <CalendarIcon size={20} color="#059669" />
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>Appointment Details</h3>
                  <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#72847A' }}>
                    {formatAppointmentDateLabel(selectedAppt.preferredDate)} •{' '}
                    {formatAppointmentTimeLabel(selectedAppt.timeSlot)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppt(null)}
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
                    <strong>{selectedAppt.fullName}</strong>
                  </span>
                  <span className="book-appt-meta-item">
                    <Phone size={14} />
                    <span>{selectedAppt.phone || 'No phone on file'}</span>
                  </span>
                </div>
                {selectedAppt.email && (
                  <div className="book-appt-meta-item" style={{ fontSize: '0.82rem', color: '#475569' }}>
                    <Mail size={13} />
                    <span>{selectedAppt.email}</span>
                  </div>
                )}
                <div className="book-appt-program-line">
                  <Zap size={13} color="#C27803" />
                  <span>{selectedAppt.program || 'Nutrition Consultation'}</span>
                  {selectedAppt.dietPreference && (
                    <span style={{ marginLeft: '8px', color: '#047857' }}>
                      <Leaf size={12} style={{ verticalAlign: 'middle' }} /> {selectedAppt.dietPreference}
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
                <div className={`book-appt-feedback ${modalFeedback.type}`}>
                  <div className="book-appt-feedback-head">
                    <CheckCircle size={16} />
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
                    onClick={() => setSelectedAppt(null)}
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
      )}
    </div>
  );
}
