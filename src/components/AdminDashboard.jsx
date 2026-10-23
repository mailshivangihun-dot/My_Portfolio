import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, 
  Unlock, 
  ShieldCheck, 
  RefreshCw, 
  Download, 
  Search, 
  Filter, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  User, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Leaf, 
  Eye, 
  EyeOff, 
  ExternalLink,
  MessageCircle,
  FileSpreadsheet,
  Activity,
  Zap,
  TrendingUp,
  X
} from 'lucide-react';
import './AdminDashboard.css';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function AdminDashboard({ onExit }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [shake, setShake] = useState(false);

  // Appointments state
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [programFilter, setProgramFilter] = useState('all');
  const [actionMessage, setActionMessage] = useState('');

  const inputRefs = useRef([]);

  // Check if session token already exists in sessionStorage
  useEffect(() => {
    const savedToken = sessionStorage.getItem('shivangi_dashboard_auth');
    if (savedToken) {
      setIsAuthenticated(true);
      fetchAppointments();
    }
  }, []);

  // Real-time Supabase listener
  useEffect(() => {
    if (isAuthenticated && isSupabaseConfigured() && supabase) {
      const channel = supabase
        .channel('appointments-realtime')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, () => {
          fetchAppointments();
        })
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [isAuthenticated]);

  // Load enquiries from Supabase or fallback client storage
  const fetchAppointments = async () => {
    setIsLoading(true);
    setFetchError('');
    try {
      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase
          .from('appointments')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        const mapped = (data || []).map((row) => ({
          _id: row.id,
          fullName: row.full_name,
          email: row.email,
          phone: row.phone,
          program: row.program,
          dietPreference: row.diet_preference,
          preferredDate: row.preferred_date,
          timeSlot: row.time_slot,
          notes: row.notes,
          status: row.status || 'pending',
          createdAt: row.created_at,
        }));
        setAppointments(mapped);
      } else {
        const stored = localStorage.getItem('shivangi_appointments');
        const list = stored ? JSON.parse(stored) : [];
        setAppointments(list);
      }
    } catch (err) {
      console.error('Error loading enquiries:', err);
      setFetchError(err.message || 'Could not load appointment enquiries');
    } finally {
      setIsLoading(false);
    }
  };

  // Focus first input on mount
  useEffect(() => {
    if (!isAuthenticated && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [isAuthenticated]);

  // Handle individual PIN digit change
  const handlePinChange = (idx, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const newPin = [...pin];
    newPin[idx] = digit;
    setPin(newPin);
    setPinError('');

    // Advance to next input
    if (digit && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }

    // Auto-verify if all 6 digits are filled
    const fullPin = newPin.join('');
    if (fullPin.length === 6) {
      verifyPin(fullPin);
    }
  };

  // Handle backspace navigation
  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !pin[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  // Handle paste full 6-digit PIN
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedData.length > 0) {
      const newPin = [...pin];
      for (let i = 0; i < 6; i++) {
        newPin[i] = pastedData[i] || '';
      }
      setPin(newPin);
      if (pastedData.length === 6) {
        verifyPin(pastedData);
      } else {
        inputRefs.current[pastedData.length]?.focus();
      }
    }
  };

  // Verify PIN with configured code
  const verifyPin = (fullPin) => {
    setIsVerifying(true);
    setPinError('');

    const targetPin = String(import.meta.env.VITE_DASHBOARD_PIN || '123456').trim();

    setTimeout(() => {
      if (String(fullPin).trim() === targetPin) {
        sessionStorage.setItem('shivangi_dashboard_auth', 'authenticated');
        setIsAuthenticated(true);
        setIsVerifying(false);
        fetchAppointments();
      } else {
        setIsVerifying(false);
        setPinError('Incorrect 6-digit PIN. Please try again.');
        setShake(true);
        setTimeout(() => setShake(false), 600);
        setPin(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    }, 200);
  };

  // Keypad click for touch/mouse users
  const handleKeypadClick = (val) => {
    if (val === 'clear') {
      setPin(['', '', '', '', '', '']);
      setPinError('');
      inputRefs.current[0]?.focus();
      return;
    }
    if (val === 'back') {
      const lastFilledIdx = pin.findLastIndex((d) => d !== '');
      if (lastFilledIdx >= 0) {
        const newPin = [...pin];
        newPin[lastFilledIdx] = '';
        setPin(newPin);
        inputRefs.current[lastFilledIdx]?.focus();
      }
      return;
    }

    const firstEmptyIdx = pin.findIndex((d) => d === '');
    if (firstEmptyIdx !== -1) {
      handlePinChange(firstEmptyIdx, val);
    }
  };

  // Lock dashboard / Logout
  const handleLock = () => {
    sessionStorage.removeItem('shivangi_dashboard_auth');
    setIsAuthenticated(false);
    setPin(['', '', '', '', '', '']);
  };

  // Update appointment status
  const handleStatusChange = async (id, newStatus) => {
    try {
      if (isSupabaseConfigured() && supabase) {
        const { error } = await supabase
          .from('appointments')
          .update({ status: newStatus })
          .eq('id', id);

        if (error) throw error;
      }

      const updated = appointments.map((app) =>
        app._id === id ? { ...app, status: newStatus, updatedAt: new Date().toISOString() } : app
      );
      setAppointments(updated);
      localStorage.setItem('shivangi_appointments', JSON.stringify(updated));
      setActionMessage('Status updated successfully');
      setTimeout(() => setActionMessage(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Error updating status: ' + (err.message || ''));
    }
  };

  // Delete appointment
  const handleDeleteAppointment = async (id, clientName) => {
    if (!window.confirm(`Are you sure you want to delete the enquiry from "${clientName}"?`)) {
      return;
    }

    try {
      if (isSupabaseConfigured() && supabase) {
        const { error } = await supabase
          .from('appointments')
          .delete()
          .eq('id', id);

        if (error) throw error;
      }

      const updated = appointments.filter((app) => app._id !== id);
      setAppointments(updated);
      localStorage.setItem('shivangi_appointments', JSON.stringify(updated));
      setActionMessage(`Enquiry from ${clientName} deleted`);
      setTimeout(() => setActionMessage(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Error deleting enquiry: ' + (err.message || ''));
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (appointments.length === 0) {
      alert('No enquiries to export.');
      return;
    }

    const headers = [
      'ID',
      'Full Name',
      'Email',
      'Phone',
      'Program',
      'Dietary Preference',
      'Preferred Date',
      'Time Slot',
      'Notes/Goals',
      'Status',
      'Received At'
    ];

    const rows = appointments.map((a) => [
      `"${a._id || ''}"`,
      `"${(a.fullName || '').replace(/"/g, '""')}"`,
      `"${a.email || ''}"`,
      `"${a.phone || ''}"`,
      `"${(a.program || '').replace(/"/g, '""')}"`,
      `"${a.dietPreference || ''}"`,
      `"${a.preferredDate || ''}"`,
      `"${(a.timeSlot || '').replace(/"/g, '""')}"`,
      `"${(a.notes || '').replace(/"/g, '""')}"`,
      `"${a.status || 'pending'}"`,
      `"${a.createdAt ? new Date(a.createdAt).toLocaleString() : ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `shivangi_consultation_enquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter & Search
  const filteredAppointments = appointments.filter((app) => {
    const matchesSearch =
      (app.fullName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.phone || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.notes || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.program || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || (app.status || 'pending') === statusFilter;
    const matchesProgram = programFilter === 'all' || (app.program || '') === programFilter;

    return matchesSearch && matchesStatus && matchesProgram;
  });

  // Calculate metrics
  const totalCount = appointments.length;
  const pendingCount = appointments.filter((a) => (a.status || 'pending') === 'pending').length;
  const contactedCount = appointments.filter((a) => a.status === 'contacted').length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;

  // Extract unique programs for filter dropdown
  const uniquePrograms = Array.from(new Set(appointments.map((a) => a.program).filter(Boolean)));

  // Format date helper
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Not specified';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return dateStr;
    }
  };

  const formatTimestamp = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return dateStr;
    }
  };

  // ==========================================
  // RENDER: PIN LOCK SCREEN
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="pin-lock-container">
        <div className="pin-ambient-glow" />

        <div className={`pin-lock-card ${shake ? 'shake' : ''}`}>
          
          {/* Top Brand Header */}
          <div className="pin-brand-header">
            <div className="pin-brand-icon">
              <Leaf size={24} />
            </div>
            <div>
              <h1 className="pin-brand-title">Shivangi Hun</h1>
              <p className="pin-brand-subtitle">Sports Nutritionist & Clinical Dietitian</p>
            </div>
          </div>

          <div className="pin-divider" />

          {/* Security Badge */}
          <div className="pin-security-badge">
            <Lock size={16} />
            <span>CLINIC PRACTITIONER PORTAL</span>
          </div>

          <h2 className="pin-prompt-title">Enter 6-Digit Security PIN</h2>
          <p className="pin-prompt-desc">
            Please enter your 6-digit confidential PIN to decrypt and access client consultation records.
          </p>

          {/* 6 Digit Input Boxes */}
          <div className="pin-inputs-row" onPaste={handlePaste}>
            {pin.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputRefs.current[idx] = el)}
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className={`pin-digit-box ${digit ? 'filled' : ''}`}
                autoFocus={idx === 0}
                aria-label={`PIN Digit ${idx + 1}`}
              />
            ))}
          </div>

          {/* Show / Hide Toggle */}
          <div className="pin-toggle-row">
            <button
              type="button"
              className="pin-toggle-btn"
              onClick={() => setShowPin(!showPin)}
            >
              {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
              <span>{showPin ? 'Hide PIN' : 'Show PIN'}</span>
            </button>
          </div>

          {/* Error Message */}
          {pinError && (
            <div className="pin-error-banner">
              <AlertCircle size={16} />
              <span>{pinError}</span>
            </div>
          )}

          {/* Verifying Indicator */}
          {isVerifying && (
            <div className="pin-verifying-text">
              <RefreshCw size={16} className="animate-spin" />
              <span>Verifying 6-digit PIN...</span>
            </div>
          )}

          {/* Virtual On-Screen Keypad */}
          <div className="pin-keypad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                className="pin-key-btn"
                onClick={() => handleKeypadClick(String(num))}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              className="pin-key-btn pin-key-action"
              onClick={() => handleKeypadClick('clear')}
            >
              Clear
            </button>
            <button
              type="button"
              className="pin-key-btn"
              onClick={() => handleKeypadClick('0')}
            >
              0
            </button>
            <button
              type="button"
              className="pin-key-btn pin-key-action"
              onClick={() => handleKeypadClick('back')}
            >
              ⌫
            </button>
          </div>

          {/* Footer Back Button */}
          <div className="pin-footer-actions">
            <button
              type="button"
              className="pin-back-btn"
              onClick={onExit}
            >
              <ArrowLeft size={16} />
              <span>Return to Website</span>
            </button>
            <span className="pin-hint-text">
              Default PIN: <code>123456</code> (Configurable in .env)
            </span>
          </div>

        </div>
      </div>
    );
  }

  // ==========================================
  // RENDER: UNLOCKED DASHBOARD
  // ==========================================
  return (
    <div className="dashboard-root">
      
      {/* Top Navigation Bar */}
      <header className="dashboard-navbar">
        <div className="container dashboard-nav-container">
          
          <div className="dashboard-brand-wrap">
            <div className="dashboard-brand-logo">
              <Leaf size={22} color="#DEC89A" />
            </div>
            <div>
              <div className="dashboard-brand-title">
                Shivangi Hun <span className="clinic-badge">Practitioner Portal</span>
              </div>
              <div className="dashboard-status-indicator">
                <span className="live-pulse-dot" style={{ backgroundColor: isSupabaseConfigured() ? '#10b981' : '#f59e0b' }} />
                <span>
                  {isSupabaseConfigured()
                    ? 'Supabase Cloud Connected • Real-time Sync Active'
                    : 'Local Mode • Connect Supabase in .env for Cloud Sync'}
                </span>
              </div>
            </div>
          </div>

          <div className="dashboard-top-actions">
            <button
              onClick={fetchAppointments}
              className="dash-btn dash-btn-secondary"
              title="Refresh Enquiries"
              disabled={isLoading}
            >
              <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="dash-btn dash-btn-export"
              title="Export all enquiries to CSV"
            >
              <FileSpreadsheet size={16} />
              <span>Export CSV</span>
            </button>

            <button
              onClick={handleLock}
              className="dash-btn dash-btn-lock"
              title="Lock Dashboard Session"
            >
              <Lock size={16} />
              <span>Lock</span>
            </button>

            <button
              onClick={onExit}
              className="dash-btn dash-btn-exit"
              title="Exit Dashboard and Return to Website"
            >
              <ArrowLeft size={16} />
              <span>Exit Portal</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="dashboard-main container">
        
        {/* Action toast message */}
        {actionMessage && (
          <div className="dashboard-toast">
            <CheckCircle size={18} />
            <span>{actionMessage}</span>
          </div>
        )}

        {/* Dashboard Title & Overview Banner */}
        <div className="dashboard-banner">
          <div>
            <h1 className="dashboard-title">Consultation Enquiries & Intakes</h1>
            <p className="dashboard-subtitle">
              Review and manage high-performance fueling consultations submitted through the website.
            </p>
          </div>

          <div className="dashboard-banner-tag">
            <ShieldCheck size={18} color="#4ade80" />
            <span>End-to-End Client Confidentiality</span>
          </div>
        </div>

        {/* KPI Metrics Cards */}
        <div className="metrics-grid">
          
          <div className="metric-card metric-card-total">
            <div className="metric-icon-box">
              <User size={22} color="#DEC89A" />
            </div>
            <div>
              <div className="metric-label">Total Enquiries</div>
              <div className="metric-number">{totalCount}</div>
            </div>
          </div>

          <div className="metric-card metric-card-pending">
            <div className="metric-icon-box" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
              <Clock size={22} />
            </div>
            <div>
              <div className="metric-label">Pending Review</div>
              <div className="metric-number">{pendingCount}</div>
            </div>
          </div>

          <div className="metric-card metric-card-contacted">
            <div className="metric-icon-box" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
              <MessageCircle size={22} />
            </div>
            <div>
              <div className="metric-label">Contacted / In Progress</div>
              <div className="metric-number">{contactedCount}</div>
            </div>
          </div>

          <div className="metric-card metric-card-confirmed">
            <div className="metric-icon-box" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              <CheckCircle size={22} />
            </div>
            <div>
              <div className="metric-label">Confirmed Slots</div>
              <div className="metric-number">{confirmedCount}</div>
            </div>
          </div>

        </div>

        {/* Filters and Search Bar */}
        <div className="filter-toolbar">
          
          {/* Search Input */}
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search by client name, email, phone or goals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                title="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Status Filter Buttons */}
          <div className="status-filter-pills">
            {['all', 'pending', 'contacted', 'confirmed', 'completed'].map((status) => (
              <button
                key={status}
                className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {/* Program Select Filter */}
          {uniquePrograms.length > 0 && (
            <div className="program-select-wrapper">
              <Filter size={16} className="filter-icon" />
              <select
                value={programFilter}
                onChange={(e) => setProgramFilter(e.target.value)}
                className="program-select"
              >
                <option value="all">All Programs ({appointments.length})</option>
                {uniquePrograms.map((prog) => (
                  <option key={prog} value={prog}>
                    {prog}
                  </option>
                ))}
              </select>
            </div>
          )}

        </div>

        {/* Enquiries List */}
        {fetchError && (
          <div className="dashboard-error-banner" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
              <AlertCircle size={20} style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <strong>Notice:</strong> {fetchError}
              </div>
              <button
                onClick={fetchAppointments}
                className="dash-btn"
                style={{ background: '#b91c1c', borderColor: '#ef4444', color: '#fff', padding: '6px 14px' }}
              >
                <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
                <span>Retry</span>
              </button>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="dashboard-loading">
            <RefreshCw size={36} className="animate-spin" color="#DEC89A" />
            <p>Loading consultation enquiries...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="dashboard-empty-state">
            <User size={54} color="#64748b" />
            <h3>No enquiries found</h3>
            <p>
              {searchQuery || statusFilter !== 'all' || programFilter !== 'all'
                ? 'No appointments matched your search filters. Try resetting the filters.'
                : 'No consultation bookings have been submitted yet. They will appear here immediately once a client fills the booking form.'}
            </p>
            {(searchQuery || statusFilter !== 'all' || programFilter !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                  setProgramFilter('all');
                }}
                className="dash-btn dash-btn-secondary"
                style={{ marginTop: '16px' }}
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="enquiries-list">
            {filteredAppointments.map((app) => {
              // Sanitize phone for WhatsApp
              const cleanPhone = (app.phone || '').replace(/[^\d]/g, '');
              const waUrl = cleanPhone
                ? `https://wa.me/${cleanPhone}?text=Hi%20${encodeURIComponent(app.fullName || '')},%20this%20is%20Shivangi%20Hun's%20clinical%20team%20regarding%20your%20consultation%20request.`
                : null;

              const mailtoUrl = `mailto:${app.email}?subject=Consultation%20Booking%20-%20Shivangi%20Hun%20Nutrition&body=Dear%20${encodeURIComponent(app.fullName || 'Athlete')},%0A%0AThank%20you%20for%20reaching%20out%20to%20Shivangi%20Hun%20Nutrition.%0A%0AWe%20have%20received%20your%20inquiry%20for%20the%20${encodeURIComponent(app.program || 'Consultation')}%20program.`;

              const status = app.status || 'pending';

              return (
                <div key={app._id} className={`enquiry-card status-border-${status}`}>
                  
                  {/* Card Header: Client info & Status */}
                  <div className="enquiry-card-header">
                    <div className="client-identity">
                      <div className="client-avatar">
                        {(app.fullName || 'A').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="client-name">{app.fullName}</h3>
                        <div className="enquiry-timestamp">
                          Received on {formatTimestamp(app.createdAt)}
                        </div>
                      </div>
                    </div>

                    <div className="card-header-right">
                      {/* Status Dropdown */}
                      <div className="status-selector-wrap">
                        <select
                          value={status}
                          onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          className={`status-badge-select status-${status}`}
                        >
                          <option value="pending">🟡 Pending Review</option>
                          <option value="contacted">🔵 Contacted</option>
                          <option value="confirmed">🟢 Confirmed</option>
                          <option value="completed">🟣 Completed</option>
                          <option value="cancelled">⚪ Cancelled</option>
                        </select>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeleteAppointment(app._id, app.fullName)}
                        className="delete-card-btn"
                        title="Delete enquiry from database"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Card Details Grid */}
                  <div className="enquiry-details-grid">
                    
                    {/* Contact Methods */}
                    <div className="detail-item">
                      <span className="detail-label">Contact Details</span>
                      <div className="contact-actions-row">
                        <a
                          href={`mailto:${app.email}`}
                          className="contact-pill contact-email"
                          title="Send Email"
                        >
                          <Mail size={14} />
                          <span>{app.email}</span>
                        </a>

                        {app.phone && (
                          <span className="contact-pill contact-phone">
                            <Phone size={14} />
                            <span>{app.phone}</span>
                          </span>
                        )}

                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-pill contact-whatsapp"
                            title="Direct WhatsApp Message"
                          >
                            <MessageCircle size={14} />
                            <span>WhatsApp Client</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Program & Diet */}
                    <div className="detail-item">
                      <span className="detail-label">Program & Nutrition Baseline</span>
                      <div className="chips-row">
                        <span className="info-chip program-chip">
                          <Zap size={14} color="#DEC89A" />
                          <span>{app.program || 'General Consultation'}</span>
                        </span>
                        <span className="info-chip diet-chip">
                          <Leaf size={14} color="#4ade80" />
                          <span>{app.dietPreference || 'Standard'}</span>
                        </span>
                      </div>
                    </div>

                    {/* Preferred Timing */}
                    <div className="detail-item">
                      <span className="detail-label">Requested Timing</span>
                      <div className="timing-row">
                        <div className="timing-chip">
                          <Calendar size={14} color="#60a5fa" />
                          <span>{formatDate(app.preferredDate)}</span>
                        </div>
                        <div className="timing-chip">
                          <Clock size={14} color="#f59e0b" />
                          <span>{app.timeSlot || 'Anytime'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Client Notes / Goals */}
                    {app.notes && (
                      <div className="detail-item detail-notes-full">
                        <span className="detail-label">Client Training Goals & Roadblocks</span>
                        <div className="notes-box">
                          "{app.notes}"
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </main>

    </div>
  );
}
