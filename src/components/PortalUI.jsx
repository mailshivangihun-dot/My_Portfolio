import React from 'react';
import { Search, X } from 'lucide-react';
import {
  formatAppointmentDateLabel,
  formatAppointmentTimeLabel,
} from '../lib/whatsappService';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}/;

function getInitials(name) {
  const words = (name || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'C';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (words[0][0] + last).toUpperCase();
}

function getTodayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <header className="roster-header">
      <div>
        <h1>{title}</h1>
        <p className="roster-muted">{subtitle}</p>
      </div>
      {children}
    </header>
  );
}

/** items: [{ label, value, icon }] */
export function SummaryCards({ items, unknown = false }) {
  return (
    <dl className="roster-summary">
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="roster-card roster-summary-card">
          <dt>
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </dt>
          <dd>{unknown ? '–' : value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SearchField({ value, onChange, placeholder, label }) {
  return (
    <div className="roster-field roster-search">
      <Search size={16} className="roster-field-icon" aria-hidden="true" />
      <input
        type="text"
        className="roster-input"
        placeholder={placeholder}
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="roster-search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** options: [{ id, label }] */
export function FilterButtons({ options, value, onChange, label }) {
  return (
    <div className="portal-filters" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={`portal-filter-btn ${value === option.id ? 'active' : ''}`}
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Loading, empty, error and no-results message inside a list card. */
export function ListState({ icon: Icon, title, text, spin = false, children }) {
  return (
    <div className="roster-state" role="status">
      <Icon size={32} className={spin ? 'spin' : ''} aria-hidden="true" />
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}

export function ClientCell({ name, meta, children }) {
  return (
    <div className="roster-client">
      <span className="roster-avatar" aria-hidden="true">
        {getInitials(name)}
      </span>
      <span>
        <span className="roster-cell-main roster-client-name">{name || 'Unnamed client'}</span>
        {meta && <span className="roster-cell-sub">{meta}</span>}
        {children}
      </span>
    </div>
  );
}

export function PhoneText({ phone }) {
  return (phone || '').trim() ? (
    <span className="roster-cell-sub">{phone}</span>
  ) : (
    <span className="roster-cell-sub missing">No phone number</span>
  );
}

/** An appointment is booked once it has both a date and a time slot. */
export function getBooking(client, bookedAppointmentsMap = {}) {
  return client.preferredDate && client.timeSlot
    ? { date: client.preferredDate, time: client.timeSlot }
    : bookedAppointmentsMap[client._id];
}

export function PreferredDate({ preferredDate, booking, formatDate, flagPassed = true }) {
  if (booking) {
    return (
      <>
        <span className="roster-cell-main">{formatAppointmentDateLabel(booking.date)}</span>
        <span className="roster-badge booked">
          Booked, {formatAppointmentTimeLabel(booking.time)}
        </span>
      </>
    );
  }
  if (!preferredDate) return <span className="roster-muted">Not specified</span>;

  // DNA kit enquiries can hold free text here, which cannot be compared to today
  const isDate = ISO_DATE.test(preferredDate);
  return (
    <>
      <span className="roster-cell-main">
        {isDate ? formatDate(preferredDate) : preferredDate}
      </span>
      {flagPassed && isDate && preferredDate.slice(0, 10) < getTodayKey() && (
        <span className="roster-badge passed">Date passed</span>
      )}
    </>
  );
}
