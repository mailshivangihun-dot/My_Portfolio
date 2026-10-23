import dns from 'node:dns';
import { MongoClient, ServerApiVersion } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

// Fix for Windows / Node SRV query ECONNREFUSED issues when querying MongoDB Atlas
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (e) {
  // safe fallback
}

const uri = process.env.MONGODB_URI || "mongodb+srv://<db_username>:<db_password>@cluster0.w9bypnp.mongodb.net/?retryWrites=true&w=majority";

export const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  connectTimeoutMS: 10000,
  serverSelectionTimeoutMS: 10000,
});

let isConnected = false;

export async function connectToMongoDB() {
  if (uri.includes('<db_username>') || uri.includes('<db_password>')) {
    console.warn('\n⚠️ [MongoDB Warning]: MONGODB_URI contains placeholder credentials in .env file.');
    console.warn('👉 Replace <db_username> and <db_password> in your .env file with your actual database user credentials.\n');
    return null;
  }

  try {
    await client.connect();
    // Ping the deployment to confirm connection
    await client.db("admin").command({ ping: 1 });
    isConnected = true;
    console.log("\n🍃 You successfully connected to MongoDB!");
    console.log("🚀 Cluster: cluster0.w9bypnp.mongodb.net");
    console.log("📂 Database: shiv");
    console.log("📋 Collection: appointment\n");
    return client;
  } catch (err) {
    isConnected = false;
    console.error("❌ MongoDB connection error:", err.message);
    return null;
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  if (client) {
    await client.close();
    isConnected = false;
    console.log("MongoDB connection closed.");
  }
}

export function isDBConnected() {
  return isConnected;
}

export function getDB(dbName = process.env.MONGODB_DB_NAME || 'shiv') {
  return client.db(dbName);
}

export default connectToMongoDB;
