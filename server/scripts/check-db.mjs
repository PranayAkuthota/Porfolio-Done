import 'dotenv/config';
// Checks a MongoDB connection string without printing secrets.
// Usage (from the server folder):
//   MONGODB_URI="mongodb+srv://..." npm run check-db
import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || '';

if (!uri) {
  console.error('MONGODB_URI is not set. Pass it on the command line or add it to server/.env.');
  process.exit(1);
}

// Catch common copy-paste problems before trying to connect.
const problems = [];
if (!/^mongodb(\+srv)?:\/\//.test(uri)) {
  problems.push('The URI must start with mongodb:// or mongodb+srv://.');
}
if (/[<>]/.test(uri)) {
  problems.push('The URI contains "<" or ">". Remove those characters; they are not part of a connection string.');
}
if (/\s/.test(uri)) {
  problems.push('The URI contains a space. Remove it.');
}
if (problems.length) {
  console.error('The connection string has problems:');
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

// Report the host and database name only. Never print the credentials.
const afterAt = uri.split('@')[1] || '';
const hostAndPath = afterAt.split('?')[0];
const [host, dbName] = hostAndPath.split('/');
console.log(`Host: ${host}`);
console.log(`Database name in URI: ${dbName || '(none; data would go to "test")'}`);

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  const ping = await mongoose.connection.db.admin().ping();
  console.log(`Connected. Ping: ${ping.ok === 1 ? 'ok' : JSON.stringify(ping)}`);
  console.log(`Active database: ${mongoose.connection.name}`);
  try {
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`Collections: ${collections.map((c) => c.name).join(', ') || '(none yet)'}`);
  } catch {
    console.log('Collections: (listing not permitted for this user; the connection itself works)');
  }
  process.exitCode = 0;
} catch (error) {
  const message = String(error?.message || error);
  console.error('Connection failed:', message.split('\n')[0]);
  if (/bad auth|authentication failed/i.test(message)) {
    console.error('Hint: check the username and password in Atlas under Database Access.');
    console.error('      Special characters in the password must be URL-encoded (@ becomes %40).');
  } else if (/not allowed|whitelist|IP|ip address/i.test(message)) {
    console.error('Hint: add your current IP address in Atlas under Network Access.');
  } else if (/ENOTFOUND|querySrv|getaddrinfo/i.test(message)) {
    console.error('Hint: the cluster host could not be found. Copy the connection string again from Atlas.');
  }
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
