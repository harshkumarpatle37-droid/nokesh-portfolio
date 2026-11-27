const validServices = new Set([
  'Brand Identity',
  'Print & Poster',
  'Video Editing',
  'Color & Motion',
]);

const asTrimmedString = value => typeof value === 'string' ? value.trim() : '';

export function validateInquiry(input) {
  const body = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const value = {
    name: asTrimmedString(body.name),
    email: asTrimmedString(body.email).toLowerCase(),
    service: asTrimmedString(body.service),
    budget: asTrimmedString(body.budget),
    details: asTrimmedString(body.details),
  };
  const errors = {};

  if (!value.name || value.name.length > 100) {
    errors.name = 'Name is required and must be 100 characters or fewer.';
  }
  if (
    value.email.length > 254
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)
  ) {
    errors.email = 'Enter a valid email address.';
  }
  if (!validServices.has(value.service)) {
    errors.service = 'Choose a valid service.';
  }
  if (value.budget.length > 100) {
    errors.budget = 'Budget must be 100 characters or fewer.';
  }
  if (!value.details || value.details.length > 5000) {
    errors.details = 'Project details are required and must be 5000 characters or fewer.';
  }

  return { value, errors };
}
