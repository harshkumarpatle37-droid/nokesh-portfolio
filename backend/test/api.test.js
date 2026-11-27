import assert from 'node:assert/strict';
import test from 'node:test';
import app from '../src/app.js';

test('contact endpoint rejects invalid input before attempting a database write', async t => {
  const server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: '', email: 'not-an-email', service: 'Unknown', details: '' }),
  });
  const result = await response.json();

  assert.equal(response.status, 400);
  assert.equal(result.message, 'Please check the submitted fields.');
  assert.ok(result.errors.email);
  assert.ok(result.errors.service);
});
