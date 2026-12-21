// Validation utilities for vendor registration and auth forms.

export function isNonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidEmail(email) {
  if (!isNonEmpty(email)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone) {
  if (!isNonEmpty(phone)) {
    return false;
  }
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10;
}

export function isValidIFSC(ifsc) {
  if (!isNonEmpty(ifsc)) {
    return false;
  }
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc.trim().toUpperCase());
}

export function doAccountNumbersMatch(accountNumber, confirmAccountNumber) {
  return (
    isNonEmpty(accountNumber) &&
    accountNumber.trim() === String(confirmAccountNumber || '').trim()
  );
}

export function isValidPAN(pan) {
  if (!isNonEmpty(pan)) {
    return false;
  }
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.trim().toUpperCase());
}

export function isValidGSTIN(gstin) {
  if (!isNonEmpty(gstin)) {
    return true;
  }
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
    gstin.trim().toUpperCase(),
  );
}
