import React, { useState } from 'react';
import {
  Users,
  Search,
  Phone,
  CalendarCheck,
  CalendarPlus,
  UserMinus,
  Hourglass,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { normalizeWhatsAppPhone } from '../lib/whatsappService';
import {
  ClientCell,
  ListState,
  PageHeader,
  PhoneText,
  PreferredDate,
  SearchField,
  SummaryCards,
} from './PortalUI';

function WhatsAppSenderCard({ savedNumber, onSave }) {
  const [draft, setDraft] = useState(savedNumber);
  const [syncedNumber, setSyncedNumber] = useState(savedNumber);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text }

  // The booking modal can also change the saved number; keep the field in step.
  if (savedNumber !== syncedNumber) {
    setSyncedNumber(savedNumber);
    setDraft(savedNumber);
  }

  const hasSavedNumber = Boolean(savedNumber.trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = draft.trim();
    const isClearing = !value && hasSavedNumber;

    // Same minimum length the booking modal requires before sending
    if (!isClearing && normalizeWhatsAppPhone(value).length < 8) {
      setFeedback({
        type: 'error',
        text: 'Enter a valid number with country code, e.g. +919876543210.',
      });
      return;
    }

    onSave(value);
    setDraft(value);
    setFeedback({ type: 'success', text: isClearing ? 'Number removed.' : 'Number saved.' });
  };

  return (
    <form
      className={`roster-card roster-sender ${hasSavedNumber ? '' : 'needs-number'}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="roster-sender-text">
        <label htmlFor="roster-sender-number" className="roster-sender-label">
          WhatsApp sender number
        </label>
        <p id="roster-sender-help" className="roster-muted">
          {hasSavedNumber
            ? 'Appointment confirmations are sent from this number.'
            : 'Add the number that appointment confirmations will be sent from.'}
        </p>
      </div>

      <div className="roster-sender-controls">
        <div className="roster-field">
          <Phone size={16} className="roster-field-icon" aria-hidden="true" />
          <input
            id="roster-sender-number"
            type="tel"
            autoComplete="tel"
            className="roster-input"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setFeedback(null);
            }}
            placeholder="e.g. +919876543210"
            aria-describedby="roster-sender-help roster-sender-feedback"
            aria-invalid={feedback?.type === 'error'}
          />
        </div>
        <button type="submit" className="roster-btn roster-btn-primary">
          Save number
        </button>
        <p
          id="roster-sender-feedback"
          className={`roster-sender-feedback ${feedback?.type || ''}`}
          role="status"
        >
          {feedback?.text}
        </p>
      </div>
    </form>
  );
}

export default function ClientRosterView({
  confirmedClients,
  isLoading = false,
  loadError = '',
  onRetry,
  formatDate,
  practitionerWhatsApp,
  onChangePractitionerWhatsApp,
  onOpenBookAppointment,
  onRemoveClient,
  errorBanner = null,
  notificationStrip = null,
}) {
  const [rosterSearch, setRosterSearch] = useState('');

  const query = rosterSearch.trim().toLowerCase();
  const filteredClients = confirmedClients.filter((client) =>
    [client.fullName, client.email, client.phone, client.program].some((value) =>
      (value || '').toLowerCase().includes(query)
    )
  );

  const bookedCount = confirmedClients.filter((client) => client.booking).length;
  const hasClients = confirmedClients.length > 0;
  const countsUnknown = !hasClients && (isLoading || Boolean(loadError));

  const summary = [
    { label: 'Confirmed clients', value: confirmedClients.length, icon: Users },
    { label: 'Appointments booked', value: bookedCount, icon: CalendarCheck },
    { label: 'Awaiting booking', value: confirmedClients.length - bookedCount, icon: Hourglass },
  ];

  const renderClients = () => {
    if (!hasClients && loadError) {
      return (
        <ListState icon={AlertCircle} title="Could not load clients" text={loadError}>
          <button type="button" className="roster-btn roster-btn-outline" onClick={onRetry}>
            Try again
          </button>
        </ListState>
      );
    }
    if (!hasClients && isLoading) {
      return <ListState icon={Loader2} title="Loading clients…" spin />;
    }
    if (!hasClients) {
      return (
        <ListState
          icon={Users}
          title="No confirmed clients yet"
          text="Set an enquiry's status to Confirmed on the Dashboard and the client will appear here."
        />
      );
    }
    if (filteredClients.length === 0) {
      return (
        <ListState
          icon={Search}
          title="No clients match your search"
          text={`Nothing found for “${rosterSearch.trim()}”.`}
        >
          <button
            type="button"
            className="roster-btn roster-btn-outline"
            onClick={() => setRosterSearch('')}
          >
            Clear search
          </button>
        </ListState>
      );
    }

    return (
      <div
        className="roster-table-scroll"
        role="region"
        aria-labelledby="roster-clients-title"
        tabIndex={0}
      >
        <table className="roster-table">
          <thead>
            <tr>
              <th scope="col">Client</th>
              <th scope="col">Contact</th>
              <th scope="col">Program and diet</th>
              <th scope="col">Preferred date</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.map((client) => (
              <tr key={client._id}>
                <th scope="row">
                  <ClientCell
                    name={client.fullName}
                    meta={client.createdAt && `Added ${formatDate(client.createdAt)}`}
                  />
                </th>
                <td>
                  {client.email && (
                    <a href={`mailto:${client.email}`} className="roster-email">
                      {client.email}
                    </a>
                  )}
                  <PhoneText phone={client.phone} />
                </td>
                <td>
                  <span className="roster-cell-main">
                    {client.program || 'General Consultation'}
                  </span>
                  <span className="roster-cell-sub">{client.dietPreference || 'Standard'}</span>
                </td>
                <td>
                  <PreferredDate
                    preferredDate={client.preferredDate}
                    booking={client.booking}
                    formatDate={formatDate}
                  />
                </td>
                <td>
                  <div className="enquiry-actions">
                    <button
                      type="button"
                      className={`roster-btn ${
                        client.booking ? 'roster-btn-outline' : 'roster-btn-primary'
                      }`}
                      onClick={() => onOpenBookAppointment(client)}
                      aria-label={`Book appointment for ${client.fullName || 'unnamed client'}`}
                    >
                      <CalendarPlus size={16} aria-hidden="true" />
                      <span>Book appointment</span>
                    </button>
                    {onRemoveClient && (
                      <button
                        type="button"
                        className="portal-delete-btn"
                        onClick={() => onRemoveClient(client)}
                        aria-label={`Remove ${client.fullName || 'unnamed client'} from roster`}
                        title="Remove from roster"
                      >
                        <UserMinus size={16} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="roster-page">
      <PageHeader
        title="Client roster"
        subtitle="Schedule consultations and send WhatsApp confirmations."
      >
        {notificationStrip}
      </PageHeader>

      {errorBanner}

      <SummaryCards items={summary} unknown={countsUnknown} />

      <WhatsAppSenderCard
        savedNumber={practitionerWhatsApp}
        onSave={onChangePractitionerWhatsApp}
      />

      <section className="roster-card roster-clients" aria-labelledby="roster-clients-title">
        <div className="roster-clients-head">
          <h2 id="roster-clients-title">Confirmed clients</h2>
          <SearchField
            value={rosterSearch}
            onChange={setRosterSearch}
            placeholder="Search name, email, phone or program"
            label="Search confirmed clients by name, email, phone or program"
          />
        </div>
        {renderClients()}
      </section>
    </div>
  );
}
