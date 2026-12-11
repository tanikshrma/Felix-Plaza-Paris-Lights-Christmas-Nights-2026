export const INTERESTED_IN_OPTIONS = [
  'Santa & Santarina Meet & Greet',
  'Christmas Pet Show',
  "Santa's Merry March Parade",
  'Elf Flash Mob',
  'Christmas Carol Singing',
  'A Letter to Santa',
  'Roaming Magician',
  'Christmas Flea Market',
] as const;

export type InterestedInOption = (typeof INTERESTED_IN_OPTIONS)[number];

const ALLOWED_INTERESTED_IN_VALUES = new Set<string>(INTERESTED_IN_OPTIONS);

export interface RegistrationInput {
  fullName: string;
  mobile: string;
  email: string;
  guests: string;
  city: string;
  whatsapp?: string;
  sameAsMobile?: boolean;
  interestedIn: string[];
  idempotencyKey?: string;
  website?: string;
}

export interface RegistrationFieldErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  guests?: string;
  city?: string;
  whatsapp?: string;
  interestedIn?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: RegistrationFieldErrors;
  sanitized: {
    fullName: string;
    mobile: string;
    email: string;
    guests: string;
    city: string;
    whatsapp: string;
    sameAsMobile: boolean;
    interestedIn: string[];
  };
}

export const GUEST_OPTIONS = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6+', label: '6+ Guests (Family Group)' },
] as const;

const ALLOWED_GUEST_VALUES = new Set<string>(GUEST_OPTIONS.map((o) => o.value));

/**
 * Normalizes an Indian mobile number by stripping formatting characters
 * and an optional +91 / 91 / leading 0 country prefix.
 */
export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(digits: string): boolean {
  return /^[6-9]\d{9}$/.test(digits);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateRegistrationInput(
  input: RegistrationInput
): ValidationResult {
  const errors: RegistrationFieldErrors = {};

  const fullName = String(input.fullName ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  const mobile = normalizeIndianMobile(String(input.mobile ?? ''));
  const email = String(input.email ?? '').trim().toLowerCase();
  const guests = String(input.guests ?? '').trim();
  const city = String(input.city ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  const sameAsMobile = Boolean(input.sameAsMobile);
  const rawWhatsapp = sameAsMobile ? mobile : String(input.whatsapp ?? '');
  const whatsapp = rawWhatsapp.trim() ? normalizeIndianMobile(rawWhatsapp) : '';

  const interestedIn: string[] = [];
  if (input.interestedIn !== undefined && input.interestedIn !== null) {
    if (!Array.isArray(input.interestedIn)) {
      errors.interestedIn = 'Please select valid activities.';
    } else {
      const seen = new Set<string>();
      for (const item of input.interestedIn) {
        const normalized = String(item ?? '').trim();
        if (!normalized) continue;
        if (!ALLOWED_INTERESTED_IN_VALUES.has(normalized)) {
          errors.interestedIn = 'One or more selected activities are invalid.';
          break;
        }
        if (!seen.has(normalized)) {
          seen.add(normalized);
          interestedIn.push(normalized);
        }
      }
    }
  }

  if (!errors.interestedIn && interestedIn.length === 0) {
    errors.interestedIn = 'Please select at least one activity you are interested in.';
  }

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (fullName.length > 100) {
    errors.fullName = 'Name must be under 100 characters.';
  }

  if (!mobile) {
    errors.mobile = 'Please enter your 10-digit mobile number.';
  } else if (!isValidIndianMobile(mobile)) {
    errors.mobile =
      'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 120) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!guests) {
    errors.guests = 'Please select the number of guests.';
  } else if (!ALLOWED_GUEST_VALUES.has(guests)) {
    errors.guests = 'Please select a valid guest count.';
  }

  if (!city) {
    errors.city = 'Please enter your city / location.';
  } else if (city.length < 2) {
    errors.city = 'City / location must be at least 2 characters.';
  } else if (city.length > 80) {
    errors.city = 'City / location must be under 80 characters.';
  }

  if (whatsapp && !isValidIndianMobile(whatsapp)) {
    errors.whatsapp =
      'Enter a valid 10-digit Indian WhatsApp number starting with 6–9.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      mobile,
      email,
      guests,
      city,
      whatsapp,
      sameAsMobile,
      interestedIn,
    },
  };
}
