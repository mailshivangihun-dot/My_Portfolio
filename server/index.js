import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ObjectId } from 'mongodb';
import { connectToMongoDB, disconnectFromMongoDB, isDBConnected, client, getDB } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB Cluster
connectToMongoDB();

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'API Server is running',
    database: {
      connected: isDBConnected(),
      cluster: 'cluster0.w9bypnp.mongodb.net',
    },
    docs: '/api/health',
  });
});

// Health check endpoint to inspect MongoDB connection state
app.get(['/api/health', '/health'], (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: {
      connected: isDBConnected(),
      cluster: 'cluster0.w9bypnp.mongodb.net',
    },
  });
});

// =====================================================================
// APPOINTMENTS ENDPOINT - Stores consultation enquiries in 'appointment' collection
// Database: 'shiv' | Collection: 'appointment'
// =====================================================================

app.post(['/api/appointments', '/appointments', '/api/bookings', '/bookings'], async (req, res) => {
  try {
    if (!isDBConnected()) {
      await connectToMongoDB();
    }

    const {
      fullName,
      email,
      phone,
      program,
      dietPreference,
      preferredDate,
      timeSlot,
      notes,
    } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ 
        error: 'Full name and email address are required' 
      });
    }

    const newAppointment = {
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : '',
      program: program || 'Elite Athlete High-Performance Fueling',
      dietPreference: dietPreference || 'Vegetarian / Eggetarian',
      preferredDate: preferredDate || null,
      timeSlot: timeSlot || 'Morning (09:00 AM - 12:00 PM)',
      notes: notes ? String(notes).trim() : '',
      status: 'pending',
      createdAt: new Date(),
    };

    const db = await getDB();
    const result = await db.collection('appointment').insertOne(newAppointment);

    console.log(`\n📅 [Appointment Saved in MongoDB]:`);
    console.log(`   Client: ${newAppointment.fullName} (${newAppointment.email})`);
    console.log(`   Program: ${newAppointment.program}`);
    console.log(`   Slot: ${newAppointment.timeSlot}`);
    console.log(`   Document ID: ${result.insertedId}\n`);

    return res.status(201).json({
      success: true,
      message: 'Consultation enquiry successfully stored in appointment collection',
      insertedId: result.insertedId,
      appointment: newAppointment,
    });
  } catch (error) {
    console.error('❌ Failed to store appointment in MongoDB:', error);
    let userMsg = error.message;
    if (error.message.includes('alert number 80') || error.message.includes('ECONNREFUSED')) {
      userMsg = 'MongoDB Atlas IP Whitelist Block: Your current IP is not whitelisted. Please add 0.0.0.0/0 in MongoDB Atlas -> Network Access.';
    }
    return res.status(500).json({
      error: userMsg,
      details: error.message,
    });
  }
});

// GET /api/appointments - Retrieve all appointments (sorted by newest first)
app.get(['/api/appointments', '/appointments', '/api/bookings', '/bookings'], async (req, res) => {
  try {
    const db = await getDB();
    const appointments = await db
      .collection('appointment')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return res.json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error('❌ Failed to fetch appointments:', error);
    let userMsg = error.message;
    if (error.message.includes('alert number 80') || error.message.includes('ECONNREFUSED')) {
      userMsg = 'MongoDB Atlas Network Access Block: Your IP address is not whitelisted. Please add 0.0.0.0/0 in MongoDB Atlas -> Network Access.';
    }
    return res.status(500).json({
      error: userMsg,
      details: error.message,
    });
  }
});

// POST /api/admin/verify-pin - Secure 6-digit PIN verification for nutritionist dashboard
app.post(['/api/admin/verify-pin', '/admin/verify-pin', '/api/verify-pin', '/verify-pin'], (req, res) => {
  const { pin } = req.body;
  const configuredPin = String(process.env.DASHBOARD_PIN || '123456').trim();

  if (!pin) {
    return res.status(400).json({ success: false, error: '6-digit PIN is required' });
  }

  if (String(pin).trim() === configuredPin) {
    return res.json({
      success: true,
      message: 'PIN verified successfully',
      token: Buffer.from(`shivangi_admin:${Date.now()}:${configuredPin}`).toString('base64'),
    });
  } else {
    return res.status(401).json({
      success: false,
      error: 'Incorrect 6-digit PIN. Please try again.',
    });
  }
});

// PATCH /api/appointments/:id/status - Update enquiry status (pending, contacted, confirmed, completed)
app.patch(['/api/appointments/:id/status', '/appointments/:id/status'], async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'contacted', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const db = await getDB();
    const result = await db.collection('appointment').updateOne(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    return res.json({
      success: true,
      message: 'Status updated successfully',
      id,
      status,
    });
  } catch (error) {
    console.error('❌ Error updating appointment status:', error);
    return res.status(500).json({ error: 'Failed to update status', details: error.message });
  }
});

// DELETE /api/appointments/:id - Delete enquiry from MongoDB
app.delete(['/api/appointments/:id', '/appointments/:id'], async (req, res) => {
  try {
    const { id } = req.params;
    const db = await getDB();
    const result = await db.collection('appointment').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    return res.json({
      success: true,
      message: 'Appointment deleted successfully',
      id,
    });
  } catch (error) {
    console.error('❌ Error deleting appointment:', error);
    return res.status(500).json({ error: 'Failed to delete appointment', details: error.message });
  }
});

// Global 404 handler for API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await disconnectFromMongoDB();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await disconnectFromMongoDB();
  process.exit(0);
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n🚀 [Server Ready]: Backend listening on http://localhost:${PORT}`);
    console.log(`📡 [Health Check]: http://localhost:${PORT}/api/health\n`);
  });
}

export { app, client, getDB };
export default app;
