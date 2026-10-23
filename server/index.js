import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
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
app.get('/api/health', (req, res) => {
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

app.post(['/api/appointments', '/api/bookings'], async (req, res) => {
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

    const db = getDB();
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
    return res.status(500).json({
      error: 'Failed to save appointment in database',
      details: error.message,
    });
  }
});

// GET /api/appointments - Retrieve all appointments (sorted by newest first)
app.get(['/api/appointments', '/api/bookings'], async (req, res) => {
  try {
    const db = getDB();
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
    return res.status(500).json({
      error: 'Failed to retrieve appointments from database',
      details: error.message,
    });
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

app.listen(PORT, () => {
  console.log(`\n🚀 [Server Ready]: Backend listening on http://localhost:${PORT}`);
  console.log(`📡 [Health Check]: http://localhost:${PORT}/api/health\n`);
});

export { app, client, getDB };
export default app;
