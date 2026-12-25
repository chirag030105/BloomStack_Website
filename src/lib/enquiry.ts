import { z } from 'zod';

export const CONTACT_TOPIC_OPTIONS = [
  'Website or web application',
  'UI/UX design',
  'Custom software',
  'CRM or ERP',
  'AI or automation',
  'Digital product or MVP',
  'Something else',
] as const;

export const QUOTE_SERVICE_OPTIONS = [
  'Website or web application',
  'UI/UX design',
  'Custom software',
  'CRM or ERP',
  'AI or automation',
  'Digital product or MVP',
  'Not sure yet',
] as const;

export const QUOTE_TIMEFRAME_OPTIONS = [
  'As soon as possible',
  'Within a month',
  'Within three months',
  'Just exploring',
] as const;

export const contactEnquirySchema = z.object({
  formType: z.literal('contact'),
  fullName: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .max(120, 'Please keep your name under 120 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .email('Please enter a valid email address.')
    .max(254, 'Please enter a valid email address.'),
  company: z
    .string()
    .trim()
    .max(150, 'Please keep company name under 150 characters.')
    .optional()
    .default(''),
  topic: z.enum(CONTACT_TOPIC_OPTIONS, {
    message: 'Please select a topic.',
  }),
  message: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .max(4000, 'Please keep your message under 4,000 characters.'),
  website: z.string().max(200).optional().default(''), // Honeypot field
  startedAt: z.number().int().positive(),
});

export const quoteEnquirySchema = z.object({
  formType: z.literal('quote'),
  fullName: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .max(120, 'Please keep your name under 120 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .email('Please enter a valid email address.')
    .max(254, 'Please enter a valid email address.'),
  company: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .max(150, 'Please keep company name under 150 characters.'),
  role: z
    .string()
    .trim()
    .max(120, 'Please keep role under 120 characters.')
    .optional()
    .default(''),
  services: z
    .array(z.enum(QUOTE_SERVICE_OPTIONS))
    .min(1, 'Please select at least one service option.')
    .max(QUOTE_SERVICE_OPTIONS.length),
  projectDescription: z
    .string()
    .trim()
    .min(1, 'Please complete this field.')
    .max(5000, 'Please keep your project description under 5,000 characters.'),
  existingSystem: z
    .string()
    .trim()
    .max(500, 'Please keep this field under 500 characters.')
    .optional()
    .default(''),
  timeframe: z.enum(QUOTE_TIMEFRAME_OPTIONS, {
    message: 'Please select a preferred start timeframe.',
  }),
  budgetRange: z
    .string()
    .trim()
    .max(120, 'Please keep budget range under 120 characters.')
    .optional()
    .default(''),
  linksOrNotes: z
    .string()
    .trim()
    .max(2000, 'Please keep links or notes under 2,000 characters.')
    .optional()
    .default(''),
  website: z.string().max(200).optional().default(''), // Honeypot field
  startedAt: z.number().int().positive(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
export type QuoteEnquiryInput = z.infer<typeof quoteEnquirySchema>;
export type ValidatedEnquiry = ContactEnquiryInput | QuoteEnquiryInput;

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function stripHeaderBreaks(raw: string): string {
  return raw.replace(/[\r\n]+/g, ' ').trim();
}

export function formatOptional(value?: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : 'Not provided';
}
