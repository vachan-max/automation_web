import assert from 'node:assert';
import { test } from 'node:test';
import app from '../src/app.js';
import http from 'node:http';

// Ensure required env vars are set for config to load without error
process.env.MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'testsecret';

test('GET /health returns 200', async (t) => {
  const server = http.createServer(app);
  
  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;
  const baseUrl = `http://localhost:${port}`;

  try {
    const response = await fetch(`${baseUrl}/health`);
    assert.strictEqual(response.status, 200);
    const data = await response.json();
    assert.strictEqual(data.status, 'success');
  } finally {
    server.close();
  }
});
