-- Create waitlist_entries table if it does not already exist
CREATE TABLE IF NOT EXISTS public.waitlist_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    contact VARCHAR(255) NOT NULL,
    contact_type VARCHAR(20) NOT NULL CHECK (contact_type IN ('email', 'phone')),
    referral_source VARCHAR(100) NOT NULL,
    market VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comments for schema documentation
COMMENT ON TABLE public.waitlist_entries IS 'Captures early-access waitlist signups for Mal Credit lending expansion in the Philippines.';

-- Indexes for performance and quick analytics
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_contact ON public.waitlist_entries (contact);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_created_at ON public.waitlist_entries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_market ON public.waitlist_entries (market);

-- Grant table-level access to the API roles
grant select, insert on table public.waitlist_entries to anon, authenticated;

-- Enable Row Level Security (RLS)
ALTER TABLE public.waitlist_entries ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running migration
DROP POLICY IF EXISTS "Allow anonymous waitlist registration" ON public.waitlist_entries;
DROP POLICY IF EXISTS "Allow public waitlist registration" ON public.waitlist_entries;
DROP POLICY IF EXISTS "Allow public read access for stats" ON public.waitlist_entries;
DROP POLICY IF EXISTS "Allow service role full access" ON public.waitlist_entries;

-- Policy 1: Allow public/anonymous visitors to insert into waitlist_entries
CREATE POLICY "Allow public waitlist registration"
ON public.waitlist_entries
FOR INSERT
TO anon, authenticated, service_role
WITH CHECK (true);

-- Policy 2: Allow public read access for queue count and lookup
CREATE POLICY "Allow public read access for stats"
ON public.waitlist_entries
FOR SELECT
TO anon, authenticated, service_role
USING (true);
