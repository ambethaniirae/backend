import 'dotenv/config';
import app from '../src/app.js';
import database from '../src/config/database.js';

let isConnected = false;

export default async function handler(req, res) {
  if (!isConnected) {
    await database.connect();
    isConnected = true;
  }

  return app(req, res);
}
