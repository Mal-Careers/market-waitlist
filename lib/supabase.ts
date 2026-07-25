import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

function resolveValidKey(): string | undefined {
  const candidates = [
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ];

  for (const k of candidates) {
    if (
      k &&
      typeof k === 'string' &&
      k.trim() !== '' &&
      !k.includes('your-service-role-key-here') &&
      !k.includes('your-publishable-key-here') &&
      !k.includes('your-anon-key-here')
    ) {
      return k.trim();
    }
  }
  return undefined;
}

export const supabaseKey = resolveValidKey();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  typeof supabaseUrl === 'string' &&
  !supabaseUrl.includes('your-project.supabase.co') &&
  supabaseKey
);

// Configure Supabase client with websocket transport for Node.js environments if needed
let clientOptions = {};
if (typeof window === 'undefined') {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const ws = require('ws');
    clientOptions = { realtime: { transport: ws } };
  } catch {
    // Fallback if ws module isn't loaded
  }
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, clientOptions)
  : null;
