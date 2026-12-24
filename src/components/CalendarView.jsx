import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Loader2, Plus } from 'lucide-react';
import {
  BLOCK_MINUTES,
  addDays,
  addMonths,
  formatDay,
  formatMinutes,
  getClinicNow,
  getDayNumber,
  getHourRange,
  getMonthWeeks,
  getWeekDays,
  layoutOverlaps,
  parseDateKey,
  parseMinutes,
} from '../lib/calendarDates';
import { ListState, PageHeader } from './PortalUI';
import AppointmentDetailsModal from './AppointmentDetailsModal';
import './CalendarView.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const VIEWS = ['month', 'week', 'day'];
const STATUS_CARDS = ['confirmed', 'pending', 'completed', 'cancelled'];
// "Contacted" has no card but is a valid status, so those bookings still show
const STATUS_LABELS = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  completed: 'Completed',
  cancelled: 'Cancelled',
  contacted: 'Contacted',
};
const HOUR_HEIGHT = 64;
const MAX_CHIPS = 2;
const FULL_DATE = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
const ARROW_DAYS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

/** A calendar booking, or null when the enquiry has no date and time slot. */
function toBooking(appointment) {
  const date = parseDateKey(appointment.preferredDate);
  if (!date || !appointment.timeSlot) return null;
  const minutes = parseMinutes(appointment.timeSlot);
  const status = (appointment.status || 'pending').toLowerCase();
  const name = (appointment.fullName || '').trim() || 'Unnamed client';
  return {
    id: appointment._id,
    date,
    minutes,
    // Older records can hold a text slot such as "Morning"; show it as written
    time: minutes === null ? appointment.timeSlot : formatMinutes(minutes),
    status: STATUS_LABELS[status] ? status : 'pending',
    name,
    firstName: name.split(/\s+/)[0],
    type: appointment.program || 'Nutrition Consultation',
  };
}

// Bookings without a clock time sort after the timed ones on the same day
const sortMinutes = (booking) => booking.minutes ?? 24 * 60;

const compareBookings = (a, b) =>
  a.date.localeCompare(b.date) || sortMinutes(a) - sortMinutes(b);

function getPeriodLabel(view, selectedDay, days) {
  if (view === 'month') return formatDay(selectedDay, { month: 'long', year: 'numeric' });
  if (view === 'day') return formatDay(selectedDay, FULL_DATE);
  const start = formatDay(days[0], { day: 'numeric', month: 'short' });
  const end = formatDay(days[6], { day: 'numeric', month: 'short', year: 'numeric' });
  return `${start} – ${end}`;
}

function StatusBadge({ status }) {
  return (
    <span className={`cal-badge cal-status-${status}`}>
      <span className="cal-dot" aria-hidden="true" />
      {STATUS_LABELS[status]}
    </span>
  );
}

function MonthGrid({ selectedDay, today, bookingsByDay, onSelectDay, label }) {
  const gridRef = useRef(null);
  const restoreFocusRef = useRef(false);
  const month = selectedDay.slice(0, 7);

  // Changing month can rebuild the selected day's cell, so focus it again
  useEffect(() => {
    if (!restoreFocusRef.current) return;
    restoreFocusRef.current = false;
    gridRef.current.querySelector('[tabindex="0"]')?.focus();
  }, [selectedDay]);

  const selectAndFocus = (day) => {
    if (day === selectedDay) return;
    restoreFocusRef.current = true;
    onSelectDay(day);
  };

  const handleKeyDown = (e) => {
    let next = null;
    if (ARROW_DAYS[e.key]) next = addDays(selectedDay, ARROW_DAYS[e.key]);
    if (e.key === 'PageUp') next = addMonths(selectedDay, -1);
    if (e.key === 'PageDown') next = addMonths(selectedDay, 1);
    if (!next) return;
    e.preventDefault();
    selectAndFocus(next);
  };

  return (
    <div
      ref={gridRef}
      className="cal-month"
      role="grid"
      aria-label={label}
      onKeyDown={handleKeyDown}
    >
      <div className="cal-month-row cal-month-head" role="row">
        {WEEKDAYS.map((day) => (
          <div key={day} role="columnheader">
            {day}
          </div>
        ))}
      </div>
      {getMonthWeeks(selectedDay).map((week) => (
        <div key={week[0]} className="cal-month-row" role="row">
          {week.map((day) => {
            const bookings = bookingsByDay[day] || [];
            const isSelected = day === selectedDay;
            const summary = bookings
              .map((b) => `${b.time} ${b.name}, ${STATUS_LABELS[b.status]}`)
              .join('; ');
            return (
              <div key={day} role="gridcell" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`cal-cell ${day.startsWith(month) ? '' : 'outside'} ${
                    isSelected ? 'selected' : ''
                  }`}
                  tabIndex={isSelected ? 0 : -1}
                  aria-current={day === today ? 'date' : undefined}
                  aria-label={`${formatDay(day, FULL_DATE)}. ${summary || 'No appointments'}`}
                  onClick={() => selectAndFocus(day)}
                >
                  <span className={`cal-day-number ${day === today ? 'today' : ''}`}>
                    {getDayNumber(day)}
                  </span>
                  {bookings.slice(0, MAX_CHIPS).map((b) => (
                    <span key={b.id} className={`cal-chip cal-status-${b.status}`}>
                      {b.time} {b.firstName}
                    </span>
                  ))}
                  {bookings.length > MAX_CHIPS && (
                    <span className="cal-more">+{bookings.length - MAX_CHIPS} more</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Timeline({ days, selectedDay, today, bookingsByDay, hourRange, onSelectDay, onOpen }) {
  const { startHour, endHour } = hourRange;
  const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i);
  const untimed = days.map((day) => (bookingsByDay[day] || []).filter((b) => b.minutes === null));

  return (
    <div
      className={`cal-timeline ${days.length > 1 ? 'week' : ''}`}
      style={{ '--cal-days': days.length, '--cal-hour': `${HOUR_HEIGHT}px` }}
    >
      <div className="cal-timeline-row cal-timeline-head">
        <span />
        {days.map((day) => (
          <button
            key={day}
            type="button"
            className={`cal-timeline-day ${day === selectedDay ? 'selected' : ''}`}
            aria-pressed={day === selectedDay}
            aria-current={day === today ? 'date' : undefined}
            aria-label={formatDay(day, FULL_DATE)}
            onClick={() => onSelectDay(day)}
          >
            <span>{formatDay(day, { weekday: 'short' })}</span>
            <span className={`cal-day-number ${day === today ? 'today' : ''}`}>
              {getDayNumber(day)}
            </span>
          </button>
        ))}
      </div>

      {untimed.some((list) => list.length > 0) && (
        <div className="cal-timeline-row cal-untimed">
          <span className="cal-hour-label">No set time</span>
          {untimed.map((list, i) => (
            <div key={days[i]}>
              {list.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`cal-block cal-status-${b.status}`}
                  aria-label={`${b.name}, ${b.time}, ${STATUS_LABELS[b.status]}`}
                  onClick={() => onOpen(b.id)}
                >
                  <strong>{b.firstName}</strong>
                  <span>{b.time}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="cal-timeline-row">
        <div className="cal-hours" aria-hidden="true">
          {hours.map((hour) => (
            <span key={hour} className="cal-hour-label">
              {formatMinutes(hour * 60)}
            </span>
          ))}
        </div>
        {days.map((day) => (
          <div
            key={day}
            className={`cal-timeline-column ${day === selectedDay ? 'selected' : ''}`}
            style={{ height: hours.length * HOUR_HEIGHT }}
            onClick={() => onSelectDay(day)}
          >
            {layoutOverlaps((bookingsByDay[day] || []).filter((b) => b.minutes !== null)).map(
              ({ booking: b, column, columns }) => (
                <button
                  key={b.id}
                  type="button"
                  className={`cal-block timed cal-status-${b.status}`}
                  style={{
                    top: ((b.minutes - startHour * 60) / 60) * HOUR_HEIGHT,
                    height: (BLOCK_MINUTES / 60) * HOUR_HEIGHT - 2,
                    left: `${(column / columns) * 100}%`,
                    width: `calc(${100 / columns}% - 3px)`,
                  }}
                  title={`${b.time}, ${b.name}`}
                  aria-label={`${b.name}, ${formatDay(day, FULL_DATE)}, ${b.time}, ${STATUS_LABELS[b.status]}`}
                  onClick={() => onOpen(b.id)}
                >
                  <strong>{days.length > 1 ? b.firstName : b.name}</strong>
                  <span>{b.time}</span>
                  {days.length === 1 && <span>{b.type}</span>}
                </button>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function NextUpCard({ booking, today, onOpen }) {
  return (
    <section className="cal-next" aria-labelledby="cal-next-title">
      <h2 id="cal-next-title">Next up</h2>
      {booking ? (
        <>
          <p className="cal-next-name">{booking.name}</p>
          <p>{booking.type}</p>
          <p className="cal-next-when">
            {booking.date === today
              ? 'Today'
              : formatDay(booking.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
            , {booking.time}
          </p>
          <button type="button" className="cal-next-btn" onClick={() => onOpen(booking.id)}>
            View details
          </button>
        </>
      ) : (
        <p>Nothing coming up. Your schedule is clear.</p>
      )}
    </section>
  );
}

function DayAgenda({ day, bookings, hiddenByFilter, statusFilter, onOpen }) {
  return (
    <section className="cal-card cal-agenda" aria-labelledby="cal-agenda-title">
      <h2 id="cal-agenda-title">
        {formatDay(day, { weekday: 'long', day: 'numeric', month: 'long' })}
      </h2>
      {bookings.length > 0 ? (
        <ul>
          {bookings.map((b) => (
            <li key={b.id}>
              <button type="button" className="cal-agenda-item" onClick={() => onOpen(b.id)}>
                <span className="cal-agenda-top">
                  <span className="cal-agenda-time">{b.time}</span>
                  <StatusBadge status={b.status} />
                </span>
                <strong className={b.status === 'cancelled' ? 'cal-struck' : ''}>{b.name}</strong>
                <span className="roster-muted">{b.type}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="roster-muted">
          {hiddenByFilter
            ? `No ${statusFilter} appointments on this day.`
            : 'Nothing booked. This day is open.'}
        </p>
      )}
    </section>
  );
}

export default function CalendarView({
  appointments = [],
  isLoading = false,
  loadError = '',
  onRetry,
  onNewAppointment,
  onUpdateAppointment,
}) {
  const [now, setNow] = useState(() => getClinicNow());
  const [view, setView] = useState('month');
  // The selected day also decides which month, week or day is shown
  const [selectedDay, setSelectedDay] = useState(now.key);
  const [statusFilter, setStatusFilter] = useState(null);
  const [openId, setOpenId] = useState(null);

  // Background refreshes clear the error before each attempt; keep it on screen
  // until one succeeds so the page does not flicker.
  const [shownError, setShownError] = useState(loadError);
  if (loadError ? loadError !== shownError : shownError && !isLoading) {
    setShownError(loadError);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setNow((prev) => {
        const next = getClinicNow();
        return next.key === prev.key && next.minutes === prev.minutes ? prev : next;
      });
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const bookings = useMemo(
    () => appointments.map(toBooking).filter(Boolean).sort(compareBookings),
    [appointments]
  );
  const visibleBookings = statusFilter
    ? bookings.filter((b) => b.status === statusFilter)
    : bookings;
  const bookingsByDay = {};
  visibleBookings.forEach((b) => {
    (bookingsByDay[b.date] ||= []).push(b);
  });

  const days = view === 'week' ? getWeekDays(selectedDay) : [selectedDay];
  const inPeriod = (b) =>
    view === 'month' ? b.date.slice(0, 7) === selectedDay.slice(0, 7) : days.includes(b.date);
  const periodBookings = bookings.filter(inPeriod);
  const periodLabel = getPeriodLabel(view, selectedDay, days);

  const nextUp = bookings.find(
    (b) =>
      (b.status === 'confirmed' || b.status === 'pending') &&
      (b.date > now.key || (b.date === now.key && sortMinutes(b) >= now.minutes))
  );

  const hasData = appointments.length > 0;
  const isUnavailable = !hasData && (isLoading || Boolean(shownError));
  const openAppointment = appointments.find((a) => a._id === openId);

  const movePeriod = (step) =>
    setSelectedDay((day) =>
      view === 'month' ? addMonths(day, step) : addDays(day, view === 'week' ? step * 7 : step)
    );

  const renderContent = () => {
    if (isUnavailable) {
      return (
        <div className="cal-card">
          {shownError ? (
            <ListState icon={AlertCircle} title="Could not load appointments" text={shownError}>
              <button
                type="button"
                className="roster-btn roster-btn-outline"
                onClick={onRetry}
                disabled={isLoading}
              >
                {isLoading ? 'Trying…' : 'Try again'}
              </button>
            </ListState>
          ) : (
            <ListState icon={Loader2} title="Loading appointments…" spin />
          )}
        </div>
      );
    }

    return (
      <div className="cal-layout">
        <section className="cal-card cal-main" aria-label="Calendar">
          <div className="cal-toolbar">
            <div className="cal-toolbar-group">
              <button
                type="button"
                className="cal-control icon"
                aria-label={`Previous ${view}`}
                onClick={() => movePeriod(-1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cal-control icon"
                aria-label={`Next ${view}`}
                onClick={() => movePeriod(1)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <h2 className="cal-period" aria-live="polite">
                {periodLabel}
              </h2>
            </div>
            <div className="cal-toolbar-group">
              <button
                type="button"
                className="cal-control"
                onClick={() => setSelectedDay(now.key)}
              >
                Today
              </button>
              <div className="cal-views" role="group" aria-label="Calendar view">
                {VIEWS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={view === id}
                    onClick={() => setView(id)}
                  >
                    {id[0].toUpperCase() + id.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="cal-scroll">
            {view === 'month' ? (
              <MonthGrid
                selectedDay={selectedDay}
                today={now.key}
                bookingsByDay={bookingsByDay}
                onSelectDay={setSelectedDay}
                label={periodLabel}
              />
            ) : (
              <Timeline
                days={days}
                selectedDay={selectedDay}
                today={now.key}
                bookingsByDay={bookingsByDay}
                hourRange={getHourRange(periodBookings)}
                onSelectDay={setSelectedDay}
                onOpen={setOpenId}
              />
            )}
          </div>
        </section>

        <aside className="cal-side" aria-label="Upcoming and selected day">
          <NextUpCard booking={nextUp} today={now.key} onOpen={setOpenId} />
          <DayAgenda
            day={selectedDay}
            bookings={bookingsByDay[selectedDay] || []}
            hiddenByFilter={bookings.some((b) => b.date === selectedDay)}
            statusFilter={statusFilter}
            onOpen={setOpenId}
          />
        </aside>
      </div>
    );
  };

  return (
    <div className="roster-page cal-page">
      <PageHeader title="Appointment Calendar" subtitle="Your client consultations at a glance.">
        <button type="button" className="roster-btn roster-btn-primary" onClick={onNewAppointment}>
          <Plus size={16} aria-hidden="true" />
          <span>New appointment</span>
        </button>
      </PageHeader>

      {hasData && shownError && (
        <div className="portal-alert" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>Could not refresh appointments: {shownError}</span>
          <button type="button" className="roster-btn roster-btn-outline" onClick={onRetry}>
            Retry
          </button>
        </div>
      )}

      <div className="cal-stats" role="group" aria-label={`Filter by status, ${periodLabel}`}>
        {STATUS_CARDS.map((status) => (
          <button
            key={status}
            type="button"
            className={`cal-card cal-stat cal-status-${status}`}
            aria-pressed={statusFilter === status}
            onClick={() => setStatusFilter((current) => (current === status ? null : status))}
          >
            <span className="cal-stat-label">
              <span className="cal-dot" aria-hidden="true" />
              {STATUS_LABELS[status]}
            </span>
            <span className="cal-stat-count">
              {isUnavailable ? '–' : periodBookings.filter((b) => b.status === status).length}
            </span>
          </button>
        ))}
      </div>

      {renderContent()}

      {openAppointment && (
        <AppointmentDetailsModal
          key={openId}
          appointment={openAppointment}
          onClose={() => setOpenId(null)}
          onUpdateAppointment={onUpdateAppointment}
        />
      )}
    </div>
  );
}
