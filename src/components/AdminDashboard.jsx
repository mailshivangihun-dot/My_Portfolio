import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  RefreshCw, 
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
  MessageCircle,
  FileSpreadsheet,
  Zap,
  X,
  LogIn,
  LogOut,
  UserCheck,
  UploadCloud,
  Sparkles
} from 'lucide-react';
import './AdminDashboard.css';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function AdminDashboard({ onExit }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Authentication form state
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Appointments state
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [programFilter, setProgramFilter] = useState('all');
  const [actionMessage, setActionMessage] = useState('');

  // Unsynced local enquiries check
  const [unsyncedCount, setUnsyncedCount] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  // Single authorized practitioner email
  const authorizedPractitionerEmail = (
    import.meta.env.VITE_PRACTITIONER_EMAIL || 'mailshivangihun@gmail.com'
  ).toLowerCase().trim();

  // Check Supabase session or active local practitioner session on mount
  useEffect(() => {
    let subscription = null;

    if (isSupabaseConfigured() && supabase) {
      // Fetch current session from Supabase
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          const userEmail = (session.user.email || '').toLowerCase().trim();
          if (authorizedPractitionerEmail && userEmail !== authorizedPractitionerEmail) {
            supabase.auth.signOut();
            setCurrentUser(null);
            setIsAuthenticated(false);
            return;
          }
          setCurrentUser(session.user);
          setIsAuthenticated(true);
        }
      });

      // Listen for auth state changes (login, logout, token refresh)
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          const userEmail = (session.user.email || '').toLowerCase().trim();
          if (authorizedPractitionerEmail && userEmail !== authorizedPractitionerEmail) {
            supabase.auth.signOut();
            setCurrentUser(null);
            setIsAuthenticated(false);
            return;
          }
          setCurrentUser(session.user);
          setIsAuthenticated(true);
        } else {
          setCurrentUser(null);
          setIsAuthenticated(false);
        }
      });
      subscription = data.subscription;
    } else {
      // Local fallback session check if Supabase is offline/not configured
      const localSession = sessionStorage.getItem('shivangi_practitioner_auth');
      if (localSession) {
        try {
          const user = JSON.parse(localSession);
          setCurrentUser(user);
          setIsAuthenticated(true);
        } catch {
          // ignore
        }
      }
    }

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // Fetch enquiries & inspect local storage whenever authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchAppointments();
      checkUnsyncedItems();
    }
  }, [isAuthenticated]);

  // Real-time Supabase database listener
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

  // Inspect local storage for offline records
  const checkUnsyncedItems = () => {
    try {
      const stored = localStorage.getItem('shivangi_appointments');
      const list = stored ? JSON.parse(stored) : [];
      setUnsyncedCount(list.length);
    } catch {
      setUnsyncedCount(0);
    }
  };

  // Sync local offline enquiries to Supabase Cloud
  const handleSyncLocalToSupabase = async () => {
    if (!isSupabaseConfigured() || !supabase) return;
    setIsSyncing(true);
    try {
      const stored = localStorage.getItem('shivangi_appointments');
      const list = stored ? JSON.parse(stored) : [];
      if (list.length === 0) return;

      const rowsToInsert = list.map((item) => ({
        full_name: item.fullName || 'Anonymous Client',
        email: item.email || 'client@example.com',
        phone: item.phone || '',
        program: item.program || 'Elite Athlete High-Performance Fueling',
        diet_preference: item.dietPreference || 'Vegetarian / Eggetarian',
        preferred_date: item.preferredDate || null,
        time_slot: item.timeSlot || 'Morning (09:00 AM - 12:00 PM)',
        notes: item.notes || '',
        status: item.status || 'pending',
      }));

      const { error } = await supabase.from('appointments').insert(rowsToInsert);
      if (error) throw error;

      localStorage.removeItem('shivangi_appointments');
      setUnsyncedCount(0);
      setActionMessage(`Successfully synced ${rowsToInsert.length} enquiry record(s) to Supabase Cloud!`);
      setTimeout(() => setActionMessage(''), 4000);
      fetchAppointments();
    } catch (err) {
      console.error('Error syncing local items:', err);
      alert('Error syncing local items to Supabase: ' + err.message);
    } finally {
      setIsSyncing(false);
    }
  };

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

  // Practitioner Sign In / Registration Handler
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccess('');

    const email = authEmail.trim();
    const password = authPassword;

    if (!email || !password) {
      setAuthError('Please enter both email and password.');
      setAuthLoading(false);
      return;
    }

    try {
      if (isSupabaseConfigured() && supabase) {
        if (authMode === 'signin') {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (error) throw error;

          if (data?.user) {
            const userEmail = (data.user.email || '').toLowerCase().trim();
            if (authorizedPractitionerEmail && userEmail !== authorizedPractitionerEmail) {
              await supabase.auth.signOut();
              throw new Error(
                `Access Denied: This portal is exclusively reserved for practitioner ${authorizedPractitionerEmail}. Other accounts cannot access client intake data.`
              );
            }
            setCurrentUser(data.user);
            setIsAuthenticated(true);
          }
        } else {
          // Sign Up: strictly restrict registration to the authorized practitioner email only
          if (authorizedPractitionerEmail && email.toLowerCase() !== authorizedPractitionerEmail) {
            throw new Error(
              `Registration Restricted: Only the designated practitioner (${authorizedPractitionerEmail}) can register an account for this portal.`
            );
          }

          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: 'Shivangi Hun',
                role: 'practitioner',
              },
            },
          });

          if (error) throw error;

          if (data?.session) {
            setCurrentUser(data.user);
            setIsAuthenticated(true);
          } else if (data?.user) {
            setAuthSuccess(
              `Practitioner account registered! If email confirmation is required by Supabase, please verify ${email} before signing in.`
            );
            setAuthMode('signin');
          }
        }
      } else {
        // Local mode fallback when Supabase keys are not set in .env
        const localUser = {
          email,
          user_metadata: { full_name: 'Shivangi Hun (Local Mode)' },
        };
        sessionStorage.setItem('shivangi_practitioner_auth', JSON.stringify(localUser));
        setCurrentUser(localUser);
        setIsAuthenticated(true);
      }
    } catch (err) {
      console.error('Authentication error:', err);
      let msg = err.message || 'Authentication failed. Please check your credentials.';
      if (msg.includes('Invalid login credentials')) {
        msg = 'Invalid email or password. If you haven’t created your account yet, switch to "Create Account" above.';
      } else if (msg.includes('Email not confirmed')) {
        msg = 'Email address not yet confirmed. Please verify your email or disable "Confirm email" in Supabase Auth settings.';
      }
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  // Practitioner Sign Out Handler
  const handleSignOut = async () => {
    try {
      if (isSupabaseConfigured() && supabase) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.warn('Sign out warning:', err);
    } finally {
      sessionStorage.removeItem('shivangi_practitioner_auth');
      sessionStorage.removeItem('shivangi_dashboard_auth');
      setCurrentUser(null);
      setIsAuthenticated(false);
      setAuthPassword('');
    }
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
  // RENDER: PRACTITIONER SIGN IN SCREEN
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-ambient-glow" />

        <div className="auth-card">
          
          {/* Brand Header */}
          <div className="auth-brand-header">
            <div className="auth-brand-icon">
              <Leaf size={24} />
            </div>
            <div>
              <h1 className="auth-brand-title">Shivangi Hun</h1>
              <p className="auth-brand-subtitle">Sports Nutritionist & Clinical Dietitian</p>
            </div>
          </div>

          <div className="auth-divider" />

          {/* Security Badge */}
          <div className="auth-security-badge">
            <ShieldCheck size={15} />
            <span>CLINIC PRACTITIONER PORTAL</span>
          </div>

          <h2 className="auth-prompt-title">
            {authMode === 'signin' ? 'Practitioner Sign In' : 'Create Practitioner Account'}
          </h2>
          <p className="auth-prompt-desc">
            {authMode === 'signin'
              ? 'Sign in with your verified clinic credentials to securely access consultation enquiries and intake records.'
              : 'Register your nutritionist administrator account to start managing consultation bookings in real time.'}
          </p>

          {/* Mode Switch Tabs */}
          <div className="auth-mode-tabs">
            <button
              type="button"
              className={`auth-mode-tab ${authMode === 'signin' ? 'active' : ''}`}
              onClick={() => {
                setAuthMode('signin');
                setAuthError('');
                setAuthSuccess('');
              }}
            >
              <LogIn size={15} />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              className={`auth-mode-tab ${authMode === 'signup' ? 'active' : ''}`}
              onClick={() => {
                setAuthMode('signup');
                setAuthError('');
                setAuthSuccess('');
              }}
            >
              <UserCheck size={15} />
              <span>Create Account</span>
            </button>
          </div>

          {/* Error & Success Alerts */}
          {authError && (
            <div className="auth-alert auth-alert-error">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          {authSuccess && (
            <div className="auth-alert auth-alert-success">
              <CheckCircle size={16} />
              <span>{authSuccess}</span>
            </div>
          )}

          {/* Auth Form */}
          <form onSubmit={handleAuthSubmit} className="auth-form">
            <div className="auth-field-group">
              <label className="auth-label" htmlFor="practitioner-email">
                Practitioner Email
              </label>
              <div className="auth-input-wrapper">
                <Mail size={17} className="auth-input-icon" />
                <input
                  id="practitioner-email"
                  type="email"
                  required
                  placeholder="e.g. shivangi@nutritionist.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="auth-input"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="auth-field-group">
              <div className="auth-label-row">
                <label className="auth-label" htmlFor="practitioner-password">
                  Password
                </label>
              </div>
              <div className="auth-input-wrapper">
                <Lock size={17} className="auth-input-icon" />
                <input
                  id="practitioner-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="auth-input"
                  autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={authLoading}
            >
              {authLoading ? (
                <>
                  <RefreshCw size={17} className="animate-spin" />
                  <span>{authMode === 'signin' ? 'Signing In...' : 'Registering Account...'}</span>
                </>
              ) : (
                <>
                  {authMode === 'signin' ? <LogIn size={17} /> : <UserCheck size={17} />}
                  <span>{authMode === 'signin' ? 'Sign In to Portal' : 'Register Account'}</span>
                </>
              )}
            </button>
          </form>

          {/* Supabase status indicator */}
          <div className="auth-status-pill">
            <span
              className="live-pulse-dot"
              style={{ backgroundColor: isSupabaseConfigured() ? '#10b981' : '#f59e0b' }}
            />
            <span>
              {isSupabaseConfigured()
                ? 'Supabase Cloud Auth Active • Shared Database'
                : 'Local Mode Active • Configure .env for Cloud Sync'}
            </span>
          </div>

          {/* Footer Back Button */}
          <div className="auth-footer-actions">
            <button
              type="button"
              className="auth-back-btn"
              onClick={onExit}
            >
              <ArrowLeft size={16} />
              <span>Return to Website</span>
            </button>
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
            {/* Authenticated user badge */}
            <div className="dash-user-badge">
              <div className="dash-user-avatar">
                {currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : 'S'}
              </div>
              <div className="dash-user-info">
                <span className="dash-user-role">Practitioner</span>
                <span className="dash-user-email" title={currentUser?.email || ''}>
                  {currentUser?.email || 'Shivangi Hun'}
                </span>
              </div>
            </div>

            {/* If local storage has items not yet on cloud, offer one-click sync */}
            {isSupabaseConfigured() && unsyncedCount > 0 && (
              <button
                onClick={handleSyncLocalToSupabase}
                className="dash-btn dash-btn-sync"
                title={`Push ${unsyncedCount} local enquiry to Supabase Cloud so all team members can see it`}
                disabled={isSyncing}
              >
                <UploadCloud size={16} className={isSyncing ? 'animate-spin' : ''} />
                <span>Sync {unsyncedCount} to Cloud</span>
              </button>
            )}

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
              onClick={handleSignOut}
              className="dash-btn dash-btn-signout"
              title="Sign Out of Practitioner Portal"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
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
                          href={mailtoUrl}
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
