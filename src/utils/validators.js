// Lightweight, dependency-free validators used by auth and checkout forms.

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function isValidPhone(phone) {
  return /^\d{10}$/.test(String(phone || '').trim());
}

export function isValidPincode(zip) {
  return /^\d{6}$/.test(String(zip || '').trim());
}

export function minLength(value, len) {
  return String(value || '').trim().length >= len;
}

/**
 * Validates a signup form and returns a map of field -> error message.
 * An empty object means the form is valid.
 */
export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!minLength(name, 2)) errors.name = 'Please enter your full name.';
  if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  if (!minLength(password, 6)) errors.password = 'Password must be at least 6 characters.';
  if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match.';
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  if (!minLength(password, 1)) errors.password = 'Password is required.';
  return errors;
}

export function validateAddress({ label, line1, city, zip }) {
  const errors = {};
  if (!minLength(label, 2)) errors.label = 'Give this address a short label.';
  if (!minLength(line1, 5)) errors.line1 = 'Enter a complete address.';
  if (!minLength(city, 2)) errors.city = 'City is required.';
  if (!isValidPincode(zip)) errors.zip = 'Enter a valid 6-digit pincode.';
  return errors;
}
