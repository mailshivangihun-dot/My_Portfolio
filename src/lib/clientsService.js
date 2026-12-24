import { supabase, isSupabaseConfigured } from './supabase';

// PostgREST and Postgres codes for "this table does not exist"
const MISSING_TABLE_CODES = ['PGRST205', '42P01'];

/**
 * Load the active client roster from the `clients` table.
 *
 * Clients are added and deactivated by a database trigger when an enquiry's
 * status changes (see supabase_setup.sql). `enquiryId` is null once the
 * client's enquiry has been deleted.
 */
export async function fetchActiveClients() {
  if (!isSupabaseConfigured() || !supabase) return [];

  const { data, error } = await supabase
    .from('clients')
    .select('*, enquiry:enquiries(preferred_date)')
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error) {
    if (MISSING_TABLE_CODES.includes(error.code)) {
      throw new Error(
        'The clients table has not been created yet. Run supabase_setup.sql in the Supabase SQL Editor.'
      );
    }
    throw error;
  }

  return (data || []).map((row) => ({
    _id: row.id,
    clientId: row.id,
    enquiryId: row.enquiry_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    program: row.program,
    dietPreference: row.diet_preference,
    preferredDate: row.enquiry?.preferred_date,
    createdAt: row.created_at,
  }));
}

/** Take a client off the roster. Their record and appointments are kept. */
export async function removeClientFromRoster(clientId) {
  const { error } = await supabase
    .from('clients')
    .update({ status: 'inactive', updated_at: new Date().toISOString() })
    .eq('id', clientId)
    .select('id')
    .single();
  if (error) throw error;
}
