import 'dotenv/config';
import app from './app.js';
import { connectToDatabase } from './config/database.js';

const port = Number(process.env.PORT || 5000);

try {
  await connectToDatabase();
  app.listen(port, () => {
    console.log(`Portfolio API listening on http://127.0.0.1:${port}`);
  });
} catch (error) {
  console.error('Failed to start portfolio API:', error);
  process.exitCode = 1;
}
