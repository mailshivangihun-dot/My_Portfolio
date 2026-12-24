import { supabase } from './supabase';

/**
 * Save a website enquiry to the `enquiries` table and return its id.
 *
 * Visitors may add enquiries but not read them, so the row cannot be read back
 * after inserting. The id is generated here instead. Returns null when the
 * browser cannot generate one (non-HTTPS pages); the database then assigns it.
 */
export async function createEnquiry(enquiry) {
  const id = globalThis.crypto?.randomUUID?.() || null;

  const { error } = await supabase.from('enquiries').insert({
    ...(id && { id }),
    full_name: enquiry.fullName,
    email: enquiry.email,
    phone: enquiry.phone,
    program: enquiry.program,
    diet_preference: enquiry.dietPreference,
    preferred_date: enquiry.preferredDate,
    time_slot: null,
    notes: enquiry.notes,
    status: 'pending',
  });
  if (error) throw error;

  return id;
}
