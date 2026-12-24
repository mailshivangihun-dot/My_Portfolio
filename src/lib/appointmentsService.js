import { supabase, isSupabaseConfigured } from './supabase';

// Used only when Supabase is not configured. The older 'shivangi_appointments'
// key holds enquiries, so booked appointments need their own.
const LOCAL_KEY = 'shivangi_booked_appointments';

const readLocal = () => JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
const writeLocal = (list) => localStorage.setItem(LOCAL_KEY, JSON.stringify(list));

/** Load every booked appointment, earliest first. */
export async function fetchAppointments() {
  if (!isSupabaseConfigured() || !supabase) return readLocal();

  const { data, error } = await supabase
    .from('appointments')
    .select('*, client:clients(enquiry_id)')
    .order('appointment_date', { ascending: true })
    .order('appointment_time', { ascending: true });
  if (error) throw error;

  return (data || []).map((row) => ({
    _id: row.id,
    clientId: row.client_id,
    enquiryId: row.client?.enquiry_id || null,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    program: row.program,
    dietPreference: row.diet_preference,
    date: row.appointment_date,
    time: row.appointment_time.slice(0, 5), // Postgres returns HH:MM:SS
    notes: row.notes,
    status: row.status,
    whatsappSent: row.whatsapp_sent,
    createdAt: row.created_at,
  }));
}

/** Book a new appointment for a roster client and return its id. */
export async function createAppointment(client, { date, time, notes, whatsappSent = false }) {
  if (!isSupabaseConfigured() || !supabase) {
    const id = `appt_${Date.now()}`;
    writeLocal([
      ...readLocal(),
      {
        _id: id,
        clientId: client.clientId,
        enquiryId: client.enquiryId,
        fullName: client.fullName,
        email: client.email,
        phone: client.phone,
        program: client.program,
        dietPreference: client.dietPreference,
        date,
        time,
        notes,
        status: 'confirmed',
        whatsappSent,
        createdAt: new Date().toISOString(),
      },
    ]);
    return id;
  }

  const { data, error } = await supabase
    .from('appointments')
    .insert({
      client_id: client.clientId,
      full_name: client.fullName,
      email: client.email,
      phone: client.phone,
      program: client.program,
      diet_preference: client.dietPreference,
      appointment_date: date,
      appointment_time: time,
      notes,
      whatsapp_sent: whatsappSent,
    })
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
}

/** Update an appointment. Fields left out of `changes` keep their value. */
export async function updateAppointment(id, { date, time, status, notes, whatsappSent }) {
  if (!isSupabaseConfigured() || !supabase) {
    const changes = Object.fromEntries(
      Object.entries({ date, time, status, notes, whatsappSent }).filter(
        ([, value]) => value !== undefined
      )
    );
    writeLocal(readLocal().map((appt) => (appt._id === id ? { ...appt, ...changes } : appt)));
    return;
  }

  // Undefined values are dropped when the request is serialised
  const { error } = await supabase
    .from('appointments')
    .update({
      appointment_date: date,
      appointment_time: time,
      status,
      notes,
      whatsapp_sent: whatsappSent,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('id')
    .single();
  if (error) throw error;
}

/** The next appointment from today onwards that is still going ahead. */
export function findUpcomingAppointment(appointments, matches) {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  return appointments
    .filter(
      (appt) =>
        matches(appt) && appt.date >= today && !['cancelled', 'completed'].includes(appt.status)
    )
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0];
}
