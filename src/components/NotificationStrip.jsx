import React from 'react';
import { Bell, BellOff, X } from 'lucide-react';

/** Compact prompt to turn on browser alerts, or to unblock them. */
export default function NotificationStrip({
  permission,
  onTurnOn,
  onTest,
  onShowHelp,
  onDismiss,
}) {
  const isBlocked = permission === 'denied';
  const Icon = isBlocked ? BellOff : Bell;

  return (
    <div className="notif-strip" role="group" aria-label="Booking alerts">
      <span className="notif-strip-label">
        <Icon size={16} aria-hidden="true" />
        <span>{isBlocked ? 'Booking alerts are blocked' : 'Get alerts for new bookings'}</span>
      </span>
      {isBlocked ? (
        <button type="button" className="notif-strip-btn primary" onClick={onShowHelp}>
          How to allow
        </button>
      ) : (
        <>
          <button type="button" className="notif-strip-btn primary" onClick={onTurnOn}>
            Turn on
          </button>
          <button type="button" className="notif-strip-btn" onClick={onTest}>
            Test
          </button>
        </>
      )}
      <button
        type="button"
        className="notif-strip-btn icon"
        onClick={onDismiss}
        aria-label="Dismiss booking alerts prompt"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
