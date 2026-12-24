import React, { useState, useEffect, useRef } from 'react';
import {
  Lock,
  ShieldCheck,
  RefreshCw,
  Search,
  Mail,
  Calendar,
  Clock,
  User,
  Trash2,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  MessageCircle,
  X,
  LogIn,
  UserCheck,
  UploadCloud,
  BookOpen,
  Images,
  Star,
  Plus,
  Edit3,
  Globe,
  Package,
  RotateCcw,
  Dna,
  BellOff,
  MapPin,
  LayoutDashboard,
  Users,
  Loader2,
} from 'lucide-react';
import './AdminDashboard.css';
import ClientRosterView from './ClientRosterView';
import CalendarView from './CalendarView';
import PortalSidebar from './PortalSidebar';
import NotificationStrip from './NotificationStrip';
import EnquiryTable from './EnquiryTable';
import {
  FilterButtons,
  ListState,
  PageHeader,
  PreferredDate,
  SearchField,
  SummaryCards,
} from './PortalUI';
import BookAppointmentModal from './BookAppointmentModal';
import {
  getSavedPractitionerWhatsApp,
  savePractitionerWhatsApp,
} from '../lib/whatsappService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { fetchActiveClients, removeClientFromRoster } from '../lib/clientsService';
import {
  createAppointment,
  fetchAppointments,
  findUpcomingAppointment,
  updateAppointment,
} from '../lib/appointmentsService';
import {
  getStoredStories,
  saveStoredStories,
  compressImage,
  uploadStoryImage,
  saveStoryToSupabase,
  deleteStoryFromSupabase,
  toggleStoryPublishInSupabase,
  syncStoriesWithSupabase,
  fetchStoriesFromSupabase
} from '../lib/storiesService';
import {
  getStoredPrograms,
  saveStoredPrograms,
  resetToDefaultPrograms,
  fetchProgramsFromSupabase,
  saveProgramToSupabase,
  deleteProgramFromSupabase,
  toggleProgramPublishInSupabase,
  toggleProgramFeaturedInSupabase
} from '../lib/programsService';

export default function AdminDashboard({ onExit }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Authentication formm state
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Enquiries state
  const [enquiries, setEnquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [programFilter, setProgramFilter] = useState('all');
  const [actionMessage, setActionMessage] = useState('');

  // Unsynced local enquiries check
  const [unsyncedCount, setUnsyncedCount] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  // Sidebar navigation state: 'dashboard' | 'client-roster'
  const [sidebarPage, setSidebarPage] = useState('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Client roster and booked appointments, loaded from their own tables
  const [clients, setClients] = useState([]);
  const [hasLoadedClients, setHasLoadedClients] = useState(false);
  const [clientsError, setClientsError] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [appointmentsError, setAppointmentsError] = useState('');
  const bookingsRequestRef = useRef(0);

  // WhatsApp Appointment Booking state
  const [practitionerWhatsApp, setPractitionerWhatsApp] = useState(() =>
    getSavedPractitionerWhatsApp()
  );
  const [bookingModalClient, setBookingModalClient] = useState(null);

  const handlePractitionerWhatsAppChange = (value) => {
    setPractitionerWhatsApp(value);
    savePractitionerWhatsApp(value);
  };

  // Load the roster and booked appointments. Only the latest request is applied,
  // so a slow earlier response cannot overwrite newer data.
  const refreshBookings = async () => {
    const requestId = ++bookingsRequestRef.current;
    const [clientsResult, appointmentsResult] = await Promise.allSettled([
      fetchActiveClients(),
      fetchAppointments(),
    ]);
    if (requestId !== bookingsRequestRef.current) return;

    if (clientsResult.status === 'fulfilled') {
      setClients(clientsResult.value);
      setClientsError('');
    } else {
      console.error('Error loading client roster:', clientsResult.reason);
      setClientsError(clientsResult.reason?.message || 'Could not load clients');
    }

    if (appointmentsResult.status === 'fulfilled') {
      setAppointments(appointmentsResult.value);
      setAppointmentsError('');
    } else {
      console.error('Error loading appointments:', appointmentsResult.reason);
      setAppointmentsError(appointmentsResult.reason?.message || 'Unknown error');
    }

    setHasLoadedClients(true);
  };

  // Creates the appointment, or updates it when details.appointmentId is set
  const handleAppointmentBooked = async (client, details) => {
    try {
      let { appointmentId } = details;
      if (appointmentId) {
        await updateAppointment(appointmentId, details);
      } else {
        appointmentId = await createAppointment(client, details);
      }
      refreshBookings();

      setActionMessage(
        details.whatsappSent
          ? 'Appointment saved & WhatsApp confirmation sent!'
          : 'Appointment scheduled and saved to Calendar!'
      );
      setTimeout(() => setActionMessage(''), 4000);
      return { success: true, appointmentId };
    } catch (err) {
      console.error('Error saving booked appointment:', err);
      return { success: false, error: err?.message || 'Could not save appointment to database.' };
    }
  };

  const handleRemoveClient = async (client) => {
    const name = client.fullName || 'this client';
    if (
      !window.confirm(
        `Remove ${name} from the client roster? Their appointments will stay in the calendar.`
      )
    ) {
      return;
    }

    try {
      await removeClientFromRoster(client.clientId);
      refreshBookings();
      setActionMessage(`${name} removed from the roster`);
      setTimeout(() => setActionMessage(''), 3000);
    } catch (err) {
      console.error('Error removing client:', err);
      alert('Error removing client: ' + (err?.message || ''));
    }
  };

  // Tab navigation state: 'enquiries' | 'dna-bookings' | 'stories' | 'programs'
  const [activeTab, setActiveTab] = useState('enquiries');

  // DNA Kit requests state
  const [dnaSearchQuery, setDnaSearchQuery] = useState('');
  const [dnaStatusFilter, setDnaStatusFilter] = useState('all');
  const [copiedRefId, setCopiedRefId] = useState(null);
  const [copiedAddressId, setCopiedAddressId] = useState(null);

  // Browser desktop notification state
  const [notificationPermission, setNotificationPermission] = useState(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'denied';
  });
  const [dismissedNotifBanner, setDismissedNotifBanner] = useState(false);
  const [newRequestToast, setNewRequestToast] = useState(null);
  const [showPermissionGuide, setShowPermissionGuide] = useState(false);

  // Tracking known IDs to alert only on genuinely new incoming requests
  const knownIdsRef = useRef(new Set());
  const isInitialLoadRef = useRef(true);

  // Stories management state
  const [storiesList, setStoriesList] = useState([]);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [editingStoryId, setEditingStoryId] = useState(null);
  const [storyFormData, setStoryFormData] = useState({
    title: '',
    category: 'Sports Performance',
    tag: '',
    date: '',
    readTime: '4 min read',
    excerpt: '',
    content: '',
    imageUrl: '',
    published: true,
  });
  const [storyImageUploading, setStoryImageUploading] = useState(false);
  const [storySaving, setStorySaving] = useState(false);
  const [storyUrlInput, setStoryUrlInput] = useState('');
  const [storySearchQuery, setStorySearchQuery] = useState('');
  const [storyCategoryFilter, setStoryCategoryFilter] = useState('all');

  // Programs & Packages management state
  const [programsList, setProgramsList] = useState(() => getStoredPrograms());
  const [isProgramModalOpen, setIsProgramModalOpen] = useState(false);
  const [editingProgramId, setEditingProgramId] = useState(null);
  const [programSearchQuery, setProgramSearchQuery] = useState('');
  const [programFormData, setProgramFormData] = useState({
    title: '',
    badge: 'SPECIALIZED FOR ATHLETES',
    featured: false,
    price: '',
    period: '/ month',
    subtitle: '',
    description: '',
    featuresText: '',
    idealFor: '',
    cta: 'Select Program',
    published: true,
  });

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
          const localSession = sessionStorage.getItem('shivangi_practitioner_auth');
          if (localSession) {
            try {
              const user = JSON.parse(localSession);
              setCurrentUser(user);
              setIsAuthenticated(true);
              return;
            } catch {
              // ignore
            }
          }
          setCurrentUser(null);
          setIsAuthenticated(false);
        }
      });
      subscription = data.subscription;

      // Also check local session on mount if Supabase session hasn't returned one yet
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

  // Fetch enquiries & sync central data from Supabase whenever authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchEnquiries();
      checkUnsyncedItems();

      // Central Stories sync
      const currentStories = getStoredStories();
      setStoriesList(currentStories);
      fetchStoriesFromSupabase().then((res) => {
        if (res && res.length > 0) setStoriesList(res);
      });

      // Central Programs & Packages sync
      const currentPrograms = getStoredPrograms();
      setProgramsList(currentPrograms);
      fetchProgramsFromSupabase().then((res) => {
        if (res && res.length > 0) setProgramsList(res);
      });
    }
  }, [isAuthenticated]);

  // Reload the roster and appointments whenever enquiries load or change, since
  // the database updates `clients` from enquiry status
  useEffect(() => {
    if (isAuthenticated) refreshBookings();
  }, [isAuthenticated, enquiries]);

  // ==========================================
  // REAL-TIME NOTIFICATIONS & DNA HELPERS
  // ==========================================

  // Synthesize acoustic chime using Web Audio API (cross-browser, zero external assets required)
  const playNotificationChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const now = ctx.currentTime;

      // Note 1: 587.33Hz (D5)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now);
      gain1.gain.setValueAtTime(0.2, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.32);

      // Note 2: 880Hz (A5)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880, now + 0.12);
      gain2.gain.setValueAtTime(0.25, now + 0.12);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.6);
    } catch (e) {
      console.warn('Audio chime notice:', e);
    }
  };

  // Helper to distinguish MUHDO DNA kit requests from standard consultation enquiries
  const isDnaBooking = (item) => {
    if (!item) return false;
    const prog = (item.program || '').toLowerCase();
    const notes = (item.notes || '').toLowerCase();
    const id = String(item._id || item.id || '').toLowerCase();
    return (
      prog.includes('dna') ||
      prog.includes('muhdo') ||
      notes.includes('muhdo') ||
      notes.includes('dna test') ||
      notes.includes('dna order') ||
      id.startsWith('muhdo_')
    );
  };

  // Helper to parse detailed DNA information from notes or direct properties
  const parseDnaOrder = (app) => {
    if (!app) {
      return {
        orderRef: '',
        profileFocus: '',
        focusAreas: [],
        preferredSlot: '',
        collectionVenue: 'Centre for Sports Science (CSS), Gate No. 8, Sree Kanteerava Stadium, Bengaluru',
        shippingAddress: '',
        clientNotes: '',
      };
    }
    const notes = app.notes || '';

    // Order / Enquiry Reference extraction
    let orderRef = app.orderReference || '';
    if (!orderRef) {
      const match = notes.match(/\[MUHDO DNA (?:TEST ORDER|KIT ENQUIRY)\s*-\s*([A-Za-z0-9-_]+)\]/i);
      if (match) orderRef = match[1];
    }
    if (!orderRef && app._id && String(app._id).startsWith('muhdo_')) {
      orderRef = 'MUHDO-' + String(app._id).replace('muhdo_', '').slice(-5);
    }
    if (!orderRef) {
      orderRef = 'DNA-' + String(app._id || 'KIT').slice(-5);
    }

    // Profile Focus / Sport
    let profileFocus = app.dietPreference || '';
    const focusMatch = notes.match(/Profile Focus:\s*([^\n\r]+)/i);
    if (focusMatch) profileFocus = focusMatch[1].trim();

    // Selected Focus Areas
    let focusAreas = [];
    const areasMatch = notes.match(/Selected Focus Areas:\s*([^\n\r]+)/i);
    if (areasMatch) {
      focusAreas = areasMatch[1].split(',').map((s) => s.trim()).filter(Boolean);
    }

    // Preferred Consultation Slot
    let preferredSlot = app.preferredDate || '';
    const slotMatch = notes.match(/Preferred Consultation Slot:\s*([^\n\r]+)/i);
    if (slotMatch) preferredSlot = slotMatch[1].trim();

    // Collection & Payment Venue
    let collectionVenue = 'Centre for Sports Science (CSS), Gate No. 8, Sree Kanteerava Stadium, Bengaluru';
    const venueMatch = notes.match(/Collection & Payment:\s*([^\n\r]+)/i);
    if (venueMatch) collectionVenue = venueMatch[1].trim();

    // Legacy Shipping Address
    let shippingAddress = '';
    const addrMatch = notes.match(/Shipping Address:\s*([^\n\r]+)/i);
    if (addrMatch) shippingAddress = addrMatch[1].trim();

    // Client Notes
    let clientNotes = '';
    const clientNotesMatch = notes.match(/Client Notes:\s*([\s\S]+)$/i);
    if (clientNotesMatch) {
      const text = clientNotesMatch[1].trim();
      if (text.toLowerCase() !== 'none provided') {
        clientNotes = text;
      }
    }

    return {
      orderRef,
      profileFocus,
      focusAreas,
      preferredSlot,
      collectionVenue,
      shippingAddress,
      clientNotes,
    };
  };

  // Register Service Worker for ultra-reliable background desktop notifications
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.warn('SW registration notice:', err);
      });

      const handleSwMessage = (e) => {
        if (e.data?.type === 'SWITCH_TAB' && e.data.tab) {
          setActiveTab(e.data.tab);
        }
      };
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
      return () => navigator.serviceWorker.removeEventListener('message', handleSwMessage);
    }
  }, []);

  // Request browser notification permissions
  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      alert('This browser does not support desktop notifications.');
      return 'denied';
    }

    if (Notification.permission === 'denied') {
      setShowPermissionGuide(true);
      return 'denied';
    }

    try {
      let res;
      try {
        res = await Notification.requestPermission();
      } catch {
        res = await new Promise((resolve) => Notification.requestPermission(resolve));
      }
      setNotificationPermission(res);

      if (res === 'granted') {
        setActionMessage('🔔 Real-Time Browser Notifications Enabled!');
        playNotificationChime();
        triggerBrowserNotification(
          {
            _id: 'test_welcome_' + Date.now(),
            fullName: 'Shivangi Hun Clinic',
            program: 'Real-time alert engine active',
          },
          true
        );
        setTimeout(() => setActionMessage(''), 4000);
      } else if (res === 'denied') {
        setShowPermissionGuide(true);
      }
      return res;
    } catch (err) {
      console.error('Permission error:', err);
      return 'denied';
    }
  };

  // Trigger sound, native desktop notification and in-app toast
  const triggerBrowserNotification = async (item, isTest = false) => {
    if (!item) return;
    const isDna = isDnaBooking(item);
    playNotificationChime();

    const clientName = item.fullName || (isTest ? 'Demo Athlete' : 'New Client');
    const progTitle = item.program || (isDna ? 'MUHDO DNA Test (187+ Genetic Insights)' : 'Consultation Enquiry');

    // 1. In-app floating alert
    setNewRequestToast({
      id: item._id || Date.now(),
      fullName: clientName,
      program: progTitle,
      isDna,
      isTest,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    // 2. Native HTML5 / ServiceWorker desktop notification
    if (typeof window !== 'undefined' && 'Notification' in window) {
      let currentPerm = Notification.permission;
      if (currentPerm === 'default' && isTest) {
        currentPerm = await requestNotificationPermission();
      }

      if (currentPerm === 'granted') {
        const title = isTest
          ? `🧬 Test Alert: Desktop Notifications Active!`
          : isDna
            ? `🧬 New MUHDO DNA Kit Request: ${clientName}`
            : `🌿 New Client Enquiry: ${clientName}`;

        const body = isTest
          ? `Your browser is successfully configured to receive real-time request alerts.`
          : `${progTitle} • Click to open in Practitioner Portal`;

        const targetTab = isDna ? 'dna-bookings' : 'enquiries';

        let shownBySw = false;
        try {
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.ready;
            if (reg && reg.showNotification) {
              await reg.showNotification(title, {
                body,
                icon: '/favicon.png',
                badge: '/favicon.png',
                tag: isTest ? 'test-alert' : `req-${item._id || Date.now()}`,
                renotify: true,
                requireInteraction: true,
                data: {
                  url: '/#dashboard',
                  tab: targetTab,
                },
              });
              shownBySw = true;
            }
          }
        } catch (swErr) {
          console.warn('SW notification fallback to window Notification:', swErr);
        }

        if (!shownBySw) {
          try {
            const notif = new Notification(title, {
              body,
              icon: '/favicon.png',
              tag: isTest ? 'test-alert' : `req-${item._id || Date.now()}`,
              renotify: true,
              requireInteraction: true,
            });

            notif.onclick = () => {
              window.focus();
              setActiveTab(targetTab);
              notif.close();
            };
          } catch (err) {
            console.warn('Native notification error:', err);
          }
        }
      } else if (isTest && currentPerm === 'denied') {
        setShowPermissionGuide(true);
      }
    }

    // 3. Document title flash
    const originalTitle = document.title;
    document.title = isDna ? '🔔 (1) New DNA Kit Request!' : '🔔 (1) New Client Enquiry!';
    setTimeout(() => {
      document.title = originalTitle;
    }, 8000);
  };

  // Copy to clipboard helper
  const handleCopy = (text, id, type = 'ref') => {
    if (!text) return;
    try {
      navigator.clipboard.writeText(text);
      if (type === 'ref') {
        setCopiedRefId(id);
        setTimeout(() => setCopiedRefId(null), 2500);
      } else {
        setCopiedAddressId(id);
        setTimeout(() => setCopiedAddressId(null), 2500);
      }
    } catch (e) {
      console.warn('Clipboard copy error:', e);
    }
  };

  // Real-time Supabase database listener + BroadcastChannel + storage events + polling
  useEffect(() => {
    if (!isAuthenticated) return;

    // 1. Supabase Realtime channel
    let channel = null;
    if (isSupabaseConfigured() && supabase) {
      channel = supabase
        .channel('enquiries-realtime-channel')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'enquiries' }, (payload) => {
          if (payload.new && payload.new.id) {
            const idStr = String(payload.new.id);
            if (!knownIdsRef.current.has(idStr)) {
              knownIdsRef.current.add(idStr);
              const mappedItem = {
                _id: payload.new.id,
                fullName: payload.new.full_name,
                email: payload.new.email,
                phone: payload.new.phone,
                program: payload.new.program,
                dietPreference: payload.new.diet_preference,
                preferredDate: payload.new.preferred_date,
                timeSlot: payload.new.time_slot,
                notes: payload.new.notes,
                status: payload.new.status || 'pending',
                createdAt: payload.new.created_at,
              };
              triggerBrowserNotification(mappedItem);
            }
          }
          fetchEnquiries();
        })
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'enquiries' }, () => {
          fetchEnquiries();
        })
        .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'enquiries' }, () => {
          fetchEnquiries();
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, () => {
          refreshBookings();
        })
        .subscribe();
    }

    // 2. BroadcastChannel for instant cross-tab sync in same browser
    let bc = null;
    try {
      bc = new BroadcastChannel('shivangi_clinic_sync');
      bc.onmessage = (event) => {
        if (event.data?.type === 'NEW_REQUEST' && event.data.detail) {
          const item = event.data.detail;
          const idStr = String(item._id || item.id || Date.now());
          if (!knownIdsRef.current.has(idStr)) {
            knownIdsRef.current.add(idStr);
            triggerBrowserNotification(item);
          }
          fetchEnquiries();
        }
      };
    } catch (bcErr) {
      console.warn('BroadcastChannel notice:', bcErr);
    }

    // 3. Storage event handler parsing directly from e.newValue for instant alert
    const handleStorageEvent = (e) => {
      if (e.key === 'shivangi_appointments' && e.newValue) {
        try {
          const list = JSON.parse(e.newValue);
          if (Array.isArray(list) && list.length > 0) {
            const newest = list[0];
            const idStr = String(newest._id || newest.id || '');
            if (idStr && !knownIdsRef.current.has(idStr)) {
              knownIdsRef.current.add(idStr);
              triggerBrowserNotification(newest);
            }
          }
        } catch {
          // ignore
        }
      }
      fetchEnquiries();
    };
    window.addEventListener('storage', handleStorageEvent);

    // 4. Background polling every 12 seconds
    const pollInterval = setInterval(() => {
      fetchEnquiries();
    }, 12000);

    // 5. Listen to local custom event dispatched in current window
    const handleNewRequest = (e) => {
      if (e.detail) {
        const idStr = String(e.detail._id || e.detail.id || Date.now());
        if (!knownIdsRef.current.has(idStr)) {
          knownIdsRef.current.add(idStr);
          triggerBrowserNotification(e.detail);
        }
        fetchEnquiries();
      }
    };
    window.addEventListener('new_request_submitted', handleNewRequest);

    return () => {
      if (channel && supabase) {
        supabase.removeChannel(channel);
      }
      if (bc) {
        bc.close();
      }
      clearInterval(pollInterval);
      window.removeEventListener('new_request_submitted', handleNewRequest);
      window.removeEventListener('storage', handleStorageEvent);
    };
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
        program: item.program || 'Elite Athlete: Performance & Recovery',
        diet_preference: item.dietPreference || 'Vegetarian / Eggetarian',
        preferred_date: item.preferredDate || null,
        time_slot: item.timeSlot || null,
        notes: item.notes || '',
        status: item.status || 'pending',
      }));

      const { error } = await supabase.from('enquiries').insert(rowsToInsert);
      if (error) throw error;

      localStorage.removeItem('shivangi_appointments');
      setUnsyncedCount(0);
      setActionMessage(`Successfully synced ${rowsToInsert.length} enquiry record(s) to Supabase Cloud!`);
      setTimeout(() => setActionMessage(''), 4000);
      fetchEnquiries();
    } catch (err) {
      console.error('Error syncing local items:', err);
      alert('Error syncing local items to Supabase: ' + err.message);
    } finally {
      setIsSyncing(false);
    }
  };

  // Load enquiries from Supabase or fallback client storage
  const fetchEnquiries = async () => {
    setIsLoading(true);
    setFetchError('');
    try {
      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase
          .from('enquiries')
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

        if (isInitialLoadRef.current) {
          mapped.forEach((item) => {
            if (item._id) knownIdsRef.current.add(String(item._id));
          });
          isInitialLoadRef.current = false;
        } else {
          mapped.forEach((item) => {
            const idStr = String(item._id);
            if (item._id && !knownIdsRef.current.has(idStr)) {
              knownIdsRef.current.add(idStr);
              triggerBrowserNotification(item);
            }
          });
        }

        setEnquiries(mapped);
      } else {
        const stored = localStorage.getItem('shivangi_appointments');
        const list = stored ? JSON.parse(stored) : [];

        if (isInitialLoadRef.current) {
          list.forEach((item) => {
            const id = String(item._id || item.id || '');
            if (id) knownIdsRef.current.add(id);
          });
          isInitialLoadRef.current = false;
        } else {
          list.forEach((item) => {
            const id = String(item._id || item.id || '');
            if (id && !knownIdsRef.current.has(id)) {
              knownIdsRef.current.add(id);
              triggerBrowserNotification(item);
            }
          });
        }

        setEnquiries(list);
      }
    } catch (err) {
      console.error('Error loading enquiries:', err);
      setFetchError(err.message || 'Could not load appointment enquiries');
    } finally {
      setIsLoading(false);
      setHasLoadedOnce(true);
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
        msg = 'Invalid email or password. Please verify your practitioner credentials.';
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

  // Update enquiry status
  const handleStatusChange = async (id, newStatus) => {
    try {
      if (isSupabaseConfigured() && supabase) {
        const { error } = await supabase
          .from('enquiries')
          .update({ status: newStatus })
          .eq('id', id);

        if (error) throw error;
      }

      const updated = enquiries.map((app) =>
        app._id === id ? { ...app, status: newStatus, updatedAt: new Date().toISOString() } : app
      );
      setEnquiries(updated);
      localStorage.setItem('shivangi_appointments', JSON.stringify(updated));
      setActionMessage('Status updated successfully');
      setTimeout(() => setActionMessage(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Error updating status: ' + (err.message || ''));
    }
  };

  // Update scheduled appointment details from Calendar
  const handleUpdateAppointmentDetails = async (id, updates) => {
    try {
      await updateAppointment(id, updates);
      refreshBookings();
      setActionMessage('Appointment updated successfully');
      setTimeout(() => setActionMessage(''), 3000);
      return { success: true };
    } catch (err) {
      console.error('Error updating appointment:', err);
      return { success: false, error: err?.message || 'Failed to update appointment.' };
    }
  };

  // Delete enquiry
  const handleDeleteEnquiry = async (id, clientName) => {
    if (!window.confirm(`Are you sure you want to delete the enquiry from "${clientName}"?`)) {
      return;
    }

    try {
      if (isSupabaseConfigured() && supabase) {
        const { error } = await supabase
          .from('enquiries')
          .delete()
          .eq('id', id);

        if (error) throw error;
      }

      const updated = enquiries.filter((app) => app._id !== id);
      setEnquiries(updated);
      localStorage.setItem('shivangi_appointments', JSON.stringify(updated));
      setActionMessage(`Enquiry from ${clientName} deleted`);
      setTimeout(() => setActionMessage(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Error deleting enquiry: ' + (err.message || ''));
    }
  };

  // Listen to external stories update
  useEffect(() => {
    const handleSync = (e) => {
      if (e.detail) {
        setStoriesList(e.detail);
      } else {
        setStoriesList(getStoredStories());
      }
    };
    window.addEventListener('stories_updated', handleSync);
    return () => window.removeEventListener('stories_updated', handleSync);
  }, []);

  // Listen to external programs update
  useEffect(() => {
    const handleProgramsSync = (e) => {
      if (e.detail) {
        setProgramsList(e.detail);
      } else {
        setProgramsList(getStoredPrograms());
      }
    };
    window.addEventListener('programs_updated', handleProgramsSync);
    window.addEventListener('storage', handleProgramsSync);
    return () => {
      window.removeEventListener('programs_updated', handleProgramsSync);
      window.removeEventListener('storage', handleProgramsSync);
    };
  }, []);

  const handleOpenNewStory = () => {
    setEditingStoryId(null);
    setStoryUrlInput('');
    setStoryFormData({
      title: '',
      category: 'Sports Performance',
      tag: '',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      readTime: '4 min read',
      excerpt: '',
      content: '',
      imageUrl: '',
      images: [],
      published: true,
    });
    setIsStoryModalOpen(true);
  };

  const handleOpenEditStory = (story) => {
    setEditingStoryId(story.id);
    setStoryUrlInput('');
    const storyImages = Array.isArray(story.images) && story.images.length > 0
      ? story.images
      : (story.imageUrl ? [story.imageUrl] : []);

    setStoryFormData({
      title: story.title || '',
      category: story.category || 'Sports Performance',
      tag: story.tag || '',
      date: story.date || '',
      readTime: story.readTime || '4 min read',
      excerpt: story.excerpt || '',
      content: story.content || '',
      imageUrl: storyImages[0] || story.imageUrl || '',
      images: storyImages,
      published: story.published !== false,
    });
    setIsStoryModalOpen(true);
  };

  const handleStoryImagesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setStoryImageUploading(true);
    try {
      const uploadedUrls = [];
      for (const file of files) {
        try {
          // Upload directly to Supabase storage 'story-images' bucket
          const publicUrl = await uploadStoryImage(file);
          if (publicUrl) {
            uploadedUrls.push(publicUrl);
          } else {
            // Local fallback if Supabase returns null
            const fallback = await compressImage(file, 1200, 900, 0.82);
            uploadedUrls.push(fallback);
          }
        } catch (uploadErr) {
          console.warn('Supabase storage upload failed, using local compressed fallback:', uploadErr);
          const fallback = await compressImage(file, 1200, 900, 0.82);
          uploadedUrls.push(fallback);
        }
      }

      setStoryFormData((prev) => {
        const updated = [...(prev.images || []), ...uploadedUrls];
        return {
          ...prev,
          images: updated,
          imageUrl: updated[0] || '',
        };
      });

      setActionMessage(
        uploadedUrls.length === 1
          ? 'Photo stored in story-images bucket!'
          : `${uploadedUrls.length} photos stored in story-images bucket!`
      );
      setTimeout(() => setActionMessage(''), 4000);
    } catch (err) {
      alert('Error uploading images: ' + err.message);
    } finally {
      setStoryImageUploading(false);
      e.target.value = '';
    }
  };

  const handleAddPhotoUrl = () => {
    const trimmed = storyUrlInput.trim();
    if (!trimmed) return;
    setStoryFormData((prev) => {
      const updated = [...(prev.images || []), trimmed];
      return {
        ...prev,
        images: updated,
        imageUrl: updated[0] || '',
      };
    });
    setStoryUrlInput('');
  };

  const handleRemovePhoto = (indexToRemove) => {
    setStoryFormData((prev) => {
      const updated = (prev.images || []).filter((_, idx) => idx !== indexToRemove);
      return {
        ...prev,
        images: updated,
        imageUrl: updated[0] || '',
      };
    });
  };

  const handleSetCoverPhoto = (indexToCover) => {
    setStoryFormData((prev) => {
      const current = [...(prev.images || [])];
      if (indexToCover <= 0 || indexToCover >= current.length) return prev;
      const [item] = current.splice(indexToCover, 1);
      current.unshift(item);
      return {
        ...prev,
        images: current,
        imageUrl: current[0] || '',
      };
    });
  };

  const handleSaveStory = async (e) => {
    e.preventDefault();
    if (!storyFormData.title.trim()) {
      alert('Please enter a story title.');
      return;
    }
    if (!storyFormData.content.trim()) {
      alert('Please type the story content.');
      return;
    }

    setStorySaving(true);
    try {
      const current = getStoredStories();
      const primaryImg = storyFormData.images?.[0] || storyFormData.imageUrl || '';
      const storyDataToSave = {
        ...storyFormData,
        imageUrl: primaryImg,
        images: storyFormData.images?.length > 0 ? storyFormData.images : (primaryImg ? [primaryImg] : []),
      };

      let storyToPersist;
      let updated;
      if (editingStoryId) {
        storyToPersist = {
          ...storyDataToSave,
          id: editingStoryId,
          updatedAt: new Date().toISOString(),
        };
        updated = current.map((s) => (s.id === editingStoryId ? { ...s, ...storyToPersist } : s));
      } else {
        storyToPersist = {
          id: 'story-' + Date.now(),
          ...storyDataToSave,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        updated = [storyToPersist, ...current];
      }

      // 1. Sync to Supabase cloud (uploads any remaining base64 images to story-images bucket and upserts database row)
      if (isSupabaseConfigured()) {
        try {
          const cloudSaved = await saveStoryToSupabase(storyToPersist);
          if (cloudSaved) {
            updated = updated.map((s) => (s.id === storyToPersist.id ? { ...s, ...cloudSaved } : s));
          }
        } catch (cloudErr) {
          console.warn('Could not save to Supabase cloud immediately:', cloudErr);
        }
      }

      // 2. Save to local storage for instant responsiveness
      saveStoredStories(updated);
      setStoriesList(updated);
      setIsStoryModalOpen(false);
      setActionMessage(
        editingStoryId
          ? 'Story updated and synced to database & story-images bucket!'
          : 'New story published and synced to database & story-images bucket!'
      );
      setTimeout(() => setActionMessage(''), 4000);
    } finally {
      setStorySaving(false);
    }
  };

  const handleDeleteStory = async (storyId, storyTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${storyTitle}"?`)) {
      return;
    }
    const current = getStoredStories();
    const updated = current.filter((s) => s.id !== storyId);
    saveStoredStories(updated);
    setStoriesList(updated);

    if (isSupabaseConfigured()) {
      try {
        await deleteStoryFromSupabase(storyId);
      } catch (err) {
        console.warn('Error deleting from Supabase:', err);
      }
    }

    setActionMessage('Story deleted.');
    setTimeout(() => setActionMessage(''), 4000);
  };

  const handleToggleStoryPublish = async (storyId) => {
    const current = getStoredStories();
    let nextState = true;
    const updated = current.map((s) => {
      if (s.id === storyId) {
        nextState = !s.published;
        return { ...s, published: nextState };
      }
      return s;
    });
    saveStoredStories(updated);
    setStoriesList(updated);

    if (isSupabaseConfigured()) {
      try {
        await toggleStoryPublishInSupabase(storyId, nextState);
      } catch (err) {
        console.warn('Error toggling publish in Supabase:', err);
      }
    }

    setActionMessage(nextState ? 'Story published to website!' : 'Story moved to drafts.');
    setTimeout(() => setActionMessage(''), 4000);
  };

  // Filtered stories for dashboard
  const storyCategories = ['all', ...Array.from(new Set((storiesList || []).map((s) => s.category).filter(Boolean)))];
  const filteredStoriesList = (storiesList || []).filter((s) => {
    const matchesSearch =
      (s.title || '').toLowerCase().includes((storySearchQuery || '').toLowerCase()) ||
      (s.excerpt || '').toLowerCase().includes((storySearchQuery || '').toLowerCase()) ||
      (s.category || '').toLowerCase().includes((storySearchQuery || '').toLowerCase()) ||
      (s.content || '').toLowerCase().includes((storySearchQuery || '').toLowerCase());
    const matchesCat = storyCategoryFilter === 'all' || s.category === storyCategoryFilter;
    return matchesSearch && matchesCat;
  });

  // Programs & Packages CRUD Handlers
  const handleOpenNewProgram = () => {
    setEditingProgramId(null);
    setProgramFormData({
      title: '',
      badge: 'SPECIALIZED FOR ATHLETES',
      featured: false,
      price: '',
      period: '/ month',
      subtitle: 'Custom Coaching (1 month · 4 sessions · 30 min each)',
      description: 'Comprehensive sports nutrition and metabolic fueling strategy tailored to your athletic calendar and routine.',
      featuresText: '4 one-on-one sessions (30 minutes each) over the month\nPerformance nutrition plan matched to your training phase\nRecovery nutrition protocol for post-training and post-competition\nHydration and sweat-loss guidance\nSupplement review and safe-use guidance\nBody composition check-ins\nChat support between sessions',
      idealFor: 'Athletes, competitive runners and fitness enthusiasts aiming for peak performance.',
      cta: 'Select Program',
      published: true,
    });
    setIsProgramModalOpen(true);
  };

  const handleOpenEditProgram = (program) => {
    setEditingProgramId(program.id);
    const isNullPrice = program.price === null || program.price === undefined || String(program.price).trim() === '' || String(program.price).trim().toLowerCase() === 'null';
    setProgramFormData({
      title: program.title || '',
      badge: program.badge || '',
      featured: Boolean(program.featured),
      price: isNullPrice ? '' : program.price,
      period: program.period || '',
      subtitle: program.subtitle || '',
      description: program.description || '',
      featuresText: Array.isArray(program.features) ? program.features.join('\n') : '',
      idealFor: program.idealFor || '',
      cta: program.cta || `Select ${program.title?.split(' ')[0] || 'Program'}`,
      published: program.published !== false,
    });
    setIsProgramModalOpen(true);
  };

  const handleSaveProgram = async (e) => {
    e.preventDefault();
    if (!programFormData.title.trim()) {
      alert('Please enter a package title.');
      return;
    }

    const current = getStoredPrograms();
    const parsedFeatures = (programFormData.featuresText || '')
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const rawPrice = programFormData.price !== undefined && programFormData.price !== null ? String(programFormData.price).trim() : '';
    const isNullPrice = !rawPrice || rawPrice.toLowerCase() === 'null';
    const cleanPrice = isNullPrice ? null : rawPrice;

    const programId = editingProgramId || ('program-' + Date.now());
    const programDataToSave = {
      id: programId,
      title: programFormData.title.trim(),
      badge: programFormData.badge.trim(),
      featured: Boolean(programFormData.featured),
      price: cleanPrice,
      period: programFormData.period ? programFormData.period.trim() : '',
      subtitle: programFormData.subtitle.trim(),
      description: programFormData.description.trim(),
      features: parsedFeatures,
      idealFor: programFormData.idealFor.trim(),
      cta: programFormData.cta.trim() || `Select ${programFormData.title.trim().split(' ')[0]} Program`,
      published: programFormData.published !== false,
    };

    let updated;
    if (editingProgramId) {
      updated = current.map((p) => {
        if (p.id === editingProgramId) {
          return {
            ...p,
            ...programDataToSave,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      });
      setActionMessage('Package updated and saved to central database!');
    } else {
      const newProgram = {
        ...programDataToSave,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      updated = [...current, newProgram];
      setActionMessage('New package added and saved to central database!');
    }

    // 1. Central database persistence via Supabase
    if (isSupabaseConfigured()) {
      try {
        const saved = await saveProgramToSupabase(programDataToSave);
        if (saved) {
          updated = updated.map((p) => (p.id === programId ? { ...p, ...saved } : p));
        }
      } catch (cloudErr) {
        console.warn('Could not save program to Supabase immediately:', cloudErr);
      }
    }

    // 2. Local cache and cross-tab event trigger
    saveStoredPrograms(updated);
    setProgramsList(updated);
    setIsProgramModalOpen(false);
    setTimeout(() => setActionMessage(''), 4000);
  };

  const handleDeleteProgram = async (programId, programTitle) => {
    if (!window.confirm(`Are you sure you want to delete the package "${programTitle}"? It will be removed from the central database and website.`)) {
      return;
    }
    const current = getStoredPrograms();
    const updated = current.filter((p) => p.id !== programId);

    // 1. Delete centrally from Supabase table
    if (isSupabaseConfigured()) {
      try {
        await deleteProgramFromSupabase(programId);
      } catch (err) {
        console.warn('Error deleting program from Supabase:', err);
      }
    }

    // 2. Update local storage and UI
    saveStoredPrograms(updated);
    setProgramsList(updated);
    setActionMessage('Package removed from central database & website.');
    setTimeout(() => setActionMessage(''), 4000);
  };

  const handleToggleProgramPublish = async (programId) => {
    const current = getStoredPrograms();
    let nextState = true;
    const updated = current.map((p) => {
      if (p.id === programId) {
        nextState = !p.published;
        return { ...p, published: nextState };
      }
      return p;
    });

    if (isSupabaseConfigured()) {
      try {
        await toggleProgramPublishInSupabase(programId, nextState);
      } catch (err) {
        console.warn('Error updating program publish state in Supabase:', err);
      }
    }

    saveStoredPrograms(updated);
    setProgramsList(updated);
    setActionMessage(nextState ? 'Package published to live site!' : 'Package hidden from site (draft).');
    setTimeout(() => setActionMessage(''), 4000);
  };

  const handleToggleProgramFeatured = async (programId) => {
    const current = getStoredPrograms();
    let nextState = false;
    const updated = current.map((p) => {
      if (p.id === programId) {
        nextState = !p.featured;
        return { ...p, featured: nextState };
      }
      return p;
    });

    if (isSupabaseConfigured()) {
      try {
        await toggleProgramFeaturedInSupabase(programId, nextState);
      } catch (err) {
        console.warn('Error updating program featured state in Supabase:', err);
      }
    }

    saveStoredPrograms(updated);
    setProgramsList(updated);
    setActionMessage(nextState ? 'Package highlighted as Lead Featured program!' : 'Featured status removed.');
    setTimeout(() => setActionMessage(''), 4000);
  };

  const handleResetDefaultPrograms = async () => {
    if (!window.confirm('Reset packages to the 3 standard sports nutrition programs? Any custom packages will be replaced by the defaults.')) {
      return;
    }
    const defaults = await resetToDefaultPrograms();
    setProgramsList(defaults);
    setActionMessage('Programs reset to standard defaults in central database.');
    setTimeout(() => setActionMessage(''), 4000);
  };

  // Filtered programs for dashboard
  const filteredProgramsList = (programsList || []).filter((p) => {
    const q = (programSearchQuery || '').toLowerCase();
    return (
      (p.title || '').toLowerCase().includes(q) ||
      (p.badge || '').toLowerCase().includes(q) ||
      (p.subtitle || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.idealFor || '').toLowerCase().includes(q) ||
      (p.price || '').toLowerCase().includes(q)
    );
  });

  // Export to CSV
  const handleExportCSV = () => {
    if (activeTab === 'dna-bookings') {
      if (dnaBookings.length === 0) {
        alert('No DNA kit enquiries to export.');
        return;
      }

      const headers = [
        'Enquiry Reference',
        'Client Name',
        'Email',
        'Phone',
        'Profile Focus / Sport',
        'Focus Areas',
        'Preferred Slot',
        'Collection & Payment Venue',
        'Legacy Shipping Address',
        'Client Notes',
        'Status',
        'Date Received',
      ];

      const rows = dnaBookings.map((a) => {
        const details = parseDnaOrder(a);
        return [
          `"${details.orderRef}"`,
          `"${(a.fullName || '').replace(/"/g, '""')}"`,
          `"${a.email || ''}"`,
          `"${a.phone || ''}"`,
          `"${(details.profileFocus || '').replace(/"/g, '""')}"`,
          `"${(details.focusAreas.join('; ') || '').replace(/"/g, '""')}"`,
          `"${(details.preferredSlot || '').replace(/"/g, '""')}"`,
          `"${(details.collectionVenue || '').replace(/"/g, '""')}"`,
          `"${(details.shippingAddress || '').replace(/"/g, '""')}"`,
          `"${(details.clientNotes || '').replace(/"/g, '""')}"`,
          `"${a.status || 'pending'}"`,
          `"${a.createdAt ? new Date(a.createdAt).toLocaleString() : ''}"`,
        ];
      });

      const csvContent =
        'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `shivangi_muhdo_dna_enquiries_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    if (generalEnquiries.length === 0 && enquiries.length === 0) {
      alert('No enquiries to export.');
      return;
    }

    const itemsToExport = generalEnquiries.length > 0 ? generalEnquiries : enquiries;
    const headers = [
      'ID',
      'Full Name',
      'Email',
      'Phone',
      'Program',
      'Dietary Preference',
      'Preferred Date',
      'Notes/Goals',
      'Status',
      'Received At'
    ];

    const rows = itemsToExport.map((a) => [
      `"${a._id || ''}"`,
      `"${(a.fullName || '').replace(/"/g, '""')}"`,
      `"${a.email || ''}"`,
      `"${a.phone || ''}"`,
      `"${(a.program || '').replace(/"/g, '""')}"`,
      `"${a.dietPreference || ''}"`,
      `"${a.preferredDate || ''}"`,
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

  // Confirmed clients for the Client Roster page. Without Supabase there is no
  // clients table, so local mode derives the list from stored enquiries.
  const usesClientsTable = isSupabaseConfigured();
  const confirmedRosterClients = (
    usesClientsTable
      ? clients
      : enquiries
          .filter((app) => (app.status || '').toLowerCase() === 'confirmed')
          .map((app) => ({ ...app, clientId: app._id, enquiryId: app._id }))
  ).map((client) => ({
    ...client,
    booking: findUpcomingAppointment(appointments, (appt) => appt.clientId === client.clientId),
  }));

  // Separate MUHDO DNA kit requests from general client consultation enquiries
  const dnaBookings = enquiries.filter(isDnaBooking);
  const generalEnquiries = enquiries.filter((app) => !isDnaBooking(app));

  // Filter & Search for General Enquiries
  const filteredEnquiries = generalEnquiries.filter((app) => {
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

  // Calculate metrics for General Enquiries
  const totalCount = generalEnquiries.length;
  const pendingCount = generalEnquiries.filter((a) => (a.status || 'pending') === 'pending').length;
  const contactedCount = generalEnquiries.filter((a) => a.status === 'contacted').length;
  const confirmedCount = generalEnquiries.filter((a) => a.status === 'confirmed').length;

  // Extract unique programs for filter dropdown
  const uniquePrograms = Array.from(new Set(generalEnquiries.map((a) => a.program).filter(Boolean)));

  // Filter & Search for DNA Kit Requests
  const filteredDnaBookings = dnaBookings.filter((app) => {
    const details = parseDnaOrder(app);
    const q = dnaSearchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (app.fullName || '').toLowerCase().includes(q) ||
      (app.email || '').toLowerCase().includes(q) ||
      (app.phone || '').toLowerCase().includes(q) ||
      details.orderRef.toLowerCase().includes(q) ||
      details.collectionVenue.toLowerCase().includes(q) ||
      details.shippingAddress.toLowerCase().includes(q) ||
      details.profileFocus.toLowerCase().includes(q) ||
      details.clientNotes.toLowerCase().includes(q);

    const matchesStatus = dnaStatusFilter === 'all' || (app.status || 'pending') === dnaStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate metrics for DNA Kit Requests
  const dnaTotalCount = dnaBookings.length;
  const dnaPendingCount = dnaBookings.filter((a) => (a.status || 'pending') === 'pending').length;
  const dnaContactedCount = dnaBookings.filter((a) => a.status === 'contacted').length;
  const dnaConfirmedCount = dnaBookings.filter((a) => a.status === 'confirmed').length;
  const dnaCompletedCount = dnaBookings.filter((a) => a.status === 'completed').length;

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
              <img
                src="/sh-logo.png"
                alt="Shivangi Hun Logo"
                className="auth-brand-logo-img"
              />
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
            Practitioner Sign In
          </h2>
          <p className="auth-prompt-desc">
            Sign in with your verified clinic credentials to securely access client enquiries and intake records.
          </p>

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
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <LogIn size={17} />
                  <span>Sign In to Portal</span>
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
  // ---- Dashboard page data for the shared portal components ----
  const dashboardTabs = [
    { id: 'enquiries', label: 'Client enquiries', icon: UserCheck, count: totalCount },
    { id: 'dna-bookings', label: 'DNA kit enquiries', icon: Dna, count: dnaTotalCount },
    { id: 'stories', label: 'My stories', icon: BookOpen, count: storiesList.length },
    { id: 'programs', label: 'Packages and programs', icon: Package, count: programsList.length },
  ];

  const hasEnquiryFilters = Boolean(searchQuery) || statusFilter !== 'all' || programFilter !== 'all';
  const hasDnaFilters = Boolean(dnaSearchQuery) || dnaStatusFilter !== 'all';
  const countsUnknown = enquiries.length === 0 && (!hasLoadedOnce || Boolean(fetchError));

  const enquiryRows = filteredEnquiries.map((app) => {
    // Sanitize phone for WhatsApp
    const cleanPhone = (app.phone || '').replace(/[^\d]/g, '');
    const status = app.status || 'pending';
    return {
      id: app._id,
      name: app.fullName,
      received: `Received ${formatTimestamp(app.createdAt)}`,
      email: app.email,
      mailtoUrl: `mailto:${app.email}?subject=Nutrition%20Enquiry%20-%20Shivangi%20Hun%20Nutrition&body=Dear%20${encodeURIComponent(app.fullName || 'Athlete')},%0A%0AThank%20you%20for%20reaching%20out%20to%20Shivangi%20Hun%20Nutrition.%0A%0AWe%20have%20received%20your%20inquiry%20for%20the%20${encodeURIComponent(app.program || 'Nutrition')}%20program.`,
      phone: app.phone,
      waUrl: cleanPhone
        ? `https://wa.me/${cleanPhone}?text=Hi%20${encodeURIComponent(app.fullName || '')},%20this%20is%20Shivangi%20Hun's%20clinical%20team%20regarding%20your%20enquiry.`
        : null,
      program: app.program || 'General Enquiry',
      programDetail: app.dietPreference || 'Standard',
      date: (
        <PreferredDate
          preferredDate={app.preferredDate}
          booking={findUpcomingAppointment(appointments, (appt) => appt.enquiryId === app._id)}
          formatDate={formatDate}
          flagPassed={status !== 'completed' && status !== 'cancelled'}
        />
      ),
      status,
      notes: app.notes ? (
        <p><strong>Goals and roadblocks:</strong> {app.notes}</p>
      ) : null,
      deleteLabel: app.fullName,
    };
  });

  const dnaRows = filteredDnaBookings.map((app) => {
    const details = parseDnaOrder(app);
    const cleanPhone = (app.phone || '').replace(/[^\d]/g, '');
    const waText = `Hi ${app.fullName || ''}, this is Shivangi Hun's team regarding your MUHDO DNA Kit Enquiry (${details.orderRef}). Your kit is reserved for collection and payment at the Centre for Sports Science (CSS), Gate No. 8, Sree Kanteerava Stadium.`;
    const hasNotes = details.focusAreas.length > 0 || details.shippingAddress || details.clientNotes;
    return {
      id: app._id,
      name: app.fullName,
      received: `Received ${formatTimestamp(app.createdAt)}`,
      reference: details.orderRef,
      email: app.email,
      mailtoUrl: `mailto:${app.email}?subject=MUHDO%20DNA%20Kit%20Enquiry%20${encodeURIComponent(details.orderRef)}&body=Dear%20${encodeURIComponent(app.fullName || 'Athlete')},%0A%0AWe%20have%20received%20your%20MUHDO%20DNA%20Kit%20enquiry%20(${encodeURIComponent(details.orderRef)}).`,
      phone: app.phone,
      waUrl: cleanPhone
        ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`
        : null,
      program: details.profileFocus || 'General Fitness',
      date: (
        <PreferredDate
          preferredDate={details.preferredSlot}
          booking={findUpcomingAppointment(appointments, (appt) => appt.enquiryId === app._id)}
          formatDate={formatDate}
          flagPassed={false}
        />
      ),
      status: app.status || 'pending',
      notes: hasNotes ? (
        <>
          {details.focusAreas.length > 0 && (
            <p><strong>Focus areas:</strong> {details.focusAreas.join(', ')}</p>
          )}
          {details.clientNotes && (
            <p><strong>Notes and requirements:</strong> {details.clientNotes}</p>
          )}
          {details.shippingAddress && (
            <p><strong>Legacy address recorded earlier:</strong> {details.shippingAddress}</p>
          )}
        </>
      ) : null,
      deleteLabel: `${app.fullName} (Enquiry ${details.orderRef})`,
    };
  });

  // Loading, error, empty or no-results state; null when there are rows to show
  const renderEnquiryState = ({ rows, total, hasFilters, onReset, icon, emptyTitle, emptyText }) => {
    if (rows.length > 0) return null;
    if (total === 0 && !hasLoadedOnce) {
      return <ListState icon={Loader2} title="Loading enquiries…" spin />;
    }
    if (total === 0 && fetchError) {
      return (
        <ListState icon={AlertCircle} title="Could not load enquiries" text={fetchError}>
          <button type="button" className="roster-btn roster-btn-outline" onClick={fetchEnquiries}>
            Try again
          </button>
        </ListState>
      );
    }
    if (total > 0 && hasFilters) {
      return (
        <ListState
          icon={Search}
          title="No enquiries match your filters"
          text="Try a different search or status."
        >
          <button type="button" className="roster-btn roster-btn-outline" onClick={onReset}>
            Reset filters
          </button>
        </ListState>
      );
    }
    return <ListState icon={icon} title={emptyTitle} text={emptyText} />;
  };

  // Shown above existing rows when a background refresh fails
  const refreshErrorBanner = fetchError && enquiries.length > 0 ? (
    <div className="portal-alert" role="alert">
      <AlertCircle size={18} aria-hidden="true" />
      <span>Could not refresh enquiries: {fetchError}</span>
      <button type="button" className="roster-btn roster-btn-outline" onClick={fetchEnquiries}>
        Retry
      </button>
    </div>
  ) : null;

  // Without appointments, booked clients would look unbooked and the calendar empty
  const appointmentsErrorBanner = appointmentsError ? (
    <div className="portal-alert" role="alert">
      <AlertCircle size={18} aria-hidden="true" />
      <span>Could not load appointments: {appointmentsError}</span>
      <button type="button" className="roster-btn roster-btn-outline" onClick={refreshBookings}>
        Retry
      </button>
    </div>
  ) : null;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      count: pendingCount + dnaPendingCount,
      countLabel: 'pending enquiries',
    },
    {
      id: 'client-roster',
      label: 'Client roster',
      icon: Users,
      count: confirmedRosterClients.length,
      countLabel: 'confirmed clients',
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: Calendar,
      count: appointments.length,
      countLabel: 'scheduled appointments',
    },
  ];

  const showNotificationStrip = notificationPermission !== 'granted' && !dismissedNotifBanner;
  const notificationStrip = showNotificationStrip ? (
    <NotificationStrip
      permission={notificationPermission}
      onTurnOn={requestNotificationPermission}
      onTest={() =>
        triggerBrowserNotification(
          {
            fullName: 'Demo Athlete',
            program: 'MUHDO DNA Test (187+ Genetic Insights)',
          },
          true
        )
      }
      onShowHelp={() => setShowPermissionGuide(true)}
      onDismiss={() => setDismissedNotifBanner(true)}
    />
  ) : null;

  return (
    <div className="dashboard-root">

      {/* Dashboard Shell: Sidebar + Main Content */}
      <div className="dashboard-shell">
        <PortalSidebar
          navItems={navItems}
          activePage={sidebarPage}
          onNavigate={setSidebarPage}
          userEmail={currentUser?.email}
          onExit={onExit}
          isOpen={isMobileNavOpen}
          onOpenChange={setIsMobileNavOpen}
        />

        {/* Main Dashboard Content */}
        <main className="dashboard-main dashboard-content-area" inert={isMobileNavOpen}>

          {/* Action toast message */}
          {actionMessage && (
            <div className="dashboard-toast">
              <CheckCircle size={18} />
              <span>{actionMessage}</span>
            </div>
          )}

          {/* Booking alerts prompt (Dashboard and Client Roster show it in their headers) */}
          {notificationStrip && sidebarPage === 'calendar' && (
            <div className="notif-strip-row">{notificationStrip}</div>
          )}

          {/* Permission Help Modal */}
          {showPermissionGuide && (
            <div className="dash-permission-modal-overlay" onClick={() => setShowPermissionGuide(false)}>
              <div className="dash-permission-modal" onClick={(e) => e.stopPropagation()}>
                <div className="dash-permission-modal-header">
                  <div className="dash-permission-icon-box">
                    <BellOff size={24} color="#ef4444" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 className="dash-permission-title">How to Enable Browser Notifications</h3>
                    <p className="dash-permission-subtitle">
                      Chrome has notifications set to "Block" for localhost:5173
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPermissionGuide(false)}
                    className="dash-permission-close-btn"
                    title="Close guidance"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="dash-permission-steps">
                  <div className="dash-step-item">
                    <div className="dash-step-num">1</div>
                    <div className="dash-step-content">
                      <strong>Click the Site Settings / Lock Icon</strong>
                      <p>At the top left of Chrome, right inside the address bar next to <code>localhost:5173</code>, click the tune settings icon (or lock icon).</p>
                    </div>
                  </div>

                  <div className="dash-step-item">
                    <div className="dash-step-num">2</div>
                    <div className="dash-step-content">
                      <strong>Turn "Notifications" to "Allow"</strong>
                      <p>Toggle the <strong>Notifications</strong> switch to <strong>On</strong> (or change the dropdown from <em>Block</em> to <em>Allow</em>).</p>
                    </div>
                  </div>

                  <div className="dash-step-item">
                    <div className="dash-step-num">3</div>
                    <div className="dash-step-content">
                      <strong>Windows Focus Assist / Do Not Disturb Check</strong>
                      <p>Ensure Windows notifications for Google Chrome are enabled and Windows "Do Not Disturb" (Focus Assist) is turned off.</p>
                    </div>
                  </div>
                </div>

                <div className="dash-permission-modal-footer">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPermissionGuide(false);
                      window.location.reload();
                    }}
                    className="dash-btn-primary"
                  >
                    <RefreshCw size={15} />
                    <span>Reload Page After Allowing</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Real-Time Request Alert Floating Toast */}
          {newRequestToast && (
            <div className="dash-live-alert-toast">
              <div className="dash-live-alert-icon">
                {newRequestToast.isDna ? <Dna size={22} color="#DEC89A" /> : <UserCheck size={22} color="#4ade80" />}
              </div>
              <div className="dash-live-alert-body">
                <div className="dash-live-alert-header">
                  <strong>{newRequestToast.isDna ? 'New DNA Kit Enquiry Received!' : 'New Client Enquiry Received!'}</strong>
                  <span className="dash-live-alert-time">{newRequestToast.timestamp}</span>
                </div>
                <p className="dash-live-alert-text">
                  <span className="dash-live-alert-name">{newRequestToast.fullName}</span> • {newRequestToast.program}
                </p>
              </div>
              <div className="dash-live-alert-actions">
                <button
                  type="button"
                  onClick={() => {
                    setSidebarPage('dashboard');
                    if (newRequestToast.isDna) {
                      setActiveTab('dna-bookings');
                    } else {
                      setActiveTab('enquiries');
                    }
                    setNewRequestToast(null);
                  }}
                  className="dash-live-alert-view-btn"
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={() => setNewRequestToast(null)}
                  className="dash-live-alert-close-btn"
                  title="Dismiss alert"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Client Roster View */}
          {sidebarPage === 'client-roster' && (
            <ClientRosterView
              confirmedClients={confirmedRosterClients}
              isLoading={usesClientsTable ? !hasLoadedClients : isLoading || !hasLoadedOnce}
              loadError={usesClientsTable ? clientsError || fetchError : fetchError}
              onRetry={fetchEnquiries}
              formatDate={formatDate}
              practitionerWhatsApp={practitionerWhatsApp}
              onChangePractitionerWhatsApp={handlePractitionerWhatsAppChange}
              onOpenBookAppointment={(client) => setBookingModalClient(client)}
              onRemoveClient={usesClientsTable ? handleRemoveClient : undefined}
              errorBanner={appointmentsErrorBanner}
              notificationStrip={notificationStrip}
            />
          )}

          {/* Calendar View */}
          {sidebarPage === 'calendar' && (
            <>
              {appointmentsErrorBanner}
              <CalendarView
                appointments={appointments}
                onUpdateAppointment={handleUpdateAppointmentDetails}
              />
            </>
          )}

          {/* Dashboard View (Existing Tabs & Content) */}
          {sidebarPage === 'dashboard' && (
            <>
              <div className="roster-page">
                <PageHeader
                  title="Dashboard"
                  subtitle="Manage enquiries, stories and the packages on your website."
                >
                  {notificationStrip}
                </PageHeader>

                <nav className="portal-tabs" aria-label="Dashboard sections">
                  {dashboardTabs.map(({ id, label, icon: Icon, count }) => (
                    <button
                      key={id}
                      type="button"
                      className={`portal-tab ${activeTab === id ? 'active' : ''}`}
                      aria-current={activeTab === id ? 'true' : undefined}
                      onClick={() => setActiveTab(id)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{label}</span>
                      <span className="portal-tab-count">{count}</span>
                    </button>
                  ))}
                </nav>

                {/* Client Enquiries */}
                {activeTab === 'enquiries' && (
                  <>
                    <SummaryCards
                      unknown={countsUnknown}
                      items={[
                        { label: 'Total enquiries', value: totalCount, icon: User },
                        { label: 'Pending review', value: pendingCount, icon: Clock },
                        { label: 'Contacted', value: contactedCount, icon: MessageCircle },
                        { label: 'Confirmed', value: confirmedCount, icon: CheckCircle },
                      ]}
                    />
                    {refreshErrorBanner}
                    <section className="roster-card roster-clients" aria-labelledby="enquiries-title">
                      <div className="roster-clients-head">
                        <h2 id="enquiries-title">Client enquiries</h2>
                        <SearchField
                          value={searchQuery}
                          onChange={setSearchQuery}
                          placeholder="Search name, email, phone or goals"
                          label="Search enquiries by client name, email, phone, program or goals"
                        />
                        <div className="portal-filter-row">
                          <FilterButtons
                            label="Filter by status"
                            value={statusFilter}
                            onChange={setStatusFilter}
                            options={[
                              { id: 'all', label: 'All' },
                              { id: 'pending', label: 'Pending' },
                              { id: 'contacted', label: 'Contacted' },
                              { id: 'confirmed', label: 'Confirmed' },
                              { id: 'completed', label: 'Completed' },
                            ]}
                          />
                          {uniquePrograms.length > 0 && (
                            <select
                              value={programFilter}
                              onChange={(e) => setProgramFilter(e.target.value)}
                              className="portal-select"
                              aria-label="Filter by program"
                            >
                              <option value="all">All programs</option>
                              {uniquePrograms.map((prog) => (
                                <option key={prog} value={prog}>
                                  {prog}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      </div>
                      {renderEnquiryState({
                        rows: enquiryRows,
                        total: totalCount,
                        hasFilters: hasEnquiryFilters,
                        onReset: () => {
                          setSearchQuery('');
                          setStatusFilter('all');
                          setProgramFilter('all');
                        },
                        icon: User,
                        emptyTitle: 'No enquiries yet',
                        emptyText: 'Enquiries appear here as soon as a client submits the enquiry form.',
                      }) || (
                        <EnquiryTable
                          labelledBy="enquiries-title"
                          rows={enquiryRows}
                          programHeading="Program and diet"
                          dateHeading="Preferred date"
                          statusOptions={[
                            { value: 'pending', label: 'Pending review' },
                            { value: 'contacted', label: 'Contacted' },
                            { value: 'confirmed', label: 'Confirmed' },
                            { value: 'completed', label: 'Completed' },
                            { value: 'cancelled', label: 'Cancelled' },
                          ]}
                          onStatusChange={handleStatusChange}
                          onDelete={handleDeleteEnquiry}
                        />
                      )}
                    </section>
                  </>
                )}

                {/* DNA Kit Enquiries */}
                {activeTab === 'dna-bookings' && (
                  <>
                    <SummaryCards
                      unknown={countsUnknown}
                      items={[
                        { label: 'Total enquiries', value: dnaTotalCount, icon: Dna },
                        { label: 'Pending collection', value: dnaPendingCount, icon: Clock },
                        { label: 'Contacted', value: dnaContactedCount, icon: MessageCircle },
                        { label: 'Collected and paid', value: dnaConfirmedCount, icon: MapPin },
                        { label: 'Completed', value: dnaCompletedCount, icon: CheckCircle },
                      ]}
                    />
                    {refreshErrorBanner}
                    <section className="roster-card roster-clients" aria-labelledby="dna-title">
                      <div className="roster-clients-head">
                        <div className="portal-section-heading">
                          <h2 id="dna-title">DNA kit enquiries</h2>
                          <p className="roster-muted">
                            Kits are collected and paid for in person at the Centre for Sports Science
                            (CSS), Gate No. 8, Sree Kanteerava Stadium, Kasturba Road, Sampangi Rama
                            Nagar, Bengaluru, Karnataka 560001. Genetic data is confidential.
                          </p>
                        </div>
                        <SearchField
                          value={dnaSearchQuery}
                          onChange={setDnaSearchQuery}
                          placeholder="Search name, phone or reference"
                          label="Search DNA kit enquiries by client name, email, phone or reference"
                        />
                        <div className="portal-filter-row">
                          <FilterButtons
                            label="Filter by status"
                            value={dnaStatusFilter}
                            onChange={setDnaStatusFilter}
                            options={[
                              { id: 'all', label: 'All' },
                              { id: 'pending', label: 'Pending collection' },
                              { id: 'contacted', label: 'Contacted' },
                              { id: 'confirmed', label: 'Collected and paid' },
                              { id: 'completed', label: 'Completed' },
                            ]}
                          />
                        </div>
                      </div>
                      {renderEnquiryState({
                        rows: dnaRows,
                        total: dnaTotalCount,
                        hasFilters: hasDnaFilters,
                        onReset: () => {
                          setDnaSearchQuery('');
                          setDnaStatusFilter('all');
                        },
                        icon: Dna,
                        emptyTitle: 'No DNA kit enquiries yet',
                        emptyText: 'They appear here as soon as a client submits a MUHDO DNA kit enquiry.',
                      }) || (
                        <EnquiryTable
                          labelledBy="dna-title"
                          rows={dnaRows}
                          programHeading="Athlete profile"
                          dateHeading="Preferred slot"
                          statusOptions={[
                            { value: 'pending', label: 'Pending collection' },
                            { value: 'contacted', label: 'Contacted / scheduled' },
                            { value: 'confirmed', label: 'Collected and paid' },
                            { value: 'completed', label: 'Completed' },
                            { value: 'cancelled', label: 'Cancelled' },
                          ]}
                          onStatusChange={handleStatusChange}
                          onDelete={handleDeleteEnquiry}
                          onCopyReference={(reference, id) => handleCopy(reference, id, 'ref')}
                          copiedId={copiedRefId}
                        />
                      )}
                    </section>
                  </>
                )}

                {/* My Stories */}
                {activeTab === 'stories' && (
                  <>
                    <SummaryCards
                      items={[
                        { label: 'Total stories', value: storiesList.length, icon: BookOpen },
                        {
                          label: 'Published',
                          value: storiesList.filter((s) => s.published !== false).length,
                          icon: CheckCircle,
                        },
                        {
                          label: 'Drafts',
                          value: storiesList.filter((s) => s.published === false).length,
                          icon: Clock,
                        },
                      ]}
                    />
                    <section className="roster-card roster-clients" aria-labelledby="stories-title">
                      <div className="roster-clients-head">
                        <div className="portal-section-heading">
                          <h2 id="stories-title">My stories</h2>
                          <p className="roster-muted">
                            Athlete stories and case studies shown on your website.
                          </p>
                        </div>
                        <div className="portal-section-actions">
                          <button
                            type="button"
                            onClick={onExit}
                            className="roster-btn roster-btn-outline"
                          >
                            <Globe size={16} aria-hidden="true" />
                            <span>View on site</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleOpenNewStory}
                            className="roster-btn roster-btn-primary"
                          >
                            <Plus size={16} aria-hidden="true" />
                            <span>Write new story</span>
                          </button>
                        </div>
                        <div className="portal-filter-row">
                          <FilterButtons
                            label="Filter by category"
                            value={storyCategoryFilter}
                            onChange={setStoryCategoryFilter}
                            options={storyCategories.map((cat) => ({
                              id: cat,
                              label: cat === 'all' ? 'All categories' : cat,
                            }))}
                          />
                          <SearchField
                            value={storySearchQuery}
                            onChange={setStorySearchQuery}
                            placeholder="Search title, content or category"
                            label="Search stories by title, content or category"
                          />
                        </div>
                      </div>

                      {filteredStoriesList.length === 0 ? (
                        <ListState
                          icon={BookOpen}
                          title={storiesList.length === 0 ? 'No stories yet' : 'No stories match your filters'}
                          text={
                            storiesList.length === 0
                              ? 'Write your first athlete case study or article.'
                              : 'Try a different search or category.'
                          }
                        />
                      ) : (
                        <div className="dash-stories-grid">
                          {filteredStoriesList.map((story) => {
                            const isPublished = story.published !== false;
                            return (
                              <article key={story.id} className="dash-story-card">
                                <div className="dash-story-card-thumb">
                                  {story.images?.[0] || story.imageUrl ? (
                                    <img src={story.images?.[0] || story.imageUrl} alt="" />
                                  ) : (
                                    <div className="dash-story-card-thumb-placeholder">
                                      <BookOpen size={36} aria-hidden="true" />
                                    </div>
                                  )}
                                  {story.images?.length > 1 && (
                                    <span className="dash-story-photo-pill">
                                      <Images size={11} aria-hidden="true" />
                                      <span>{story.images.length} photos</span>
                                    </span>
                                  )}
                                </div>

                                <div className="dash-story-card-body">
                                  <div className="dash-story-meta-row">
                                    <span>
                                      {story.category || 'General'}, {story.date || 'Recent'}
                                    </span>
                                    <span className={`portal-badge ${isPublished ? 'live' : 'draft'}`}>
                                      {isPublished ? 'Published' : 'Draft'}
                                    </span>
                                  </div>

                                  <h3 className="dash-story-title">{story.title}</h3>
                                  <p className="dash-story-excerpt">
                                    {story.excerpt || story.content?.slice(0, 120) + '...'}
                                  </p>

                                  <div className="dash-story-actions-row">
                                    <button
                                      type="button"
                                      onClick={() => handleOpenEditStory(story)}
                                      className="dash-story-btn"
                                      aria-label={`Edit ${story.title}`}
                                    >
                                      <Edit3 size={14} aria-hidden="true" />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleToggleStoryPublish(story.id)}
                                      className="dash-story-btn"
                                      aria-label={`${isPublished ? 'Unpublish' : 'Publish'} ${story.title}`}
                                    >
                                      {isPublished ? (
                                        <EyeOff size={14} aria-hidden="true" />
                                      ) : (
                                        <Eye size={14} aria-hidden="true" />
                                      )}
                                      <span>{isPublished ? 'Unpublish' : 'Publish'}</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteStory(story.id, story.title)}
                                      className="portal-delete-btn"
                                      aria-label={`Delete ${story.title}`}
                                      title="Delete story"
                                    >
                                      <Trash2 size={16} aria-hidden="true" />
                                    </button>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  </>
                )}

                {/* Packages & Programs */}
                {activeTab === 'programs' && (
                  <>
                    <SummaryCards
                      items={[
                        { label: 'Total packages', value: programsList.length, icon: Package },
                        {
                          label: 'Live on website',
                          value: programsList.filter((p) => p.published !== false).length,
                          icon: CheckCircle,
                        },
                        {
                          label: 'Featured package',
                          value: programsList.find((p) => p.featured)?.title ? 'Active' : 'None',
                          icon: Star,
                        },
                      ]}
                    />
                    <section className="roster-card roster-clients" aria-labelledby="programs-title">
                      <div className="roster-clients-head">
                        <div className="portal-section-heading">
                          <h2 id="programs-title">Packages and programs</h2>
                          <p className="roster-muted">
                            Packages, pricing and inclusions shown on your website.
                          </p>
                        </div>
                        <div className="portal-section-actions">
                          <button
                            type="button"
                            onClick={handleResetDefaultPrograms}
                            className="roster-btn roster-btn-outline"
                            title="Reset to the default 3 sports nutrition programs"
                          >
                            <RotateCcw size={16} aria-hidden="true" />
                            <span>Reset defaults</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleOpenNewProgram}
                            className="roster-btn roster-btn-primary"
                          >
                            <Plus size={16} aria-hidden="true" />
                            <span>Add new package</span>
                          </button>
                        </div>
                        <div className="portal-filter-row">
                          <SearchField
                            value={programSearchQuery}
                            onChange={setProgramSearchQuery}
                            placeholder="Search title, price or audience"
                            label="Search packages by title, price or target athlete"
                          />
                        </div>
                      </div>

                      {filteredProgramsList.length === 0 ? (
                        <ListState
                          icon={Package}
                          title={programsList.length === 0 ? 'No packages yet' : 'No packages match your search'}
                          text={
                            programsList.length === 0
                              ? 'Add your first consultation package.'
                              : 'Try a different search.'
                          }
                        />
                      ) : (
                        <div className="dash-programs-grid">
                          {filteredProgramsList.map((program) => {
                            const isPublished = program.published !== false;
                            const features = program.features || [];
                            return (
                              <article
                                key={program.id}
                                className={`dash-program-card ${program.featured ? 'is-featured' : ''}`}
                              >
                                <div className="dash-program-card-header">
                                  <span className={`portal-badge ${isPublished ? 'live' : 'draft'}`}>
                                    {isPublished ? 'Live on website' : 'Hidden'}
                                  </span>
                                  {program.featured && (
                                    <span className="portal-badge featured">Featured</span>
                                  )}
                                </div>

                                <h3 className="dash-program-title">{program.title}</h3>
                                {program.badge && (
                                  <p className="dash-program-tagline">{program.badge}</p>
                                )}
                                {program.price && String(program.price).trim().toLowerCase() !== 'null' ? (
                                  <div className="dash-program-price-row">
                                    <span className="dash-program-price">{program.price}</span>
                                    {program.period && (
                                      <span className="roster-muted">{program.period}</span>
                                    )}
                                  </div>
                                ) : (
                                  <p className="roster-muted">No price (hidden on website)</p>
                                )}
                                {program.subtitle && (
                                  <p className="dash-program-subtitle">{program.subtitle}</p>
                                )}
                                <p className="dash-program-desc">{program.description}</p>

                                <div className="dash-program-inclusions-box">
                                  <strong>Inclusions ({features.length})</strong>
                                  <ul className="dash-program-features-list">
                                    {features.slice(0, 3).map((feat, fIdx) => (
                                      <li key={fIdx}>{feat}</li>
                                    ))}
                                  </ul>
                                  {features.length > 3 && (
                                    <p className="roster-muted">+ {features.length - 3} more</p>
                                  )}
                                </div>

                                {program.idealFor && (
                                  <p className="dash-program-ideal">
                                    <strong>Ideal for:</strong> {program.idealFor}
                                  </p>
                                )}

                                <div className="dash-story-actions-row">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenEditProgram(program)}
                                    className="dash-story-btn"
                                    aria-label={`Edit ${program.title}`}
                                  >
                                    <Edit3 size={14} aria-hidden="true" />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleProgramPublish(program.id)}
                                    className="dash-story-btn"
                                    aria-label={`${isPublished ? 'Hide' : 'Show'} ${program.title} on website`}
                                  >
                                    {isPublished ? (
                                      <EyeOff size={14} aria-hidden="true" />
                                    ) : (
                                      <Eye size={14} aria-hidden="true" />
                                    )}
                                    <span>{isPublished ? 'Hide' : 'Show'}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleProgramFeatured(program.id)}
                                    className="dash-story-btn"
                                    aria-pressed={Boolean(program.featured)}
                                    aria-label={`Feature ${program.title}`}
                                  >
                                    <Star
                                      size={14}
                                      fill={program.featured ? 'currentColor' : 'none'}
                                      aria-hidden="true"
                                    />
                                    <span>Feature</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteProgram(program.id, program.title)}
                                    className="portal-delete-btn"
                                    aria-label={`Delete ${program.title}`}
                                    title="Delete package"
                                  >
                                    <Trash2 size={16} aria-hidden="true" />
                                  </button>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  </>
                )}
              </div>

              {/* Story Editor & Manual Content Modal */}
              {isStoryModalOpen && (
                <div className="story-editor-modal-overlay" onClick={() => setIsStoryModalOpen(false)}>
                  <div className="story-editor-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="story-editor-header">
                      <div>
                        <h3>{editingStoryId ? 'Edit Story' : 'Write New Story'}</h3>
                        <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: '#72847A' }}>
                          Type content manually and upload an image to showcase on the website.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsStoryModalOpen(false)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#72847A',
                          padding: '6px',
                          borderRadius: '8px',
                        }}
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <form onSubmit={handleSaveStory}>
                      <div className="story-editor-body">
                        {/* Story Title */}
                        <div className="story-form-group">
                          <label className="story-form-label">
                            <span>Story Title *</span>
                          </label>
                          <input
                            type="text"
                            className="story-form-input"
                            placeholder="e.g. Sub-3 Marathon Fueling Breakthrough: Overcoming GI Distress"
                            value={storyFormData.title}
                            onChange={(e) => setStoryFormData({ ...storyFormData, title: e.target.value })}
                            required
                          />
                        </div>

                        {/* Category and Sub-Tag Row */}
                        <div className="story-form-row-2">
                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Category / Theme *</span>
                            </label>
                            <select
                              className="story-form-select"
                              value={storyFormData.category}
                              onChange={(e) => setStoryFormData({ ...storyFormData, category: e.target.value })}
                            >
                              <option value="Sports Performance">Sports Performance</option>
                              <option value="Endurance Fueling">Endurance Fueling</option>
                              <option value="Gut & Clinical">Gut & Clinical</option>
                              <option value="Body Composition">Body Composition</option>
                              <option value="Injury Rehabilitation">Injury Rehabilitation</option>
                              <option value="Client Journey">Client Journey</option>
                            </select>
                          </div>

                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Tag / Sub-Label</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. Marathon & Running"
                              value={storyFormData.tag}
                              onChange={(e) => setStoryFormData({ ...storyFormData, tag: e.target.value })}
                            />
                          </div>
                        </div>

                        {/* Date & Read Time Row */}
                        <div className="story-form-row-2">
                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Publication Date</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. October 2026"
                              value={storyFormData.date}
                              onChange={(e) => setStoryFormData({ ...storyFormData, date: e.target.value })}
                            />
                          </div>

                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Estimated Read Time</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. 4 min read"
                              value={storyFormData.readTime}
                              onChange={(e) => setStoryFormData({ ...storyFormData, readTime: e.target.value })}
                            />
                          </div>
                        </div>

                        {/* Multi-Photo Upload & Gallery Section */}
                        <div className="story-form-group">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <label className="story-form-label">
                              <Images size={16} />
                              <span>Story Photos & Gallery ({storyFormData.images?.length || 0} attached)</span>
                            </label>
                            {storyFormData.images?.length > 0 && (
                              <span style={{ fontSize: '0.78rem', color: '#1E4633', fontWeight: 600 }}>
                                ★ First photo is the main Cover Photo
                              </span>
                            )}
                          </div>

                          <div className="story-image-uploader-box">
                            {/* Action Bar: Upload File + Add URL */}
                            <div className="image-uploader-actions-bar">
                              <label className="image-upload-btn-label">
                                <UploadCloud size={16} />
                                <span>{storyImageUploading ? 'Uploading to story-images bucket...' : '+ Add Photos from Device'}</span>
                                <input
                                  type="file"
                                  multiple
                                  accept="image/*"
                                  onChange={handleStoryImagesUpload}
                                  disabled={storyImageUploading}
                                  style={{ display: 'none' }}
                                />
                              </label>

                              <span style={{ fontSize: '0.8rem', color: '#72847A' }}>or enter photo URL:</span>

                              <div className="image-url-inline-row">
                                <input
                                  type="url"
                                  placeholder="https://example.com/photo.jpg"
                                  value={storyUrlInput}
                                  onChange={(e) => setStoryUrlInput(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      handleAddPhotoUrl();
                                    }
                                  }}
                                  className="story-form-input"
                                  style={{ padding: '6px 10px', fontSize: '0.84rem' }}
                                />
                                <button
                                  type="button"
                                  onClick={handleAddPhotoUrl}
                                  className="dash-btn dash-btn-secondary"
                                  style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                                >
                                  + Add URL
                                </button>
                              </div>
                            </div>

                            {/* Photo Thumbnails Grid */}
                            {storyFormData.images && storyFormData.images.length > 0 ? (
                              <div className="story-photos-manage-grid">
                                {storyFormData.images.map((imgUrl, idx) => (
                                  <div key={idx} className={`story-photo-item ${idx === 0 ? 'is-cover' : ''}`}>
                                    <img src={imgUrl} alt={`Photo ${idx + 1}`} className="story-photo-thumb" />

                                    <div className="story-photo-badge-row">
                                      {idx === 0 ? (
                                        <span className="cover-photo-badge">★ Cover</span>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() => handleSetCoverPhoto(idx)}
                                          className="make-cover-btn"
                                          title="Set as main cover photo"
                                        >
                                          Make Cover
                                        </button>
                                      )}

                                      <button
                                        type="button"
                                        onClick={() => handleRemovePhoto(idx)}
                                        className="delete-photo-btn"
                                        title="Remove photo from story"
                                      >
                                        <Trash2 size={13} />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="image-empty-gallery-hint">
                                <Images size={28} color="#DEC89A" />
                                <p>No photos attached yet. You can attach multiple photos to showcase athlete progress, food plates, or clinical protocols.</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Excerpt / Summary */}
                        <div className="story-form-group">
                          <label className="story-form-label">
                            <span>Short Summary / Excerpt *</span>
                          </label>
                          <textarea
                            rows={2}
                            className="story-form-textarea"
                            placeholder="A short 1-2 sentence overview shown on the story card on the website..."
                            value={storyFormData.excerpt}
                            onChange={(e) => setStoryFormData({ ...storyFormData, excerpt: e.target.value })}
                            required
                          />
                        </div>

                        {/* Manual Story Content */}
                        <div className="story-form-group">
                          <label className="story-form-label">
                            <span>Full Story Content (Type manually) *</span>
                          </label>
                          <textarea
                            rows={12}
                            className="story-form-textarea large"
                            placeholder="Type the full story here...&#10;&#10;Use blank lines for paragraphs.&#10;Use '## Section Title' or '### Subsection' for headings.&#10;Use '- Bullet point' or '1. Numbered point' for lists.&#10;Use '**bold text**' to highlight key words."
                            value={storyFormData.content}
                            onChange={(e) => setStoryFormData({ ...storyFormData, content: e.target.value })}
                            required
                          />
                          <span style={{ fontSize: '0.78rem', color: '#72847A', marginTop: '2px' }}>
                            Formatting tip: Blank lines separate paragraphs; '## ' creates headings; '- ' creates bullet points.
                          </span>
                        </div>

                        {/* Publish Status Toggle */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 0' }}>
                          <input
                            type="checkbox"
                            id="publish-toggle"
                            checked={storyFormData.published}
                            onChange={(e) => setStoryFormData({ ...storyFormData, published: e.target.checked })}
                            style={{ width: '18px', height: '18px', accentColor: '#1E4633', cursor: 'pointer' }}
                          />
                          <label htmlFor="publish-toggle" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0E261C', cursor: 'pointer' }}>
                            Publish immediately on website (uncheck to save as draft)
                          </label>
                        </div>
                      </div>

                      <div className="story-editor-footer">
                        <button
                          type="button"
                          onClick={() => setIsStoryModalOpen(false)}
                          className="dash-btn dash-btn-secondary"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="dash-btn-primary"
                          disabled={storyImageUploading || storySaving}
                        >
                          <CheckCircle size={16} />
                          <span>{storySaving ? 'Saving & Syncing...' : (editingStoryId ? 'Save Changes' : 'Publish Story')}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Package / Program Editor Modal */}
              {isProgramModalOpen && (
                <div className="story-editor-modal-overlay" onClick={() => setIsProgramModalOpen(false)}>
                  <div className="story-editor-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '820px' }}>
                    <div className="story-editor-header">
                      <div>
                        <h3>{editingProgramId ? 'Modify Package' : 'Add New Consultation Package'}</h3>
                        <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: '#72847A' }}>
                          Configure the title, badge, pricing, inclusions and CTA button displayed on the live website.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsProgramModalOpen(false)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#72847A',
                          padding: '6px',
                          borderRadius: '8px',
                        }}
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <form onSubmit={handleSaveProgram}>
                      <div className="story-editor-body">
                        {/* Title & Badge */}
                        <div className="story-form-row-2">
                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Package Title *</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. Elite Athlete: Performance & Recovery"
                              value={programFormData.title}
                              onChange={(e) => setProgramFormData({ ...programFormData, title: e.target.value })}
                              required
                            />
                          </div>

                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Badge / Tag</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. SPECIALIZED FOR ATHLETES, MOST POPULAR, AGES 5–15"
                              value={programFormData.badge}
                              onChange={(e) => setProgramFormData({ ...programFormData, badge: e.target.value })}
                            />
                          </div>
                        </div>

                        {/* Price & Period */}
                        <div className="story-form-row-2">
                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Price</span>
                              <span style={{ fontSize: '0.78rem', color: '#72847A', fontWeight: 'normal', marginLeft: '6px' }}>
                                (Optional — leave blank or null to hide price)
                              </span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. ₹4,999 (leave blank or null to hide)"
                              value={programFormData.price}
                              onChange={(e) => setProgramFormData({ ...programFormData, price: e.target.value })}
                            />
                          </div>

                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Billing Period / Unit</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. / month, / 8 weeks, / session"
                              value={programFormData.period}
                              onChange={(e) => setProgramFormData({ ...programFormData, period: e.target.value })}
                            />
                          </div>
                        </div>

                        {/* Subtitle */}
                        <div className="story-form-group">
                          <label className="story-form-label">
                            <span>Subtitle / Session Schedule</span>
                          </label>
                          <input
                            type="text"
                            className="story-form-input"
                            placeholder="e.g. Custom Monthly Coaching (1 month · 4 sessions · 30 min each)"
                            value={programFormData.subtitle}
                            onChange={(e) => setProgramFormData({ ...programFormData, subtitle: e.target.value })}
                          />
                        </div>

                        {/* Description */}
                        <div className="story-form-group">
                          <label className="story-form-label">
                            <span>Program Description *</span>
                          </label>
                          <textarea
                            className="story-form-textarea"
                            placeholder="Detailed explanation of what this sports nutrition program achieves and how it is planned around training..."
                            value={programFormData.description}
                            onChange={(e) => setProgramFormData({ ...programFormData, description: e.target.value })}
                            rows={3}
                            required
                          />
                        </div>

                        {/* What's included / Inclusions */}
                        <div className="story-form-group">
                          <label className="story-form-label" style={{ justifyContent: 'space-between' }}>
                            <span>What&rsquo;s Included (Session Perks & Inclusions)</span>
                            <span style={{ fontSize: '0.74rem', fontWeight: 500, color: '#72847A' }}>1 per line</span>
                          </label>
                          <textarea
                            className="story-form-textarea large"
                            placeholder={`4 one-on-one sessions (30 minutes each) over the month\nPerformance nutrition plan matched to your training phase\nRecovery nutrition protocol for post-training and post-competition\nHydration and sweat-loss guidance\nSupplement review and safe-use guidance`}
                            value={programFormData.featuresText}
                            onChange={(e) => setProgramFormData({ ...programFormData, featuresText: e.target.value })}
                            rows={6}
                          />
                        </div>

                        {/* Ideal For and CTA Button */}
                        <div className="story-form-row-2">
                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>Ideal For (Target Audience)</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. State and national-level athletes, sprinters, runners..."
                              value={programFormData.idealFor}
                              onChange={(e) => setProgramFormData({ ...programFormData, idealFor: e.target.value })}
                            />
                          </div>

                          <div className="story-form-group">
                            <label className="story-form-label">
                              <span>CTA Button Text</span>
                            </label>
                            <input
                              type="text"
                              className="story-form-input"
                              placeholder="e.g. Select Elite Program"
                              value={programFormData.cta}
                              onChange={(e) => setProgramFormData({ ...programFormData, cta: e.target.value })}
                            />
                          </div>
                        </div>

                        {/* Toggles */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: '#F8FAF7', padding: '16px 20px', borderRadius: '14px', border: '1px solid rgba(14, 38, 28, 0.08)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input
                              type="checkbox"
                              id="featured-toggle"
                              checked={programFormData.featured}
                              onChange={(e) => setProgramFormData({ ...programFormData, featured: e.target.checked })}
                              style={{ width: '18px', height: '18px', accentColor: '#16462E', cursor: 'pointer' }}
                            />
                            <label htmlFor="featured-toggle" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0E261C', cursor: 'pointer' }}>
                              Highlight as Featured Card (Dark botanical kale gradient with gold accents)
                            </label>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <input
                              type="checkbox"
                              id="package-publish-toggle"
                              checked={programFormData.published}
                              onChange={(e) => setProgramFormData({ ...programFormData, published: e.target.checked })}
                              style={{ width: '18px', height: '18px', accentColor: '#16462E', cursor: 'pointer' }}
                            />
                            <label htmlFor="package-publish-toggle" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0E261C', cursor: 'pointer' }}>
                              Publish live on website immediately (uncheck to save as draft)
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="story-editor-footer">
                        <button
                          type="button"
                          onClick={() => setIsProgramModalOpen(false)}
                          className="dash-btn dash-btn-secondary"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="dash-btn-primary"
                        >
                          <CheckCircle size={16} />
                          <span>{editingProgramId ? 'Save Changes' : 'Add Package to Website'}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}

          {/* WhatsApp Appointment Booking Modal */}
          <BookAppointmentModal
            isOpen={Boolean(bookingModalClient)}
            client={bookingModalClient}
            practitionerWhatsApp={practitionerWhatsApp}
            onChangePractitionerWhatsApp={handlePractitionerWhatsAppChange}
            onClose={() => setBookingModalClient(null)}
            onAppointmentBooked={handleAppointmentBooked}
          />
        </main>
      </div>

    </div>
  );
}
