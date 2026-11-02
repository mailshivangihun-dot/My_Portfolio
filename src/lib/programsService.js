import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEY = 'shivangi_programs_packages';

// Default 3 sports & clinical nutrition programs
export const DEFAULT_PROGRAMS = [
  {
    id: 'elite-athlete',
    title: 'Elite Athlete: Performance & Recovery',
    badge: 'SPECIALIZED FOR ATHLETES',
    featured: true,
    price: '₹4,999',
    period: '/ month',
    subtitle: 'Custom Monthly Coaching (1 month · 4 sessions · 30 min each)',
    description: 'A sports nutrition program for competitive athletes who want to perform at their peak and recover faster. Your fueling, hydration, and recovery are planned around your training load and competition calendar.',
    features: [
      '4 one-on-one sessions (30 minutes each) over the month',
      'Performance nutrition plan matched to your training phase',
      'Recovery nutrition protocol for post-training and post-competition',
      'Competition-day timing (pre-event, during-event, and recovery fuel)',
      'Hydration and sweat-loss guidance',
      'Supplement review and safe-use guidance',
      'Body composition check-ins',
      'Chat support between sessions'
    ],
    idealFor: 'State and national-level athletes, sprinters, endurance runners, swimmers, and team-sport players training at a competitive level.',
    cta: 'Select Elite Program',
    published: true,
    createdAt: '2026-10-29T10:00:00.000Z'
  },
  {
    id: 'young-athlete',
    title: 'Young Athlete Program',
    badge: 'AGES 5–15',
    featured: false,
    price: '₹2,999',
    period: '/ month',
    subtitle: 'Performance + Habit Building (1 month · 4 sessions · 30 min each)',
    description: 'Young athletes need nutrition that supports growth, energy, and sport, without restriction or fad diets. This program builds lasting healthy eating habits while fueling training and school life.',
    features: [
      '4 sessions (30 minutes each) with the athlete and parents',
      'Age-appropriate fueling plan for training, school, and match days',
      'Healthy habit building: meals, snacks, hydration, and sleep routines',
      'Simple, kid-friendly meal ideas using home-cooked foods',
      'Guidance for parents on tiffin boxes, tournament days, and travel',
      'Growth and energy tracking',
      'Chat support for parents between sessions'
    ],
    idealFor: 'School-going athletes (5–15 years) in academies, school teams, or district and state-level training, and parents who want to build the right food habits early.',
    cta: 'Select Young Athlete Program',
    published: true,
    createdAt: '2026-10-29T10:00:00.000Z'
  },
  {
    id: 'weight-management',
    title: 'Weight Management & Body Composition',
    badge: 'MOST POPULAR',
    featured: false,
    price: '₹1,499',
    period: '/ month',
    subtitle: 'Sustainable Fat Loss & Muscle Tone (1 month · 2 sessions · 30 min each)',
    description: 'A practical, no-crash-diet program to help you lose fat, build lean muscle, and improve body composition using the food you already eat. Sessions are spaced every 14 days so you have time to apply the plan and see progress.',
    features: [
      '2 one-on-one sessions (30 minutes each), once every 14 days',
      'Personalised calorie and macro targets',
      'Meal plan built around local, home-cooked food',
      'Guidance on hunger, cravings, and eating out',
      'Progress review and plan adjustment at the second session',
      'Simple habit goals to follow between sessions'
    ],
    idealFor: 'Busy professionals, students, and anyone who wants steady fat loss or muscle gain without extreme diets.',
    cta: 'Select Weight Management Program',
    published: true,
    createdAt: '2026-10-29T10:00:00.000Z'
  }
];

/**
 * Normalize price: returns clean price string or null if empty, undefined, or 'null'
 */
export function normalizePrice(val) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim();
  if (!s || s.toLowerCase() === 'null') return null;
  return s;
}

/**
 * Retrieve programs from localStorage with fallback to DEFAULT_PROGRAMS
 */
export function getStoredPrograms() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRAMS));
      return DEFAULT_PROGRAMS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRAMS));
      return DEFAULT_PROGRAMS;
    }
    return parsed.map((p) => ({
      ...p,
      price: normalizePrice(p.price),
      period: p.period ? String(p.period).trim() : '',
      features: Array.isArray(p.features) ? p.features : [],
      published: p.published !== false,
      featured: Boolean(p.featured)
    }));
  } catch (err) {
    console.error('Error reading programs from storage:', err);
    return DEFAULT_PROGRAMS;
  }
}

/**
 * Save programs to localStorage and dispatch custom event for live reactive UI updates
 */
export function saveStoredPrograms(programs) {
  try {
    const normalized = (programs || []).map((p, idx) => {
      const cleanPrice = normalizePrice(p.price);
      return {
        id: p.id || `program-${Date.now()}-${idx}`,
        title: String(p.title || '').trim(),
        badge: String(p.badge || '').trim(),
        featured: Boolean(p.featured),
        price: cleanPrice,
        period: String(p.period || '').trim(),
        subtitle: String(p.subtitle || '').trim(),
        description: String(p.description || '').trim(),
        features: Array.isArray(p.features) 
          ? p.features.filter(f => typeof f === 'string' && f.trim().length > 0) 
          : [],
        idealFor: String(p.idealFor || '').trim(),
        cta: String(p.cta || `Select ${p.title?.split(' ')[0] || 'Program'}`).trim(),
        published: p.published !== false,
        updatedAt: new Date().toISOString()
      };
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('programs_updated', { detail: normalized }));
    }

    // Optional Supabase cloud synchronization
    syncProgramsWithSupabase(normalized);

    return true;
  } catch (err) {
    console.error('Error saving programs to storage:', err);
    return false;
  }
}

/**
 * Reset programs to system defaults
 */
export function resetToDefaultPrograms() {
  return saveStoredPrograms(DEFAULT_PROGRAMS);
}

/**
 * Sync programs with Supabase table if available
 */
export async function syncProgramsWithSupabase(programsToSave = null) {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    if (programsToSave) {
      // Upsert to Supabase if table 'programs' exists
      const rows = programsToSave.map(p => ({
        id: p.id,
        title: p.title,
        badge: p.badge,
        featured: p.featured,
        price: normalizePrice(p.price),
        period: p.period,
        subtitle: p.subtitle,
        description: p.description,
        features: p.features,
        ideal_for: p.idealFor,
        cta: p.cta,
        published: p.published,
        updated_at: new Date().toISOString()
      }));
      await supabase.from('programs').upsert(rows, { onConflict: 'id' });
    } else {
      const { data, error } = await supabase.from('programs').select('*').order('created_at', { ascending: true });
      if (!error && data && data.length > 0) {
        const mapped = data.map(row => ({
          id: row.id,
          title: row.title,
          badge: row.badge,
          featured: row.featured,
          price: normalizePrice(row.price),
          period: row.period,
          subtitle: row.subtitle,
          description: row.description,
          features: row.features || [],
          idealFor: row.ideal_for,
          cta: row.cta,
          published: row.published ?? true
        }));
        saveStoredPrograms(mapped);
        return mapped;
      }
    }
  } catch (err) {
    // Graceful fallback if Supabase table is not yet created
    console.warn('Supabase programs sync skipped:', err.message);
  }
  return null;
}
