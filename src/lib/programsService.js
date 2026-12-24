import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEY = 'shivangi_programs_packages';

// Default 3 sports & clinical nutrition programs matching central database
export const DEFAULT_PROGRAMS = [
  {
    id: 'elite-athlete',
    title: 'Elite Athlete: Performance & Recovery',
    badge: 'SPECIALIZED FOR ATHLETES',
    featured: true,
    price: '₹4,999',
    period: '/ month',
    subtitle: 'Custom Monthly Coaching (1 month · 4 sessions · 30 min each)',
    description: 'A sports nutrition program for competitive athletes who want to perform at their peak and recover faster. Your fueling, hydration and recovery are planned around your training load and competition calendar.',
    features: [
      '4 one-on-one sessions (30 minutes each) over the month',
      'Performance nutrition plan matched to your training phase',
      'Recovery nutrition protocol for post-training and post-competition',
      'Competition-day timing (pre-event, during-event and recovery fuel)',
      'Hydration and sweat-loss guidance',
      'Supplement review and safe-use guidance',
      'Body composition check-ins',
      'Chat support between sessions'
    ],
    idealFor: 'State and national-level athletes, sprinters, endurance runners, swimmers and team-sport players training at a competitive level.',
    cta: 'Select Elite Program',
    published: true,
    createdAt: '2026-10-29T10:00:00.000Z'
  },
  {
    id: 'young-athlete',
    title: 'Young Athlete Program',
    badge: 'AGES 5–15',
    featured: false,
    price: null,
    period: '/ month',
    subtitle: 'Performance + Habit Building (1 month · 4 sessions · 30 min each)',
    description: 'Young athletes need nutrition that supports growth, energy and sport, without restriction or fad diets. This program builds lasting healthy eating habits while fueling training and school life.',
    features: [
      '4 sessions (30 minutes each) with the athlete and parents',
      'Age-appropriate fueling plan for training, school and match days',
      'Healthy habit building: meals, snacks, hydration and sleep routines',
      'Simple, kid-friendly meal ideas using home-cooked foods',
      'Guidance for parents on tiffin boxes, tournament days and travel',
      'Growth and energy tracking',
      'Chat support for parents between sessions'
    ],
    idealFor: 'School-going athletes (5–15 years) in academies, school teams, or district and state-level training and parents who want to build the right food habits early.',
    cta: 'Select Young Athlete Program',
    published: true,
    createdAt: '2026-10-29T10:00:00.000Z'
  },
  {
    id: 'weight-management',
    title: 'Weight Management & Body Composition',
    badge: 'MOST POPULAR',
    featured: false,
    price: null,
    period: '/ month',
    subtitle: 'Sustainable Fat Loss & Muscle Tone (1 month · 2 sessions · 30 min each)',
    description: 'A practical, no-crash-diet program to help you lose fat, build lean muscle and improve body composition using the food you already eat. Sessions are spaced every 14 days so you have time to apply the plan and see progress.',
    features: [
      '2 one-on-one sessions (30 minutes each), once every 14 days',
      'Personalised calorie and macro targets',
      'Meal plan built around local, home-cooked food',
      'Guidance on hunger, cravings and eating out',
      'Progress review and plan adjustment at the second session',
      'Simple habit goals to follow between sessions'
    ],
    idealFor: 'Busy professionals, students and anyone who wants steady fat loss or muscle gain without extreme diets.',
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
 * Format database row into frontend Program object
 */
export function formatProgramRow(row) {
  return {
    id: row.id,
    title: row.title || '',
    badge: row.badge || '',
    featured: Boolean(row.featured),
    price: normalizePrice(row.price),
    period: row.period ? String(row.period).trim() : '',
    subtitle: row.subtitle ? String(row.subtitle).trim() : '',
    description: row.description ? String(row.description).trim() : '',
    features: Array.isArray(row.features) ? row.features : [],
    idealFor: row.ideal_for ? String(row.ideal_for).trim() : (row.idealFor || ''),
    cta: row.cta ? String(row.cta).trim() : `Select ${row.title?.split(' ')[0] || 'Program'}`,
    published: row.published !== false,
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
    updatedAt: row.updated_at || row.updatedAt || new Date().toISOString()
  };
}

// Live programs supplied by the prerender build, which has no localStorage
let prerenderPrograms = null;

export function setPrerenderPrograms(list) {
  prerenderPrograms = list;
}

/**
 * Retrieve programs from localStorage with fallback to DEFAULT_PROGRAMS
 */
export function getStoredPrograms() {
  if (typeof window === 'undefined') return prerenderPrograms || DEFAULT_PROGRAMS;

  try {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (!raw) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRAMS));
      }
      return DEFAULT_PROGRAMS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRAMS));
      }
      return DEFAULT_PROGRAMS;
    }
    return parsed.map((p) => formatProgramRow(p));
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
        idealFor: String(p.idealFor || p.ideal_for || '').trim(),
        cta: String(p.cta || `Select ${p.title?.split(' ')[0] || 'Program'}`).trim(),
        published: p.published !== false,
        createdAt: p.createdAt || p.created_at || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    });

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      window.dispatchEvent(new CustomEvent('programs_updated', { detail: normalized }));
    }

    // Background sync to Supabase cloud
    syncProgramsWithSupabase(normalized).catch((err) => {
      console.warn('Background Supabase programs sync error:', err);
    });

    return true;
  } catch (err) {
    console.error('Error saving programs to storage:', err);
    return false;
  }
}

/**
 * Fetch latest programs centrally from Supabase table.
 * Caches in localStorage and dispatches 'programs_updated' so all components update.
 */
export async function fetchProgramsFromSupabase() {
  if (!isSupabaseConfigured() || !supabase) {
    return getStoredPrograms();
  }

  try {
    const { data, error } = await supabase
      .from('programs')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.warn('Error fetching programs from Supabase:', error.message);
      return getStoredPrograms();
    }

    if (data && Array.isArray(data) && data.length > 0) {
      const mapped = data.map(formatProgramRow);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
        window.dispatchEvent(new CustomEvent('programs_updated', { detail: mapped }));
      }
      return mapped;
    } else {
      // If table is empty on fresh setup, populate with default programs
      const defaults = getStoredPrograms();
      await syncProgramsWithSupabase(defaults);
      return defaults;
    }
  } catch (err) {
    console.warn('Supabase fetchPrograms error:', err.message);
    return getStoredPrograms();
  }
}

/**
 * Save / Upsert a single program directly to Supabase cloud table
 */
export async function saveProgramToSupabase(program) {
  if (!isSupabaseConfigured() || !supabase) return program;

  const row = {
    id: program.id || `program-${Date.now()}`,
    title: String(program.title || '').trim(),
    badge: String(program.badge || '').trim(),
    featured: Boolean(program.featured),
    price: normalizePrice(program.price),
    period: String(program.period || '').trim(),
    subtitle: String(program.subtitle || '').trim(),
    description: String(program.description || '').trim(),
    features: Array.isArray(program.features) ? program.features : [],
    ideal_for: String(program.idealFor || program.ideal_for || '').trim(),
    cta: String(program.cta || '').trim(),
    published: program.published !== false,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('programs')
    .upsert(row, { onConflict: 'id' })
    .select()
    .single();

  if (error) {
    console.error('Error saving program to Supabase:', error);
    throw error;
  }

  return formatProgramRow(data || row);
}

/**
 * Delete a program row centrally from Supabase table
 */
export async function deleteProgramFromSupabase(programId) {
  if (!isSupabaseConfigured() || !supabase) return true;

  const { error } = await supabase
    .from('programs')
    .delete()
    .eq('id', programId);

  if (error) {
    console.error('Error deleting program from Supabase:', error);
    throw error;
  }

  return true;
}

/**
 * Update published status of a program in Supabase
 */
export async function toggleProgramPublishInSupabase(programId, published) {
  if (!isSupabaseConfigured() || !supabase) return true;

  const { error } = await supabase
    .from('programs')
    .update({ published, updated_at: new Date().toISOString() })
    .eq('id', programId);

  if (error) {
    console.error('Error updating program publish state in Supabase:', error);
    throw error;
  }

  return true;
}

/**
 * Update featured status of a program in Supabase
 */
export async function toggleProgramFeaturedInSupabase(programId, featured) {
  if (!isSupabaseConfigured() || !supabase) return true;

  const { error } = await supabase
    .from('programs')
    .update({ featured, updated_at: new Date().toISOString() })
    .eq('id', programId);

  if (error) {
    console.error('Error updating program featured state in Supabase:', error);
    throw error;
  }

  return true;
}

/**
 * Sync programs list with Supabase table
 */
export async function syncProgramsWithSupabase(programsToSave = null) {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    if (programsToSave && Array.isArray(programsToSave) && programsToSave.length > 0) {
      const rows = programsToSave.map(p => ({
        id: p.id,
        title: p.title,
        badge: p.badge,
        featured: Boolean(p.featured),
        price: normalizePrice(p.price),
        period: p.period,
        subtitle: p.subtitle,
        description: p.description,
        features: p.features,
        ideal_for: p.idealFor || p.ideal_for,
        cta: p.cta,
        published: p.published !== false,
        updated_at: new Date().toISOString()
      }));
      const { error } = await supabase.from('programs').upsert(rows, { onConflict: 'id' });
      if (error) {
        console.warn('Error upserting programs to Supabase:', error.message);
      }
      return programsToSave;
    }

    return await fetchProgramsFromSupabase();
  } catch (err) {
    console.warn('Supabase programs sync skipped:', err.message);
    return null;
  }
}

/**
 * Reset programs to system defaults
 */
export async function resetToDefaultPrograms() {
  saveStoredPrograms(DEFAULT_PROGRAMS);
  if (isSupabaseConfigured() && supabase) {
    try {
      await syncProgramsWithSupabase(DEFAULT_PROGRAMS);
    } catch (err) {
      console.warn('Error resetting programs in Supabase:', err);
    }
  }
  return DEFAULT_PROGRAMS;
}
