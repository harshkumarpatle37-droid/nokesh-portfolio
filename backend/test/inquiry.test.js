import assert from 'node:assert/strict';
import test from 'node:test';
import { validateInquiry } from '../src/validation/inquiry.js';

test('validates and normalizes a contact inquiry', () => {
  const { value, errors } = validateInquiry({
    name: '  Nokesh Patle ',
    email: ' NOKESH@example.com ',
    service: 'Video Editing',
    budget: '  ₹10,000 ',
    details: '  I need a short promotional video. ',
  });

  assert.deepEqual(errors, {});
  assert.deepEqual(value, {
    name: 'Nokesh Patle',
    email: 'nokesh@example.com',
    service: 'Video Editing',
    budget: '₹10,000',
    details: 'I need a short promotional video.',
  });
});

test('rejects invalid service and oversized fields', () => {
  const { errors } = validateInquiry({
    name: 'N'.repeat(101),
    email: 'not-an-email',
    service: 'Admin',
    budget: 'B'.repeat(101),
    details: 'D'.repeat(5001),
  });

  assert.deepEqual(Object.keys(errors).sort(), ['budget', 'details', 'email', 'name', 'service']);
});

test('rejects non-object input without throwing', () => {
  const { errors } = validateInquiry(null);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.service);
  assert.ok(errors.details);
});
