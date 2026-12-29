export const SITE_URL = 'https://dkmullen.com';

// Public endpoints. Environment variables override the defaults so they can
// be pointed elsewhere per deployment (e.g. a Vercel preview).
export const QUOTE_API_URL =
  process.env.QUOTE_API_URL ??
  'https://dkk4qjkh00.execute-api.us-east-2.amazonaws.com/dev/quotes';

export const CONTACT_API_URL =
  process.env.CONTACT_API_URL ??
  'https://sdfh3459a9.execute-api.us-east-2.amazonaws.com/dev';
