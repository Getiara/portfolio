import { BUDGET_OPTIONS, SERVICE_OPTIONS } from './types';

// Exact constraints synced with firebase-blueprint.json and firestore.rules
export const BLUEPRINT_LIMITS = {
  fullName: { min: 2, max: 100 },
  businessName: { max: 120 },
  email: { min: 5, max: 160, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  whatsappNumber: { min: 7, max: 24, pattern: /^[0-9+\-\s()]{7,24}$/ },
  details: { min: 10, max: 2000 },
  adminNote: { max: 600 },
  projectTitle: { min: 2, max: 90 },
  projectCategory: { min: 2, max: 60 },
  projectDescription: { min: 10, max: 300 },
  httpsUrl: { min: 12, max: 300, pattern: /^https:\/\/[^\s]+$/ },
  optionalHttpsUrl: { max: 400, pattern: /^$|^https:\/\/[^\s]+$/ },
  testimonialQuote: { min: 10, max: 400 },
  clientName: { min: 2, max: 80 },
  clientRole: { min: 2, max: 100 },
} as const;

export interface EnquiryFormInput {
  fullName: string;
  businessName: string;
  email: string;
  whatsappNumber: string;
  requestedService: string;
  budget: string;
  details: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateEnquiryForm(input: EnquiryFormInput): ValidationResult {
  const errors: Record<string, string> = {};
  const fullName = input.fullName.trim();
  const businessName = input.businessName.trim();
  const email = input.email.trim();
  const phone = input.whatsappNumber.trim();
  const details = input.details.trim();

  if (fullName.length < BLUEPRINT_LIMITS.fullName.min || fullName.length > BLUEPRINT_LIMITS.fullName.max) {
    errors.fullName = `Enter between ${BLUEPRINT_LIMITS.fullName.min} and ${BLUEPRINT_LIMITS.fullName.max} characters.`;
  }
  if (businessName.length > BLUEPRINT_LIMITS.businessName.max) {
    errors.businessName = `Keep business name under ${BLUEPRINT_LIMITS.businessName.max} characters.`;
  }
  if (
    email.length < BLUEPRINT_LIMITS.email.min ||
    email.length > BLUEPRINT_LIMITS.email.max ||
    !BLUEPRINT_LIMITS.email.pattern.test(email)
  ) {
    errors.email = 'Enter a valid email address.';
  }
  if (
    phone.length < BLUEPRINT_LIMITS.whatsappNumber.min ||
    phone.length > BLUEPRINT_LIMITS.whatsappNumber.max ||
    !BLUEPRINT_LIMITS.whatsappNumber.pattern.test(phone)
  ) {
    errors.whatsappNumber = 'Enter a valid WhatsApp number (e.g., 0333-3356548).';
  }
  if (!(SERVICE_OPTIONS as readonly string[]).includes(input.requestedService)) {
    errors.requestedService = 'Select a valid service.';
  }
  if (!(BUDGET_OPTIONS as readonly string[]).includes(input.budget)) {
    errors.budget = 'Select a valid budget range.';
  }
  if (details.length < BLUEPRINT_LIMITS.details.min || details.length > BLUEPRINT_LIMITS.details.max) {
    errors.details = `Share ${BLUEPRINT_LIMITS.details.min}–${BLUEPRINT_LIMITS.details.max} characters about your project.`;
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function isValidOptionalHttpsUrl(value: string, maxLen = 400): boolean {
  const trimmed = value.trim();
  if (trimmed === '') return true;
  return trimmed.length <= maxLen && /^https:\/\/[^\s]+$/.test(trimmed);
}

export function isValidRequiredHttpsUrl(value: string, maxLen = 300): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 12 && trimmed.length <= maxLen && /^https:\/\/[^\s]+$/.test(trimmed);
}
