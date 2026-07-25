import { z } from 'zod';

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PHONE_REGEX = /^(\+?\d{1,4}[-.\s]?)?(\(?\d{3,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}$/;

export const MARKET_OPTIONS = [
  'Metro Manila - SME Capital',
  'Metro Manila - Personal Credit',
  'Cebu & Visayas - SME Growth',
  'Davao & Mindanao - Micro Business',
  'Rest of Philippines - General Lending',
  'International / Overseas Filipino (OFW)'
] as const;

export const REFERRAL_OPTIONS = [
  'Search Engine (Google/Bing)',
  'Social Media (Facebook/LinkedIn/TikTok)',
  'Friend or Business Peer Referral',
  'Tech / Finance Blog Article',
  'Online Community / Forum',
  'Other'
] as const;

export const waitlistSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: 'Full name must be at least 2 characters long' })
    .max(100, { message: 'Full name cannot exceed 100 characters' }),
  contact: z
    .string()
    .trim()
    .min(5, { message: 'Contact information is required' })
    .refine(
      (val) => EMAIL_REGEX.test(val) || PHONE_REGEX.test(val.replace(/\s+/g, '')),
      { message: 'Please enter a valid email address or phone number (e.g., +63 917 123 4567 or user@example.com)' }
    ),
  market: z
    .string()
    .min(1, { message: 'Please select a market region' }),
  referralSource: z
    .string()
    .min(1, { message: 'Please select how you heard about us' }),
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;

export function getContactType(contact: string): 'email' | 'phone' {
  if (EMAIL_REGEX.test(contact)) {
    return 'email';
  }
  return 'phone';
}
