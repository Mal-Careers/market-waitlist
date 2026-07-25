export interface WaitlistRecord {
  id: string;
  full_name: string;
  contact: string;
  contact_type: 'email' | 'phone';
  referral_source: string;
  market: string;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

// In-memory persistent store for zero-config preview mode
const localWaitlistStore: WaitlistRecord[] = [
  {
    id: 'f87a32b0-1234-4567-8901-abcdef123401',
    full_name: 'Juan Dela Cruz',
    contact: 'juan.delacruz@example.ph',
    contact_type: 'email',
    referral_source: 'Social Media (Facebook/LinkedIn/TikTok)',
    market: 'Metro Manila - SME Capital',
    ip_address: '127.0.0.1',
    user_agent: 'Mozilla/5.0 Preview',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'f87a32b0-1234-4567-8901-abcdef123402',
    full_name: 'Maria Santos',
    contact: '+63 917 888 9900',
    contact_type: 'phone',
    referral_source: 'Friend or Business Peer Referral',
    market: 'Cebu & Visayas - SME Growth',
    ip_address: '127.0.0.1',
    user_agent: 'Mozilla/5.0 Preview',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'f87a32b0-1234-4567-8901-abcdef123403',
    full_name: 'Paolo Reyes',
    contact: 'paolo.reyes@microbiz.ph',
    contact_type: 'email',
    referral_source: 'Search Engine (Google/Bing)',
    market: 'Davao & Mindanao - Micro Business',
    ip_address: '127.0.0.1',
    user_agent: 'Mozilla/5.0 Preview',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];

export async function insertFallbackRecord(
  data: Omit<WaitlistRecord, 'id' | 'created_at'>
): Promise<{ record: WaitlistRecord; position: number; totalCount: number }> {
  // Check for duplicate contact
  const existing = localWaitlistStore.find(
    (item) => item.contact.toLowerCase() === data.contact.toLowerCase()
  );

  if (existing) {
    const position = localWaitlistStore.findIndex((item) => item.id === existing.id) + 1;
    return {
      record: existing,
      position,
      totalCount: localWaitlistStore.length
    };
  }

  const newRecord: WaitlistRecord = {
    ...data,
    id: `loc-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    created_at: new Date().toISOString()
  };

  localWaitlistStore.push(newRecord);
  const position = localWaitlistStore.length;

  return {
    record: newRecord,
    position,
    totalCount: localWaitlistStore.length
  };
}

export async function getFallbackWaitlistStats(): Promise<{ totalCount: number }> {
  return { totalCount: localWaitlistStore.length };
}
