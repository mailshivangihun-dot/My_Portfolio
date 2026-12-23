import React, { useState, useEffect, useRef } from 'react';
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
  Sparkles,
  BookOpen,
  Images,
  Star,
  Plus,
  Edit3,
  ImageIcon,
  ExternalLink,
  Globe,
  Package,
  RotateCcw,
  Dna,
  Bell,
  BellRing,
  BellOff,
  Truck,
  MapPin,
  Copy,
  Check,
  LayoutDashboard,
  Users
} from 'lucide-react';
import './AdminDashboard.css';
import ClientRosterView from './ClientRosterView';
import CalendarView from './CalendarView';
import BookAppointmentModal from './BookAppointmentModal';
import {
  getSavedPractitionerWhatsApp,
  savePractitionerWhatsApp,
} from '../lib/whatsappService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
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

  // Sidebar navigation state: 'dashboard' | 'client-roster'
  const [sidebarPage, setSidebarPage] = useState('dashboard');

  // Client Roster & WhatsApp Appointment Booking state
  const [practitionerWhatsApp, setPractitionerWhatsApp] = useState(() =>
    getSavedPractitionerWhatsApp()
  );
  const [bookingModalClient, setBookingModalClient] = useState(null);
  const [bookedAppointmentsMap, setBookedAppointmentsMap] = useState(() => {
    try {
      const saved = localStorage.getItem('shivangi_booked_appointments_map');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handlePractitionerWhatsAppChange = (value) => {
    setPractitionerWhatsApp(value);
    savePractitionerWhatsApp(value);
  };

  const handleAppointmentBooked = async (clientId, details) => {
    const nowIso = new Date().toISOString();
    try {
      if (isSupabaseConfigured() && supabase) {
        const updatePayload = {
          preferred_date: details.date,
          time_slot: details.time,
          status: 'confirmed',
          updated_at: nowIso,
        };
        const { error } = await supabase
          .from('appointments')
          .update(updatePayload)
          .eq('id', clientId);

        if (error) throw error;
      }

      setAppointments((prev) => {
        const updated = prev.map((app) =>
          app._id === clientId
            ? {
              ...app,
              preferredDate: details.date,
              timeSlot: details.time,
              status: 'confirmed',
              updatedAt: nowIso,
            }
            : app
        );
        try {
          localStorage.setItem('shivangi_appointments', JSON.stringify(updated));
        } catch {
          // Ignore storage errors
        }
        return updated;
      });

      setBookedAppointmentsMap((prev) => {
        const next = { ...prev, [clientId]: details };
        try {
          localStorage.setItem('shivangi_booked_appointments_map', JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });

      setActionMessage(
        details.whatsappSent
          ? 'Appointment saved & WhatsApp confirmation sent!'
          : 'Appointment scheduled and saved to Calendar!'
      );
      setTimeout(() => setActionMessage(''), 4000);
      return { success: true };
    } catch (err) {
      console.error('Error saving booked appointment:', err);
      return { success: false, error: err?.message || 'Could not save appointment to database.' };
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
      fetchAppointments();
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
        .channel('appointments-realtime-channel')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'appointments' }, (payload) => {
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
          fetchAppointments();
        })
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'appointments' }, () => {
          fetchAppointments();
        })
        .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'appointments' }, () => {
          fetchAppointments();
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
          fetchAppointments();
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
      fetchAppointments();
    };
    window.addEventListener('storage', handleStorageEvent);

    // 4. Background polling every 12 seconds
    const pollInterval = setInterval(() => {
      fetchAppointments();
    }, 12000);

    // 5. Listen to local custom event dispatched in current window
    const handleNewRequest = (e) => {
      if (e.detail) {
        const idStr = String(e.detail._id || e.detail.id || Date.now());
        if (!knownIdsRef.current.has(idStr)) {
          knownIdsRef.current.add(idStr);
          triggerBrowserNotification(e.detail);
        }
        fetchAppointments();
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

        setAppointments(mapped);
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

  // Update scheduled appointment details from Calendar
  const handleUpdateAppointmentDetails = async (id, updates) => {
    const nowIso = new Date().toISOString();
    try {
      if (isSupabaseConfigured() && supabase) {
        const { error } = await supabase
          .from('appointments')
          .update({
            preferred_date: updates.preferredDate,
            time_slot: updates.timeSlot,
            status: updates.status,
            notes: updates.notes,
            updated_at: nowIso,
          })
          .eq('id', id);

        if (error) throw error;
      }

      setAppointments((prev) => {
        const updated = prev.map((app) =>
          app._id === id
            ? {
              ...app,
              preferredDate: updates.preferredDate,
              timeSlot: updates.timeSlot,
              status: updates.status,
              notes: updates.notes,
              updatedAt: nowIso,
            }
            : app
        );
        try {
          localStorage.setItem('shivangi_appointments', JSON.stringify(updated));
        } catch {
          // Ignore storage errors
        }
        return updated;
      });

      setActionMessage('Appointment updated successfully');
      setTimeout(() => setActionMessage(''), 3000);
      return { success: true };
    } catch (err) {
      console.error('Error updating appointment:', err);
      return { success: false, error: err?.message || 'Failed to update appointment.' };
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

    if (generalEnquiries.length === 0 && appointments.length === 0) {
      alert('No enquiries to export.');
      return;
    }

    const itemsToExport = generalEnquiries.length > 0 ? generalEnquiries : appointments;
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

  // Confirmed clients for the Client Roster page
  const confirmedRosterClients = appointments.filter(
    (app) => (app.status || '').toLowerCase() === 'confirmed'
  );

  // Scheduled appointments count for Calendar badge
  const scheduledCalendarCount = appointments.filter(
    (app) => Boolean(app.preferredDate && app.timeSlot)
  ).length;

  // Separate MUHDO DNA kit requests from general client consultation enquiries
  const dnaBookings = appointments.filter(isDnaBooking);
  const generalEnquiries = appointments.filter((app) => !isDnaBooking(app));

  // Filter & Search for General Enquiries
  const filteredAppointments = generalEnquiries.filter((app) => {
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
  return (
    <div className="dashboard-root">

      {/* Top Navigation Bar */}
      <header className="dashboard-navbar">
        <div className="dashboard-nav-container">

          <div className="dashboard-brand-wrap">
            <div className="dashboard-brand-logo">
              <img
                src="/sh-logo.png"
                alt="Shivangi Hun Logo"
                className="dashboard-brand-img"
              />
            </div>
            <div>
              <div className="dashboard-brand-title">
                Shivangi Hun <span className="clinic-badge">Practitioner Portal</span>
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

      {/* Dashboard Shell: Sidebar + Main Content */}
      <div className="dashboard-shell">
        <aside className="dashboard-sidebar" aria-label="Portal Navigation">
          <div className="sidebar-section-label">Navigation</div>
          <nav className="sidebar-nav">
            <button
              type="button"
              className={`sidebar-nav-btn ${sidebarPage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setSidebarPage('dashboard')}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              className={`sidebar-nav-btn ${sidebarPage === 'client-roster' ? 'active' : ''}`}
              onClick={() => setSidebarPage('client-roster')}
            >
              <Users size={18} />
              <span>Client Roster</span>
              <span className="sidebar-nav-count">{confirmedRosterClients.length}</span>
            </button>

            <button
              type="button"
              className={`sidebar-nav-btn ${sidebarPage === 'calendar' ? 'active' : ''}`}
              onClick={() => setSidebarPage('calendar')}
            >
              <Calendar size={18} />
              <span>Calendar</span>
              <span className="sidebar-nav-count">{scheduledCalendarCount}</span>
            </button>
          </nav>
        </aside>

        {/* Main Dashboard Content */}
        <main className="dashboard-main dashboard-content-area">

          {/* Action toast message */}
          {actionMessage && (
            <div className="dashboard-toast">
              <CheckCircle size={18} />
              <span>{actionMessage}</span>
            </div>
          )}

          {/* Notification Permission Request Banner */}
          {notificationPermission === 'default' && !dismissedNotifBanner && (
            <div className="dash-notif-banner">
              <div className="dash-notif-banner-left">
                <div className="dash-notif-banner-icon">
                  <Bell size={22} color="#DEC89A" />
                </div>
                <div className="dash-notif-banner-text">
                  <strong className="dash-notif-banner-title">
                    Enable Real-Time Browser Desktop Notifications
                  </strong>
                  <p className="dash-notif-banner-desc">
                    Stay updated instantly with desktop alerts and chime audio whenever a client books a MUHDO DNA Kit or submits a Consultation Enquiry.
                  </p>
                </div>
              </div>
              <div className="dash-notif-banner-actions">
                <button
                  type="button"
                  onClick={requestNotificationPermission}
                  className="dash-btn-primary dash-btn-sm"
                >
                  <Bell size={15} />
                  <span>Allow Notifications</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerBrowserNotification(
                      {
                        fullName: 'Demo Athlete',
                        program: 'MUHDO DNA Test (187+ Genetic Insights)',
                      },
                      true
                    )
                  }
                  className="dash-btn dash-btn-sm dash-btn-secondary"
                  title="Send a sample test notification right now"
                >
                  <Sparkles size={14} />
                  <span>Test Alert</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDismissedNotifBanner(true)}
                  className="dash-notif-banner-close"
                  title="Dismiss banner"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {/* If notifications are blocked by the browser */}
          {notificationPermission === 'denied' && (
            <div className="dash-notif-banner dash-notif-banner-blocked">
              <div className="dash-notif-banner-left">
                <div className="dash-notif-banner-icon" style={{ background: 'rgba(239, 68, 68, 0.2)', borderColor: 'rgba(239, 68, 68, 0.4)' }}>
                  <BellOff size={22} color="#f87171" />
                </div>
                <div className="dash-notif-banner-text">
                  <strong className="dash-notif-banner-title" style={{ color: '#fca5a5' }}>
                    Desktop Notifications Are Blocked in Your Browser
                  </strong>
                  <p className="dash-notif-banner-desc">
                    Chrome or your browser has notifications set to "Block" for this site. Click "How to Allow" to enable alerts in 2 clicks.
                  </p>
                </div>
              </div>
              <div className="dash-notif-banner-actions">
                <button
                  type="button"
                  onClick={() => setShowPermissionGuide(true)}
                  className="dash-btn-primary dash-btn-sm"
                  style={{ background: '#b91c1c', borderColor: '#ef4444' }}
                >
                  <span>How to Allow</span>
                </button>
              </div>
            </div>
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
              formatTimestamp={formatTimestamp}
              formatDate={formatDate}
              practitionerWhatsApp={practitionerWhatsApp}
              onChangePractitionerWhatsApp={handlePractitionerWhatsAppChange}
              onOpenBookAppointment={(client) => setBookingModalClient(client)}
              bookedAppointmentsMap={bookedAppointmentsMap}
            />
          )}

          {/* Calendar View */}
          {sidebarPage === 'calendar' && (
            <CalendarView
              appointments={appointments}
              onUpdateAppointment={handleUpdateAppointmentDetails}
            />
          )}

          {/* Dashboard View (Existing Tabs & Content) */}
          {sidebarPage === 'dashboard' && (
            <>
              {/* Practitioner Portal Navigation Tabs */}
              <div className="dash-tabs-bar">
                <button
                  className={`dash-tab-btn ${activeTab === 'enquiries' ? 'active' : ''}`}
                  onClick={() => setActiveTab('enquiries')}
                >
                  <UserCheck size={18} />
                  <span>Client Enquiries</span>
                  <span className="dash-tab-count">{generalEnquiries.length}</span>
                </button>

                <button
                  className={`dash-tab-btn ${activeTab === 'dna-bookings' ? 'active' : ''}`}
                  onClick={() => setActiveTab('dna-bookings')}
                >
                  <Dna size={18} />
                  <span>DNA Kit Enquiries</span>
                  <span className="dash-tab-count">{dnaBookings.length}</span>
                </button>

                <button
                  className={`dash-tab-btn ${activeTab === 'stories' ? 'active' : ''}`}
                  onClick={() => setActiveTab('stories')}
                >
                  <BookOpen size={18} />
                  <span>My Stories Management</span>
                  <span className="dash-tab-count">{storiesList.length}</span>
                </button>

                <button
                  className={`dash-tab-btn ${activeTab === 'programs' ? 'active' : ''}`}
                  onClick={() => setActiveTab('programs')}
                >
                  <Sparkles size={18} />
                  <span>Packages & Programs</span>
                  <span className="dash-tab-count">{programsList.length}</span>
                </button>
              </div>

              {/* Client Enquiries View */}
              {activeTab === 'enquiries' && (
                <div className="dash-enquiries-view">

                  {/* Dashboard Title & Overview Banner */}
                  <div className="dashboard-banner">
                    <div>
                      <h1 className="dashboard-title">Client Enquiries & Intakes</h1>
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
                        <div className="metric-label">Confirmed Enquiries</div>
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
                          : 'No enquiries have been submitted yet. They will appear here immediately once a client fills the enquiry form.'}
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
                          ? `https://wa.me/${cleanPhone}?text=Hi%20${encodeURIComponent(app.fullName || '')},%20this%20is%20Shivangi%20Hun's%20clinical%20team%20regarding%20your%20enquiry.`
                          : null;

                        const mailtoUrl = `mailto:${app.email}?subject=Nutrition%20Enquiry%20-%20Shivangi%20Hun%20Nutrition&body=Dear%20${encodeURIComponent(app.fullName || 'Athlete')},%0A%0AThank%20you%20for%20reaching%20out%20to%20Shivangi%20Hun%20Nutrition.%0A%0AWe%20have%20received%20your%20inquiry%20for%20the%20${encodeURIComponent(app.program || 'Nutrition')}%20program.`;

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
                                    <span>{app.program || 'General Enquiry'}</span>
                                  </span>
                                  <span className="info-chip diet-chip">
                                    <Leaf size={14} color="#4ade80" />
                                    <span>{app.dietPreference || 'Standard'}</span>
                                  </span>
                                </div>
                              </div>

                              {/* Preferred Date */}
                              {app.preferredDate && (
                                <div className="detail-item">
                                  <span className="detail-label">Preferred Date</span>
                                  <div className="timing-row">
                                    <div className="timing-chip">
                                      <Calendar size={14} color="#60a5fa" />
                                      <span>{formatDate(app.preferredDate)}</span>
                                    </div>
                                  </div>
                                </div>
                              )}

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

                </div>
              )}

              {/* DNA Kit Requests Section */}
              {activeTab === 'dna-bookings' && (
                <div className="dash-dna-view">
                  {/* Title & Banner */}
                  <div className="dashboard-banner">
                    <div>
                      <h1 className="dashboard-title">MUHDO DNA Kit Enquiries & In-Person Collection</h1>
                      <p className="dashboard-subtitle">
                        Track DNA testing kit enquiries, in-person collection & payment status at Centre for Sports Science (CSS) and athlete consultation slots.
                      </p>
                    </div>

                    <div className="dashboard-banner-tag">
                      <ShieldCheck size={18} color="#DEC89A" />
                      <span>100% Confidential Genetic Data</span>
                    </div>
                  </div>

                  {/* DNA KPI Metrics Cards */}
                  <div className="metrics-grid">
                    <div className="metric-card metric-card-total">
                      <div className="metric-icon-box" style={{ background: 'rgba(222, 200, 154, 0.2)', color: '#DEC89A' }}>
                        <Dna size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Total Kit Enquiries</div>
                        <div className="metric-number">{dnaTotalCount}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-pending">
                      <div className="metric-icon-box" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                        <Clock size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Pending Collection & Pay</div>
                        <div className="metric-number">{dnaPendingCount}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-contacted">
                      <div className="metric-icon-box" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
                        <MessageCircle size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Contacted / Scheduled</div>
                        <div className="metric-number">{dnaContactedCount}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-confirmed">
                      <div className="metric-icon-box" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                        <MapPin size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Kit Collected & Paid</div>
                        <div className="metric-number">{dnaConfirmedCount}</div>
                      </div>
                    </div>

                    <div className="metric-card" style={{ borderLeft: '4px solid #8b5cf6' }}>
                      <div className="metric-icon-box" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6' }}>
                        <CheckCircle size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Consultation Completed</div>
                        <div className="metric-number">{dnaCompletedCount}</div>
                      </div>
                    </div>
                  </div>

                  {/* Filters and Search Bar for DNA Orders */}
                  <div className="filter-toolbar">
                    <div className="search-box">
                      <Search size={18} className="search-icon" />
                      <input
                        type="text"
                        placeholder="Search by client name, phone, enquiry ref (e.g. MUHDO-)..."
                        value={dnaSearchQuery}
                        onChange={(e) => setDnaSearchQuery(e.target.value)}
                        className="search-input"
                      />
                      {dnaSearchQuery && (
                        <button
                          className="search-clear-btn"
                          onClick={() => setDnaSearchQuery('')}
                          title="Clear search"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>

                    <div className="status-filter-pills">
                      {[
                        { id: 'all', label: 'All Enquiries' },
                        { id: 'pending', label: 'Pending Collection' },
                        { id: 'contacted', label: 'Contacted' },
                        { id: 'confirmed', label: 'Kit Collected & Paid' },
                        { id: 'completed', label: 'Completed' },
                      ].map((st) => (
                        <button
                          key={st.id}
                          className={`filter-pill ${dnaStatusFilter === st.id ? 'active' : ''}`}
                          onClick={() => setDnaStatusFilter(st.id)}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* List of DNA Kit Requests */}
                  {isLoading ? (
                    <div className="dashboard-loading">
                      <RefreshCw size={36} className="animate-spin" color="#DEC89A" />
                      <p>Loading DNA kit bookings...</p>
                    </div>
                  ) : filteredDnaBookings.length === 0 ? (
                    <div className="dashboard-empty-state">
                      <Dna size={54} color="#64748b" />
                      <h3>No DNA kit enquiries found</h3>
                      <p>
                        {dnaSearchQuery || dnaStatusFilter !== 'all'
                          ? 'No DNA kit enquiries matched your search filters. Try resetting the filters.'
                          : 'No DNA kit enquiries have been submitted yet. They will appear here immediately once a client submits a MUHDO DNA kit enquiry on the website.'}
                      </p>
                      {(dnaSearchQuery || dnaStatusFilter !== 'all') && (
                        <button
                          onClick={() => {
                            setDnaSearchQuery('');
                            setDnaStatusFilter('all');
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
                      {filteredDnaBookings.map((app) => {
                        const details = parseDnaOrder(app);
                        const cleanPhone = (app.phone || '').replace(/[^\d]/g, '');
                        const waText = `Hi ${app.fullName || ''}, this is Shivangi Hun's team regarding your MUHDO DNA Kit Enquiry (${details.orderRef}). Your kit is reserved for collection and payment at the Centre for Sports Science (CSS), Gate No. 8, Sree Kanteerava Stadium.`;
                        const waUrl = cleanPhone
                          ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`
                          : null;
                        const mailtoUrl = `mailto:${app.email}?subject=MUHDO%20DNA%20Kit%20Enquiry%20${encodeURIComponent(details.orderRef)}&body=Dear%20${encodeURIComponent(app.fullName || 'Athlete')},%0A%0AWe%20have%20received%20your%20MUHDO%20DNA%20Kit%20enquiry%20(${encodeURIComponent(details.orderRef)}).`;
                        const status = app.status || 'pending';

                        return (
                          <div key={app._id} className={`enquiry-card status-border-${status} dna-order-card`}>
                            {/* Card Header: Client Identity, Order Ref & Status Controls */}
                            <div className="enquiry-card-header">
                              <div className="client-identity">
                                <div className="client-avatar dna-avatar">
                                  <Dna size={18} />
                                </div>
                                <div>
                                  <div className="dna-title-row">
                                    <h3 className="client-name">{app.fullName}</h3>
                                    <div className="dna-order-ref-pill">
                                      <Package size={13} />
                                      <span>{details.orderRef}</span>
                                      <button
                                        type="button"
                                        className="dna-copy-ref-btn"
                                        onClick={() => handleCopy(details.orderRef, app._id, 'ref')}
                                        title="Copy Enquiry Reference"
                                      >
                                        {copiedRefId === app._id ? <Check size={12} color="#4ade80" /> : <Copy size={12} />}
                                      </button>
                                    </div>
                                  </div>
                                  <div className="enquiry-timestamp">
                                    Enquiry received on {formatTimestamp(app.createdAt)}
                                  </div>
                                </div>
                              </div>

                              <div className="card-header-right">
                                <div className="status-selector-wrap">
                                  <select
                                    value={status}
                                    onChange={(e) => handleStatusChange(app._id, e.target.value)}
                                    className={`status-badge-select status-${status}`}
                                  >
                                    <option value="pending">🟡 Pending Collection & Payment</option>
                                    <option value="contacted">🔵 Contacted / Scheduled</option>
                                    <option value="confirmed">🟢 Kit Collected & Paid at Centre</option>
                                    <option value="completed">🟣 Consultation Completed</option>
                                    <option value="cancelled">⚪ Cancelled</option>
                                  </select>
                                </div>

                                <button
                                  onClick={() => handleDeleteAppointment(app._id, `${app.fullName} (Enquiry ${details.orderRef})`)}
                                  className="delete-card-btn"
                                  title="Delete DNA enquiry from database"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>

                            {/* Card Details Grid */}
                            <div className="enquiry-details-grid">
                              {/* Contact Information */}
                              <div className="detail-item">
                                <span className="detail-label">Contact Details</span>
                                <div className="contact-actions-row">
                                  <a href={mailtoUrl} className="contact-pill contact-email" title="Send Email">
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
                                      title="Chat on WhatsApp"
                                    >
                                      <MessageCircle size={14} />
                                      <span>WhatsApp Client Update</span>
                                    </a>
                                  )}
                                </div>
                              </div>

                              {/* Profile & Focus Areas */}
                              <div className="detail-item">
                                <span className="detail-label">Athlete Profile & Focus</span>
                                <div className="chips-row">
                                  <span className="info-chip program-chip">
                                    <Zap size={14} color="#DEC89A" />
                                    <span>{details.profileFocus || 'General Fitness'}</span>
                                  </span>
                                  {details.preferredSlot && (
                                    <span className="info-chip" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#2563eb', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                                      <Calendar size={14} />
                                      <span>Slot: {details.preferredSlot}</span>
                                    </span>
                                  )}
                                </div>
                                {details.focusAreas && details.focusAreas.length > 0 && (
                                  <div className="dna-focus-tags-wrap" style={{ marginTop: '8px' }}>
                                    {details.focusAreas.map((area, idx) => (
                                      <span key={idx} className="dna-focus-tag">
                                        {area}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Kit Collection & Payment Venue */}
                              <div className="detail-item detail-notes-full">
                                <div className="dna-shipping-header">
                                  <span className="detail-label">Kit Collection & Payment Venue</span>
                                  <span className="dna-collection-centre-chip" style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '999px', background: 'rgba(42, 126, 75, 0.15)', color: '#2A7E4B', fontWeight: 600 }}>
                                    In-Person at Centre
                                  </span>
                                </div>
                                <div className="dna-shipping-box">
                                  <MapPin size={18} className="dna-pin-icon" />
                                  <div className="dna-shipping-address-text">
                                    <strong>Centre for Sports Science (CSS)</strong> — Gate No. 8, Sree Kanteerava Stadium, Kasturba Road, Sampangi Rama Nagar, Bengaluru, Karnataka 560001
                                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
                                      ℹ️ Kit is collected and paid for in person at the centre desk.
                                    </div>
                                  </div>
                                </div>
                                {details.shippingAddress && (
                                  <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#94a3b8' }}>
                                    Legacy address recorded earlier: {details.shippingAddress}
                                  </div>
                                )}
                              </div>

                              {/* Client Notes if any */}
                              {details.clientNotes && (
                                <div className="detail-item detail-notes-full">
                                  <span className="detail-label">Client Notes & Requirements</span>
                                  <div className="notes-box">
                                    "{details.clientNotes}"
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
              {activeTab === 'stories' && (
                <div className="dash-stories-view">
                  {/* Header Banner */}
                  <div className="dashboard-banner">
                    <div>
                      <h1 className="dashboard-title">My Stories & Athlete Case Studies</h1>
                      <p className="dashboard-subtitle">
                        Create, update and publish athlete stories and clinical insights to the "My Stories" section on your website.
                      </p>
                    </div>

                    <div className="stories-dash-actions">
                      <button
                        onClick={handleOpenNewStory}
                        className="dash-btn-primary"
                      >
                        <Plus size={18} />
                        <span>Write New Story</span>
                      </button>

                      <button
                        onClick={onExit}
                        className="dash-btn dash-btn-secondary"
                        title="View My Stories on website"
                      >
                        <Globe size={16} />
                        <span>View On Site</span>
                      </button>
                    </div>
                  </div>

                  {/* Stories KPI Metrics */}
                  <div className="metrics-grid">
                    <div className="metric-card metric-card-total">
                      <div className="metric-icon-box">
                        <BookOpen size={22} color="#DEC89A" />
                      </div>
                      <div>
                        <div className="metric-label">Total Stories</div>
                        <div className="metric-number">{storiesList.length}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-confirmed">
                      <div className="metric-icon-box" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                        <CheckCircle size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Published on Site</div>
                        <div className="metric-number">{storiesList.filter((s) => s.published !== false).length}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-pending">
                      <div className="metric-icon-box">
                        <Clock size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Saved Drafts</div>
                        <div className="metric-number">{storiesList.filter((s) => s.published === false).length}</div>
                      </div>
                    </div>
                  </div>

                  {/* Filter and Search Bar for Stories */}
                  <div className="filter-toolbar">
                    <div className="search-box">
                      <Search size={18} className="search-icon" />
                      <input
                        type="text"
                        placeholder="Search stories by title, content, or category..."
                        value={storySearchQuery}
                        onChange={(e) => setStorySearchQuery(e.target.value)}
                        className="search-input"
                      />
                      {storySearchQuery && (
                        <button
                          className="search-clear-btn"
                          onClick={() => setStorySearchQuery('')}
                          title="Clear search"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>

                    <div className="status-filter-pills">
                      {storyCategories.map((cat) => (
                        <button
                          key={cat}
                          className={`filter-pill ${storyCategoryFilter === cat ? 'active' : ''}`}
                          onClick={() => setStoryCategoryFilter(cat)}
                        >
                          {cat === 'all' ? 'All Categories' : cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stories Grid */}
                  {filteredStoriesList.length === 0 ? (
                    <div className="empty-state-box" style={{ marginTop: '30px' }}>
                      <BookOpen size={48} color="#DEC89A" />
                      <h3 className="empty-state-title">No Stories Found</h3>
                      <p className="empty-state-desc">
                        {storySearchQuery ? 'No stories match your search query.' : 'Click "Write New Story" to publish your first athlete case study or article.'}
                      </p>
                      <button onClick={handleOpenNewStory} className="dash-btn-primary" style={{ marginTop: '16px' }}>
                        <Plus size={16} />
                        <span>Create First Story</span>
                      </button>
                    </div>
                  ) : (
                    <div className="dash-stories-grid">
                      {filteredStoriesList.map((story) => (
                        <div key={story.id} className="dash-story-card">
                          <div className="dash-story-card-thumb">
                            {story.images?.[0] || story.imageUrl ? (
                              <img src={story.images?.[0] || story.imageUrl} alt={story.title} />
                            ) : (
                              <div className="dash-story-card-thumb-placeholder">
                                <BookOpen size={36} />
                              </div>
                            )}
                            {(story.images?.length > 1) && (
                              <span className="dash-story-photo-pill">
                                <Images size={11} />
                                <span>{story.images.length} photos</span>
                              </span>
                            )}
                            <span className={`dash-story-status-badge ${story.published !== false ? 'published' : 'draft'}`}>
                              {story.published !== false ? '● Published' : '○ Draft'}
                            </span>
                          </div>

                          <div className="dash-story-card-body">
                            <div className="dash-story-meta-row">
                              <span className="dash-story-cat-badge">{story.category || 'General'}</span>
                              <span>{story.date || 'Recent'}</span>
                            </div>

                            <h3 className="dash-story-title">{story.title}</h3>
                            <p className="dash-story-excerpt">{story.excerpt || story.content?.slice(0, 120) + '...'}</p>

                            <div className="dash-story-actions-row">
                              <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                  onClick={() => handleOpenEditStory(story)}
                                  className="dash-story-btn"
                                  title="Edit story content & image"
                                >
                                  <Edit3 size={14} />
                                  <span>Edit</span>
                                </button>

                                <button
                                  onClick={() => handleToggleStoryPublish(story.id)}
                                  className="dash-story-btn"
                                  title={story.published !== false ? 'Unpublish (move to drafts)' : 'Publish to live website'}
                                >
                                  {story.published !== false ? <EyeOff size={14} /> : <Eye size={14} />}
                                  <span>{story.published !== false ? 'Draft' : 'Publish'}</span>
                                </button>
                              </div>

                              <button
                                onClick={() => handleDeleteStory(story.id, story.title)}
                                className="dash-story-btn dash-story-btn-delete"
                                title="Delete this story"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Packages & Programs View */}
              {activeTab === 'programs' && (
                <div className="dash-programs-view">
                  {/* Header & Actions Banner */}
                  <div className="dashboard-banner">
                    <div>
                      <h1 className="dashboard-title">Packages & Consultation Programs</h1>
                      <p className="dashboard-subtitle">
                        Add, edit, or remove nutrition packages, pricing tiers and session perks displayed in the Programs section on the live website.
                      </p>
                    </div>

                    <div className="stories-dash-actions">
                      <button onClick={handleOpenNewProgram} className="dash-btn-primary">
                        <Plus size={16} />
                        <span>Add New Package</span>
                      </button>
                      <button
                        onClick={handleResetDefaultPrograms}
                        className="dash-btn"
                        style={{ background: '#FAF8F5', color: '#16462E', borderColor: 'rgba(22, 70, 46, 0.2)' }}
                        title="Reset to default 3 sports nutrition programs"
                      >
                        <RotateCcw size={15} />
                        <span>Reset Defaults</span>
                      </button>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="metrics-grid">
                    <div className="metric-card metric-card-total">
                      <div className="metric-icon-box">
                        <Package size={22} color="#DEC89A" />
                      </div>
                      <div>
                        <div className="metric-label">Total Packages</div>
                        <div className="metric-number">{programsList.length}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-confirmed">
                      <div className="metric-icon-box" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                        <CheckCircle size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Live on Website</div>
                        <div className="metric-number">{programsList.filter((p) => p.published !== false).length}</div>
                      </div>
                    </div>

                    <div className="metric-card metric-card-pending">
                      <div className="metric-icon-box" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
                        <Star size={22} />
                      </div>
                      <div>
                        <div className="metric-label">Featured Lead Tier</div>
                        <div className="metric-number" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '4px' }}>
                          {programsList.find((p) => p.featured)?.title ? 'Active' : 'None'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Filter toolbar */}
                  <div className="filter-toolbar">
                    <div className="search-box">
                      <Search size={18} className="search-icon" />
                      <input
                        type="text"
                        placeholder="Search packages by title, price, or target athlete..."
                        value={programSearchQuery}
                        onChange={(e) => setProgramSearchQuery(e.target.value)}
                        className="search-input"
                      />
                      {programSearchQuery && (
                        <button
                          className="search-clear-btn"
                          onClick={() => setProgramSearchQuery('')}
                          title="Clear search"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Programs List / Grid */}
                  {filteredProgramsList.length === 0 ? (
                    <div className="empty-state-box" style={{ marginTop: '30px' }}>
                      <Package size={48} color="#DEC89A" />
                      <h3 className="empty-state-title">No Packages Found</h3>
                      <p className="empty-state-desc">
                        {programSearchQuery ? 'No packages match your search query.' : 'Click "Add New Package" to create your first consultation tier.'}
                      </p>
                      <button onClick={handleOpenNewProgram} className="dash-btn-primary" style={{ marginTop: '16px' }}>
                        <Plus size={16} />
                        <span>Create First Package</span>
                      </button>
                    </div>
                  ) : (
                    <div className="dash-programs-grid">
                      {filteredProgramsList.map((program) => (
                        <div
                          key={program.id}
                          className={`dash-program-card ${program.featured ? 'is-featured' : ''}`}
                        >
                          <div className="dash-program-card-header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                              {program.badge && (
                                <span className="dash-program-badge">
                                  {program.badge}
                                </span>
                              )}
                              {program.featured && (
                                <span className="dash-program-lead-badge">
                                  <Star size={12} fill="#FAD02C" />
                                  <span>Featured Lead</span>
                                </span>
                              )}
                            </div>
                            <span className={`dash-story-status-badge ${program.published !== false ? 'published' : 'draft'}`}>
                              {program.published !== false ? '● Live on Site' : '○ Draft Hidden'}
                            </span>
                          </div>

                          <div className="dash-program-card-body">
                            <h3 className="dash-program-title">{program.title}</h3>
                            {program.price && String(program.price).trim().toLowerCase() !== 'null' ? (
                              <div className="dash-program-price-row">
                                <span className="dash-program-price">{program.price}</span>
                                {program.period && <span className="dash-program-period">{program.period}</span>}
                              </div>
                            ) : (
                              <div className="dash-program-price-row" style={{ fontStyle: 'italic', color: '#72847A', fontSize: '0.85rem' }}>
                                <span>No price (hidden on website)</span>
                              </div>
                            )}
                            {program.subtitle && (
                              <div className="dash-program-subtitle">{program.subtitle}</div>
                            )}
                            <p className="dash-program-desc">{program.description}</p>

                            <div className="dash-program-inclusions-box">
                              <strong>Inclusions ({program.features?.length || 0}):</strong>
                              <ul className="dash-program-features-list">
                                {(program.features || []).slice(0, 3).map((feat, fIdx) => (
                                  <li key={fIdx}>{feat}</li>
                                ))}
                                {(program.features || []).length > 3 && (
                                  <li style={{ color: 'var(--color-leaf)', fontStyle: 'italic', listStyle: 'none' }}>
                                    + {(program.features || []).length - 3} more items included
                                  </li>
                                )}
                              </ul>
                            </div>

                            {program.idealFor && (
                              <div className="dash-program-ideal">
                                <strong>Ideal for:</strong> {program.idealFor}
                              </div>
                            )}

                            <div className="dash-program-actions-row">
                              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button
                                  onClick={() => handleOpenEditProgram(program)}
                                  className="dash-story-btn"
                                  title="Edit package content and pricing"
                                >
                                  <Edit3 size={14} />
                                  <span>Edit</span>
                                </button>

                                <button
                                  onClick={() => handleToggleProgramPublish(program.id)}
                                  className="dash-story-btn"
                                  title={program.published !== false ? 'Hide package from website' : 'Publish package to live site'}
                                >
                                  {program.published !== false ? <EyeOff size={14} /> : <Eye size={14} />}
                                  <span>{program.published !== false ? 'Hide' : 'Show'}</span>
                                </button>

                                <button
                                  onClick={() => handleToggleProgramFeatured(program.id)}
                                  className="dash-story-btn"
                                  title="Toggle featured dark green luxury highlight"
                                  style={program.featured ? { color: '#B45309', borderColor: 'rgba(245, 158, 11, 0.4)', background: '#FEF3C7' } : {}}
                                >
                                  <Star size={14} fill={program.featured ? '#F59E0B' : 'none'} />
                                  <span>{program.featured ? 'Featured' : 'Feature'}</span>
                                </button>
                              </div>

                              <button
                                onClick={() => handleDeleteProgram(program.id, program.title)}
                                className="dash-story-btn dash-story-btn-delete"
                                title="Delete this package"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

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
