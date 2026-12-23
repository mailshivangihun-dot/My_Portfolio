import React, { useState } from 'react';
import {
  Users,
  Search,
  Phone,
  Mail,
  Calendar,
  Clock,
  Zap,
  Leaf,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  CalendarPlus,
} from 'lucide-react';
import {
  formatAppointmentDateLabel,
  formatAppointmentTimeLabel,
} from '../lib/whatsappService';

export default function ClientRosterView({
  confirmedClients,
  formatTimestamp,
  formatDate,
  practitionerWhatsApp,
  onChangePractitionerWhatsApp,
  onOpenBookAppointment,
  bookedAppointmentsMap = {},
}) {
  const [rosterSearch, setRosterSearch] = useState('');

  const filteredClients = confirmedClients.filter((client) => {
    if (!rosterSearch.trim()) return true;
    const q = rosterSearch.toLowerCase();
    return (
      (client.fullName || '').toLowerCase().includes(q) ||
      (client.email || '').toLowerCase().includes(q) ||
      (client.phone || '').toLowerCase().includes(q) ||
      (client.program || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="dash-enquiries-view">
      {/* Header Banner */}
      <div className="dashboard-banner">
        <div>
          <h1 className="dashboard-title">Client Roster</h1>
          <p className="dashboard-subtitle">
            Confirmed clients ready for consultation scheduling and automated WhatsApp appointment booking.
          </p>
        </div>

        <div className="dashboard-banner-tag">
          <Users size={18} color="#4ade80" />
          <span>{confirmedClients.length} Confirmed {confirmedClients.length === 1 ? 'Client' : 'Clients'}</span>
        </div>
      </div>

      {/* Practitioner WhatsApp Sender Configuration Card */}
      <div className="roster-sender-card">
        <div className="roster-sender-info">
          <div className="roster-sender-icon">
            <MessageCircle size={20} color="#059669" />
          </div>
          <div>
            <h3 className="roster-sender-title">Practitioner WhatsApp Sender Number</h3>
            <p className="roster-sender-desc">
              Appointment confirmation messages will be sent automatically from this WhatsApp number.
            </p>
          </div>
        </div>

        <div className="roster-sender-input-wrap">
          <div className="roster-phone-field">
            <Phone size={15} className="roster-phone-icon" />
            <input
              type="tel"
              value={practitionerWhatsApp}
              onChange={(e) => onChangePractitionerWhatsApp(e.target.value)}
              placeholder="e.g. +919876543210"
              className="roster-sender-input"
              aria-label="Practitioner WhatsApp Phone Number"
            />
          </div>
          {practitionerWhatsApp.trim() ? (
            <span className="roster-sender-status valid">
              <CheckCircle size={13} />
              <span>Ready</span>
            </span>
          ) : (
            <span className="roster-sender-status missing">
              <AlertCircle size={13} />
              <span>Required to send</span>
            </span>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="controls-bar" style={{ marginBottom: '22px' }}>
        <div className="search-box" style={{ flex: 1 }}>
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search confirmed clients by name, email, phone or program..."
            value={rosterSearch}
            onChange={(e) => setRosterSearch(e.target.value)}
            className="search-input"
          />
          {rosterSearch && (
            <button
              type="button"
              onClick={() => setRosterSearch('')}
              className="search-clear"
              aria-label="Clear search"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Confirmed Clients List */}
      {filteredClients.length === 0 ? (
        <div className="empty-state">
          <Users size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
          <h3>
            {confirmedClients.length === 0
              ? 'No Confirmed Clients Yet'
              : 'No Confirmed Clients Match Your Search'}
          </h3>
          <p>
            {confirmedClients.length === 0
              ? 'Update a client enquiry status to "Confirmed" in the Dashboard to add them to your Client Roster.'
              : 'Try adjusting your search query.'}
          </p>
        </div>
      ) : (
        <div className="enquiries-list">
          {filteredClients.map((client) => {
            const bookedInfo =
              client.preferredDate && client.timeSlot
                ? { date: client.preferredDate, time: client.timeSlot }
                : bookedAppointmentsMap[client._id];
            const hasPhone = Boolean((client.phone || '').trim());

            return (
              <div key={client._id} className="enquiry-card status-border-confirmed">
                {/* Card Header */}
                <div className="enquiry-card-header">
                  <div className="client-identity">
                    <div className="client-avatar">
                      {(client.fullName || 'C').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="roster-name-row">
                        <h3 className="client-name">{client.fullName}</h3>
                        <span className="roster-confirmed-pill">
                          <CheckCircle size={12} />
                          <span>Confirmed</span>
                        </span>
                      </div>
                      <div className="enquiry-timestamp">
                        Added on {formatTimestamp(client.createdAt)}
                      </div>
                    </div>
                  </div>

                  <div className="card-header-right">
                    <button
                      type="button"
                      onClick={() => onOpenBookAppointment(client)}
                      className="roster-book-btn"
                      title={
                        hasPhone
                          ? `Book appointment and send WhatsApp confirmation to ${client.fullName}`
                          : 'Client phone number missing — click to review'
                      }
                    >
                      <CalendarPlus size={16} />
                      <span>Book Appointment</span>
                    </button>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="enquiry-details-grid">
                  {/* Contact Details */}
                  <div className="detail-item">
                    <span className="detail-label">Contact Details</span>
                    <div className="contact-actions-row">
                      {client.email && (
                        <a
                          href={`mailto:${client.email}`}
                          className="contact-pill contact-email"
                          title="Send Email"
                        >
                          <Mail size={14} />
                          <span>{client.email}</span>
                        </a>
                      )}

                      {hasPhone ? (
                        <span className="contact-pill contact-phone">
                          <Phone size={14} />
                          <span>{client.phone}</span>
                        </span>
                      ) : (
                        <span className="contact-pill roster-no-phone">
                          <AlertCircle size={14} />
                          <span>No phone number on file</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Program & Nutrition Baseline */}
                  <div className="detail-item">
                    <span className="detail-label">Program & Nutrition Baseline</span>
                    <div className="chips-row">
                      <span className="info-chip program-chip">
                        <Zap size={14} color="#DEC89A" />
                        <span>{client.program || 'General Consultation'}</span>
                      </span>
                      <span className="info-chip diet-chip">
                        <Leaf size={14} color="#4ade80" />
                        <span>{client.dietPreference || 'Standard'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Preferred Date or Booked Appointment */}
                  {(bookedInfo || client.preferredDate) && (
                    <div className="detail-item">
                      <span className="detail-label">
                        {bookedInfo ? 'Scheduled Appointment' : 'Preferred Date'}
                      </span>
                      <div className="timing-row">
                        {bookedInfo ? (
                          <div className="timing-chip roster-booked-chip">
                            <CheckCircle size={14} color="#059669" />
                            <span>
                              {formatAppointmentDateLabel(bookedInfo.date)} at{' '}
                              {formatAppointmentTimeLabel(bookedInfo.time)}
                            </span>
                          </div>
                        ) : (
                          <div className="timing-chip">
                            <Calendar size={14} color="#60a5fa" />
                            <span>{formatDate(client.preferredDate)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Notes */}
                  {client.notes && (
                    <div className="detail-item detail-notes-full">
                      <span className="detail-label">Client Training Goals & Roadblocks</span>
                      <div className="notes-box">"{client.notes}"</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
