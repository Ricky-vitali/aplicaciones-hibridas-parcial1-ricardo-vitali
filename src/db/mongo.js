import { MongoClient } from 'mongodb';

const uri    = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME     || 'AH20232CP1';

const client = new MongoClient(uri);
let db = null;

export async function connectDB() {
  await client.connect();
  db = client.db(dbName);
  console.log(`MongoDB connected → database: ${dbName}`);
  return db;
}

export function getDB() {
  if (!db) throw new Error('Database not initialised — call connectDB() first.');
  return db;
}
