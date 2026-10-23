import dns from 'node:dns';
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

// Fix for Windows / Node SRV query ECONNREFUSED issues when querying MongoDB Atlas
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (e) {
  // safe fallback
}

let client = null;
let isConnected = false;

const DEFAULT_MONGODB_URI = 'mongodb+srv://benzprem165_db_user:FIYFLQQ1QuUbjc2Y@cluster0.w9bypnp.mongodb.net/?retryWrites=true&w=majority';

function getMongoUri() {
  const uri = process.env.MONGODB_URI;
  if (uri && !uri.includes('<db_username>') && !uri.includes('<db_password>')) {
    return uri;
  }
  return DEFAULT_MONGODB_URI;
}

function createClient() {
  const uri = getMongoUri();
  return new MongoClient(uri, {
    connectTimeoutMS: 15000,
    serverSelectionTimeoutMS: 15000,
  });
}

export async function connectToMongoDB(forceReconnect = false) {
  const uri = getMongoUri();

  // If already connected and not forcing reconnect, ping to test
  if (client && isConnected && !forceReconnect) {
    try {
      await client.db('admin').command({ ping: 1 });
      return client;
    } catch (e) {
      // Dead socket/closed topology, will recreate below
      isConnected = false;
    }
  }

  // Close old client if any
  if (client) {
    try {
      await client.close();
    } catch (e) {}
    client = null;
    isConnected = false;
  }

  try {
    client = createClient();
    if (!client) {
      throw new Error('Could not create MongoClient: check MONGODB_URI');
    }
    await client.connect();
    await client.db('admin').command({ ping: 1 });
    isConnected = true;
    console.log('\n🍃 You successfully connected to MongoDB!');
    console.log('🚀 Cluster: cluster0.w9bypnp.mongodb.net');
    console.log('📂 Database: shiv');
    console.log('📋 Collection: appointment\n');
    return client;
  } catch (err) {
    isConnected = false;
    client = null;
    console.error('❌ MongoDB connection error:', err.message);
    throw err;
  }
}

export async function getDB(dbName = process.env.MONGODB_DB_NAME || 'shiv') {
  if (!client || !isConnected) {
    await connectToMongoDB(true);
  } else {
    try {
      await client.db('admin').command({ ping: 1 });
    } catch (e) {
      console.warn('MongoDB connection lost or topology closed, reconnecting...');
      await connectToMongoDB(true);
    }
  }
  return client.db(dbName);
}

export async function disconnectFromMongoDB() {
  if (client) {
    try {
      await client.close();
    } catch (e) {}
    client = null;
    isConnected = false;
    console.log('MongoDB connection closed.');
  }
}

export function isDBConnected() {
  return isConnected;
}

export { client };
export default connectToMongoDB;
