import React from 'react';
import { Check, Copy, MessageCircle, Trash2 } from 'lucide-react';
import { ClientCell, PhoneText } from './PortalUI';

/**
 * Table shared by client and DNA kit enquiries.
 *
 * rows: [{ id, name, received, reference, email, mailtoUrl, phone, waUrl,
 *          program, programDetail, date, status, notes, deleteLabel }]
 * statusOptions: [{ value, label }]
 */
export default function EnquiryTable({
  labelledBy,
  rows,
  programHeading,
  dateHeading,
  statusOptions,
  onStatusChange,
  onDelete,
  onCopyReference,
  copiedId,
}) {
  return (
    <div className="roster-table-scroll" role="region" aria-labelledby={labelledBy} tabIndex={0}>
      <table className="roster-table enquiry-table">
        <thead>
          <tr>
            <th scope="col">Client</th>
            <th scope="col">Contact</th>
            <th scope="col">{programHeading}</th>
            <th scope="col">{dateHeading}</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const name = row.name || 'unnamed client';
            return (
              <React.Fragment key={row.id}>
                <tr>
                  <th scope="row">
                    <ClientCell name={row.name} meta={row.received}>
                      {row.reference && (
                        <button
                          type="button"
                          className="enquiry-ref"
                          onClick={() => onCopyReference(row.reference, row.id)}
                          aria-label={`Copy enquiry reference ${row.reference}`}
                          title="Copy enquiry reference"
                        >
                          <span>{row.reference}</span>
                          {copiedId === row.id ? (
                            <Check size={14} aria-hidden="true" />
                          ) : (
                            <Copy size={14} aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </ClientCell>
                  </th>
                  <td>
                    {row.email && (
                      <a href={row.mailtoUrl} className="roster-email">
                        {row.email}
                      </a>
                    )}
                    <PhoneText phone={row.phone} />
                  </td>
                  <td>
                    <span className="roster-cell-main">{row.program}</span>
                    {row.programDetail && (
                      <span className="roster-cell-sub">{row.programDetail}</span>
                    )}
                  </td>
                  <td>{row.date}</td>
                  <td>
                    <select
                      value={row.status}
                      onChange={(e) => onStatusChange(row.id, e.target.value)}
                      className={`portal-select status-select status-${row.status}`}
                      aria-label={`Status for ${name}`}
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="enquiry-actions">
                      {row.waUrl && (
                        <a
                          href={row.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="enquiry-whatsapp"
                          aria-label={`WhatsApp ${name}`}
                          title="Message on WhatsApp"
                        >
                          <MessageCircle size={18} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        className="portal-delete-btn"
                        onClick={() => onDelete(row.id, row.deleteLabel)}
                        aria-label={`Delete enquiry from ${name}`}
                        title="Delete enquiry"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
                {row.notes && (
                  <tr className="enquiry-notes-row">
                    <td colSpan={6}>
                      <div className="enquiry-notes">{row.notes}</div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
